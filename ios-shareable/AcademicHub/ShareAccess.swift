import CryptoKit
import Foundation
import FirebaseCore
import FirebaseMessaging
import UIKit
import UserNotifications
import Security
import ZIPFoundation

private struct AccessIssue: LocalizedError {
    let message: String
    let code: Int
    init(_ message: String, _ code: Int = 0) {
        self.message = message
        self.code = code
    }
    var errorDescription: String? { message }
}

private final class SafeRedirects: NSObject, URLSessionTaskDelegate {
    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse,
                    newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(nil)
    }
}

enum ShareAccess {
    private static let keychainService = "in.academichub.shareable.account"
    private static let defaults = UserDefaults.standard
    private static let sevenDays: TimeInterval = 7 * 24 * 60 * 60
    private static let session = URLSession(configuration: .ephemeral, delegate: SafeRedirects(), delegateQueue: nil)
    private static func setting(_ key: String) -> String { Bundle.main.object(forInfoDictionaryKey: key) as? String ?? "" }
    private static var apiKey: String { setting("HubFirebasePublicKey") }
    private static var endpoint: String { setting("HubAccessAPI").trimmingCharacters(in: CharacterSet(charactersIn: "/")) }
    static var configured: Bool {
        !apiKey.isEmpty && !apiKey.contains("$") && URL(string: endpoint)?.scheme == "https"
    }
    static var notificationsConfigured: Bool {
        configured && !setting("HubFirebaseAppID").isEmpty && !setting("HubFirebaseSenderID").isEmpty
        && !setting("HubFirebaseProjectID").isEmpty
    }
    @MainActor static func initializeMessaging() {
        guard notificationsConfigured, FirebaseApp.app() == nil else { return }
        let options=FirebaseOptions(googleAppID:setting("HubFirebaseAppID"),gcmSenderID:setting("HubFirebaseSenderID"))
        options.apiKey=apiKey;options.projectID=setting("HubFirebaseProjectID")
        FirebaseApp.configure(options:options)
    }
    @MainActor static func enableNotifications() async throws {
        guard notificationsConfigured,refreshToken() != nil else { throw AccessIssue("Sign in before enabling notifications.") }
        guard try await UNUserNotificationCenter.current().requestAuthorization(options:[.alert,.badge,.sound]) else {
            throw AccessIssue("Notifications are disabled for Academic Hub.")
        }
        UIApplication.shared.registerForRemoteNotifications()
    }
    static func storeMessagingToken(_ token: String) async {
        guard refreshToken() != nil else { return }
        do {
            _=try await request(endpoint + "/device",body:["token":token],bearer:try await bearer())
            defaults.set(token,forKey:"academic.messaging.token")
        } catch { }
    }
    private static func removeMessagingToken() async {
        guard let token=defaults.string(forKey:"academic.messaging.token") else { return }
        _=try? await request(endpoint + "/device/remove",body:["token":token],bearer:try await bearer())
        defaults.removeObject(forKey:"academic.messaging.token")
    }
    private static var cache: URL {
        FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("ApprovedContent", isDirectory: true)
    }

