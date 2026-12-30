import CryptoKit
import Foundation
import Security
import ZIPFoundation

struct AccessIssue: LocalizedError {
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
    private static var project: String { setting("HubFirebaseProjectID") }
    private static var documents: String { "projects/\(project)/databases/(default)/documents" }
    private static let chunkBytes = 512 * 1024
    static var configured: Bool {
        apiKey.range(of:"^[A-Za-z0-9_-]+$",options:.regularExpression) != nil &&
        project.range(of:"^[a-z0-9-]+$",options:.regularExpression) != nil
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
        guard refreshToken() != nil, elapsed >= 0, elapsed <= sevenDays,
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
            let status = try await licenseStatus(account: try await account())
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

    static func hasSession() -> Bool { refreshToken() != nil }

    static func handle(_ operation: String, input: [String: Any],
                       progress: (String, Int, Int) -> Void) async throws -> [String: Any] {
        guard configured else { throw AccessIssue("Online access is unavailable in this build.") }
        switch operation {
        case "signIn", "signUp":
            guard let email = input["email"] as? String, let password = input["password"] as? String else {
                throw AccessIssue("Provide an email and password.")
            }
            let isNew = operation == "signUp"
            let credential = try await authRequest(isNew ? "signUp" : "signInWithPassword",
                body: ["email": email.trimmingCharacters(in: .whitespacesAndNewlines),
                       "password": password, "returnSecureToken": true])
            guard let refresh = credential["refreshToken"] as? String else {
                throw AccessIssue("Could not start the account session.")
            }
            revoke()
            try setRefreshToken(refresh)
            if !isNew { return [:] }
            guard let token = credential["idToken"] as? String else { return ["emailSent": false] }
            do {
                try await sendVerification(token)
                return ["emailSent": true]
            } catch {
                return ["emailSent": false]
            }
        case "verification":
            let signedIn = try await account()
            let result = try await authRequest("lookup", body: ["idToken": signedIn.bearer])
            guard let user = (result["users"] as? [[String: Any]])?.first else {
                throw AccessIssue("Could not check the account. Sign in again.")
            }
            let verified = user["emailVerified"] as? Bool == true
            if !verified, input["resend"] as? Bool == true {
                do { try await sendVerification(signedIn.bearer) }
                catch { throw AccessIssue("Could not send a new verification email. Wait a moment and try again.") }
            }
            return ["verified": verified]
        case "signOut":
            try setRefreshToken(nil)
            revoke()
            return [:]
        case "status":
            return try await licenseStatus(account: try await account())
        case "redeem":
            let authenticated = try await account()
            try await redeem(input, account: authenticated)
            return [:]
        case "requestAccess":
            let authenticated = try await account()
            let name = (input["name"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            guard !name.isEmpty, name.count <= 80 else { throw AccessIssue("Enter your full name.") }
            let response = try await authRequest("lookup", body: ["idToken": authenticated.bearer])
            guard let user = (response["users"] as? [[String: Any]])?.first, user["emailVerified"] as? Bool == true,
                  let email = user["email"] as? String else { throw AccessIssue("Verify your email to continue.") }
            let fields = ["name":name,"email":email,"status":"pending","slot":""].mapValues { ["stringValue":$0] }
            let timestamps = ["requestedAt","changedAt"].map { ["fieldPath":$0,"setToServerValue":"REQUEST_TIME"] }
            let write: [String:Any] = [
                "update":["name":documents + "/accessRequests/" + authenticated.uid,"fields":fields],
                "currentDocument":["exists":false], "updateTransforms":timestamps
            ]
            _ = try await firestore(":commit", account:authenticated, body:["writes":[write]])
            return [:]
        case "resetPassword":
            let email = (input["email"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            do { _ = try await authRequest("sendOobCode", body: ["requestType":"PASSWORD_RESET","email":email]) }
            catch let issue as AccessIssue where issue.code == 400 { }
            return [:]
        case "download":
            let authenticated = try await account()
            let descriptor = try await firestore("/protectedContent/current", account: authenticated)
            try await install(descriptor, account: authenticated, progress: progress)
            return [:]
        case "openFull":
            guard authorizedDirectory() != nil else { throw AccessIssue("Download the course content first.") }
            return [:]
        default:
            throw AccessIssue("Unknown operation.")
        }
    }

    private static func authRequest(_ method: String, body: [String: Any]) async throws -> [String: Any] {
        try await request("https://identitytoolkit.googleapis.com/v1/accounts:" + method + "?key=" + apiKey, body: body)
    }

    private static func sendVerification(_ token: String) async throws {
        _ = try await authRequest("sendOobCode", body: ["requestType": "VERIFY_EMAIL", "idToken": token])
    }

    private struct Account {
        let uid: String
        let bearer: String
    }

    private static func account() async throws -> Account {
        guard let refresh = refreshToken() else { throw AccessIssue("Sign in to continue.",401) }
        let encoded = refresh.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? ""
        let result = try await request("https://securetoken.googleapis.com/v1/token?key=" + apiKey,
                                       form:"grant_type=refresh_token&refresh_token=" + encoded)
        guard let token = result["id_token"] as? String, let uid = result["user_id"] as? String,
              uid.range(of:"^[A-Za-z0-9:_-]{1,128}$",options:.regularExpression) != nil else {
            throw AccessIssue("Sign in again.",401)
        }
        if let updated = result["refresh_token"] as? String, updated != refresh { try setRefreshToken(updated) }
        return Account(uid:uid,bearer:token)
    }

    private static func firestore(_ path: String, account: Account, body: [String: Any]? = nil) async throws -> [String: Any] {
        try await request("https://firestore.googleapis.com/v1/" + documents + path, body:body, bearer:account.bearer)
    }

    private static func licenseStatus(account: Account) async throws -> [String: Any] {
        var application: String?
        do {
            let document = try await firestore("/accessRequests/" + account.uid, account:account)
            application = (document["fields"] as? [String:[String:String]])?["status"]?["stringValue"]
        } catch let issue as AccessIssue where issue.code == 403 || issue.code == 404 { }
        if application == "approved" { return ["status":"approved","uid":account.uid] }
        do {
            _ = try await firestore("/licenseGrants/" + account.uid, account:account)
            return ["status":"approved","uid":account.uid]
        } catch let issue as AccessIssue where issue.code == 403 || issue.code == 404 {
            return ["status":application ?? (issue.code == 403 ? "unavailable" : "preview")]
        }
    }

    private static func redeem(_ input: [String: Any], account: Account) async throws {
        let code = (input["code"] as? String ?? "").trimmingCharacters(in:.whitespacesAndNewlines).lowercased()
        let name = (input["name"] as? String ?? "").trimmingCharacters(in:.whitespacesAndNewlines)
        guard code.range(of:"^ah-(0[1-9]|[1-3][0-9]|40)-[0-9a-f]{32}$",options:.regularExpression) != nil,
              !name.isEmpty, name.count <= 80 else {
            throw AccessIssue("Enter your assigned name and the complete access code.")
        }
        let pieces = code.split(separator:"-")
        let slot = String(pieces[1])
        let proof = String(pieces[2])
        let writes: [[String: Any]] = [
            ["update":["name":documents + "/licenses/" + slot,
                       "fields":["owner":["stringValue":account.uid],"state":["stringValue":"active"]]],
             "updateMask":["fieldPaths":["owner","state"]],
             "currentDocument":["exists":true]],
            ["update":["name":documents + "/licenseGrants/" + account.uid,
                       "fields":["slot":["stringValue":slot],"code":["stringValue":proof],"name":["stringValue":name]]]]
        ]
        do {
            _ = try await firestore(":commit", account:account, body:["writes":writes])
        } catch let issue as AccessIssue where issue.code == 403 {
            throw AccessIssue("Check your verified email, assigned name and access code.")
        }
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
        guard let http = response as? HTTPURLResponse, data.count<=800000 else { throw AccessIssue("Unexpected server response.") }
        let value = (try? JSONSerialization.jsonObject(with:data)) as? [String:Any] ?? [:]
        guard (200..<300).contains(http.statusCode) else {
            throw AccessIssue(value["message"] as? String ?? "Could not verify your account.",http.statusCode)
        }
        return value
    }

    private static func validDigest(_ value: String) -> Bool {
        value.count==64 && value.range(of:"^[0-9a-f]{64}$",options:.regularExpression) != nil
    }
    private static func install(_ result: [String:Any], account: Account,
                                progress: (String, Int, Int) -> Void) async throws {
        let fields = result["fields"] as? [String:[String:String]] ?? [:]
        guard let digest = fields["sha256"]?["stringValue"], validDigest(digest),
              let sizeText = fields["size"]?["integerValue"], let size = Int(sizeText), (1...110_000_000).contains(size),
              let countText = fields["parts"]?["integerValue"], let count = Int(countText),
              count == (size + chunkBytes - 1) / chunkBytes else {
            throw AccessIssue("The course download manifest was invalid.")
        }
        let fm = FileManager.default
        try fm.createDirectory(at:cache,withIntermediateDirectories:true)
        let destination = cache.appendingPathComponent(digest,isDirectory:true)
        if !fm.fileExists(atPath:destination.appendingPathComponent("index.html").path) {
            let archiveFile = cache.appendingPathComponent(digest + ".partial")
            if !fm.fileExists(atPath:archiveFile.path) {
                guard fm.createFile(atPath:archiveFile.path, contents:nil) else { throw AccessIssue("Cannot create the course download.") }
            }
            let output = try FileHandle(forWritingTo:archiveFile)
            defer { try? output.close() }
            let existing = Int(try output.seekToEnd())
            let offset = existing == size ? size : (existing < size ? existing - existing % chunkBytes : 0)
            try output.truncate(atOffset:UInt64(offset))
            try output.seek(toOffset:UInt64(offset))
            if offset < size {
                progress("downloading", offset, size)
                for part in (offset / chunkBytes)..<count {
                    let path = "/protectedContent/" + digest + "/parts/" + String(format:"%04d",part)
                    let chunk = try await firestore(path, account:account)
                    guard let fields = chunk["fields"] as? [String:[String:String]],
                          let bytes = fields["payload"]?["bytesValue"], let data = Data(base64Encoded:bytes),
                          data.count == min(chunkBytes, size - part * chunkBytes) else {
                        throw AccessIssue("Course download is incomplete.")
                    }
                    try output.write(contentsOf:data)
                    progress("downloading", min(size, (part + 1) * chunkBytes), size)
                }
            }
            try output.synchronize()
            progress("verifying", size, size)
            let handle=try FileHandle(forReadingFrom:archiveFile);defer { try? handle.close() }
            var hash=SHA256()
            while let data=try handle.read(upToCount:65536),!data.isEmpty { hash.update(data:data) }
            guard hash.finalize().map({String(format:"%02x",$0)}).joined()==digest else {
                try? fm.removeItem(at:archiveFile)
                throw AccessIssue("Content digest did not match.")
            }
            progress("preparing", size, size)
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
            try? fm.removeItem(at:archiveFile)
        }
        var noBackup=URLResourceValues();noBackup.isExcludedFromBackup=true
        var cacheRoot=cache;try cacheRoot.setResourceValues(noBackup)
        defaults.set(digest,forKey:"entitlement.digest")
        defaults.set(account.uid,forKey:"entitlement.owner")
        defaults.set(Date().timeIntervalSince1970,forKey:"entitlement.checked")
        progress("ready", size, size)
    }
}