    private static let query: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrService as String: keychainService,
        kSecAttrAccount as String: "firebase-refresh"
    ]
    private static func refreshToken() -> String? {
        var lookup = query
        lookup[kSecReturnData as String] = true
        lookup[kSecMatchLimit as String] = kSecMatchLimitOne
        var found: CFTypeRef?
        guard SecItemCopyMatching(lookup as CFDictionary, &found) == errSecSuccess,
              let data = found as? Data else { return nil }
        return String(data: data, encoding: .utf8)
    }
    private static func setRefreshToken(_ value: String?) throws {
        guard let value else { SecItemDelete(query as CFDictionary); return }
        let attributes: [String: Any] = [kSecValueData as String: Data(value.utf8)]
        let old = SecItemUpdate(query as CFDictionary, attributes as CFDictionary)
        if old == errSecSuccess { return }
        var item = query
        item.merge(attributes) { _, new in new }
        item[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        guard old == errSecItemNotFound, SecItemAdd(item as CFDictionary, nil) == errSecSuccess else {
            throw AccessIssue("Could not save this session securely.")
        }
    }

    static func authorizedDirectory() -> URL? {
        let elapsed = Date().timeIntervalSince1970 - defaults.double(forKey: "entitlement.checked")
        guard elapsed >= 0, elapsed <= sevenDays,
              let digest = defaults.string(forKey: "entitlement.digest"),
              validDigest(digest) else { return nil }
        return cache.appendingPathComponent(digest, isDirectory: true)
    }
    private static func revoke() {
        for key in ["entitlement.checked", "entitlement.digest", "entitlement.owner"] { defaults.removeObject(forKey: key) }
    }
    static func synchronize() async -> Bool {
        guard configured, refreshToken() != nil else { return false }
        do {
            let status = try await request(endpoint + "/status", bearer: try await bearer())
            guard status["status"] as? String == "approved",
                  let uid = status["uid"] as? String,
                  uid == defaults.string(forKey: "entitlement.owner") else { revoke(); return false }
            defaults.set(Date().timeIntervalSince1970, forKey: "entitlement.checked")
            return authorizedDirectory() != nil
        } catch let issue as AccessIssue where [400,401,403].contains(issue.code) {
            revoke()
            return false
        } catch {
            return authorizedDirectory() != nil
        }
    }

    static func handle(_ operation: String, input: [String: Any]) async throws -> [String: Any] {
        guard configured else { throw AccessIssue("Online access is unavailable in this build.") }
        switch operation {
        case "signIn", "signUp":
            guard let email = input["email"] as? String, let password = input["password"] as? String else {
                throw AccessIssue("Provide an email and password.")
            }
            let base = "https://identitytoolkit.googleapis.com/v1/accounts:"
            let isNew = operation == "signUp"
            let credential = try await request(base + (isNew ? "signUp" : "signInWithPassword") + "?key=" + apiKey,
                                                body: ["email": email, "password": password, "returnSecureToken": true])
            if isNew, let token = credential["idToken"] as? String {
                _ = try await request(base + "sendOobCode?key=" + apiKey, body: ["requestType":"VERIFY_EMAIL", "idToken":token])
            } else if let token = credential["refreshToken"] as? String {
                await removeMessagingToken()
                revoke()
                try setRefreshToken(token)
            }
            return [:]
        case "signOut":
            await removeMessagingToken()
            try setRefreshToken(nil)
            revoke()
            return [:]
        case "notifications":
            try await enableNotifications()
            return [:]
        case "status":
            return try await request(endpoint + "/status", bearer: try await bearer())
        case "request":
            guard let name = input["name"] as? String else { throw AccessIssue("Enter a display name.") }
            return try await request(endpoint + "/request", body:["name": name, "platform":"iOS"], bearer: try await bearer())
        case "download":
            let token = try await bearer()
            let status = try await request(endpoint + "/status", bearer: token)
            guard status["status"] as? String == "approved", let owner = status["uid"] as? String else {
                throw AccessIssue("Full access is required.")
            }
            let content = try await request(endpoint + "/content", bearer: token)
            try await install(content, owner: owner)
            return [:]
        default:
            throw AccessIssue("Unknown operation.")
        }
    }

    private static func bearer() async throws -> String {
        guard let refresh = refreshToken() else { throw AccessIssue("Sign in to continue.",401) }
        let encoded = refresh.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? ""
        let result = try await request("https://securetoken.googleapis.com/v1/token?key=" + apiKey,
                                       form:"grant_type=refresh_token&refresh_token=" + encoded)
        guard let token = result["id_token"] as? String else { throw AccessIssue("Sign in again.",401) }
        if let updated = result["refresh_token"] as? String, updated != refresh { try setRefreshToken(updated) }
        return token
    }
    private static func request(_ path: String, body: [String: Any]? = nil, bearer: String? = nil, form: String? = nil) async throws -> [String: Any] {
        guard let url = URL(string: path), url.scheme == "https" else { throw AccessIssue("Invalid service configuration.") }
        var request = URLRequest(url:url, timeoutInterval:18)
        request.setValue("application/json", forHTTPHeaderField:"Accept")
        if let bearer { request.setValue("Bearer " + bearer, forHTTPHeaderField:"Authorization") }
        if let body {
            request.httpMethod="POST";request.httpBody=try JSONSerialization.data(withJSONObject:body)
            request.setValue("application/json", forHTTPHeaderField:"Content-Type")
        }
        if let form {
            request.httpMethod="POST";request.httpBody=Data(form.utf8)
            request.setValue("application/x-www-form-urlencoded", forHTTPHeaderField:"Content-Type")
        }
        let (data,response) = try await session.data(for:request)
        guard let http = response as? HTTPURLResponse, data.count<=131072 else { throw AccessIssue("Unexpected server response.") }
        let value = (try? JSONSerialization.jsonObject(with:data)) as? [String:Any] ?? [:]
        guard (200..<300).contains(http.statusCode) else {
            throw AccessIssue(value["message"] as? String ?? "Could not verify your account.",http.statusCode)
        }
        return value
    }

    private static func validDigest(_ value: String) -> Bool {
        value.count==64 && value.range(of:"^[0-9a-f]{64}$",options:.regularExpression) != nil
    }
    private static func install(_ result: [String:Any],owner: String) async throws {
        guard let digest=result["sha256"] as? String,validDigest(digest),
              let address=result["url"] as? String,let url=URL(string:address),url.scheme=="https",
              let host=url.host,host=="storage.googleapis.com" || host.hasSuffix(".storage.googleapis.com") else {
            throw AccessIssue("The download descriptor was invalid.")
        }
        let fm=FileManager.default
        try fm.createDirectory(at:cache,withIntermediateDirectories:true)
        let destination=cache.appendingPathComponent(digest,isDirectory:true)
        if !fm.fileExists(atPath:destination.appendingPathComponent("index.html").path) {
            let (archiveFile,response)=try await session.download(from:url)
            defer { try? fm.removeItem(at:archiveFile) }
            guard (response as? HTTPURLResponse)?.statusCode==200,
                  let size=try archiveFile.resourceValues(forKeys:[.fileSizeKey]).fileSize,size<110_000_000 else {
                throw AccessIssue("Content download failed.")
            }
            let handle=try FileHandle(forReadingFrom:archiveFile);defer { try? handle.close() }
            var hash=SHA256()
            while let data=try handle.read(upToCount:65536),!data.isEmpty { hash.update(data:data) }
            guard hash.finalize().map({String(format:"%02x",$0)}).joined()==digest else {
                throw AccessIssue("Content digest did not match.")
            }
            let staging=cache.appendingPathComponent(UUID().uuidString,isDirectory:true)
            try fm.createDirectory(at:staging,withIntermediateDirectories:true)
            defer { try? fm.removeItem(at:staging) }
            let archive=try Archive(url:archiveFile,accessMode:.read)
            var expanded:Int64=0
            var names=Set<String>()
            for entry in archive {
                let path=entry.path
                guard !path.isEmpty,!path.hasPrefix("/"),!path.contains("\\"),!path.contains(".."),
                      entry.type != .symlink,names.insert(path).inserted,names.count<=5000 else { throw AccessIssue("Invalid content manifest.") }
                expanded+=Int64(entry.uncompressedSize)
                guard expanded<=200_000_000 else { throw AccessIssue("Content bundle is too large.") }
                _=try archive.extract(entry,to:staging.appendingPathComponent(path))
            }
            guard fm.fileExists(atPath:staging.appendingPathComponent("index.html").path),
                  fm.fileExists(atPath:staging.appendingPathComponent("pilot.mjs").path) else { throw AccessIssue("Incomplete content bundle.") }
            try fm.moveItem(at:staging,to:destination)
        }
        var noBackup=URLResourceValues();noBackup.isExcludedFromBackup=true
        var cacheRoot=cache;try cacheRoot.setResourceValues(noBackup)
        defaults.set(digest,forKey:"entitlement.digest")
        defaults.set(owner,forKey:"entitlement.owner")
        defaults.set(Date().timeIntervalSince1970,forKey:"entitlement.checked")
    }
}
