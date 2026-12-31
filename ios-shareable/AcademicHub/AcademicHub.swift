import SwiftUI
import UIKit
import WebKit

@main
struct AcademicHubApp: App {
    @UIApplicationDelegateAdaptor(HubDelegate.self) var delegate
    var body: some Scene {
        WindowGroup { HubReader().background(Color(uiColor: .systemBackground)) }
    }
}

final class HubDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, supportedInterfaceOrientationsFor window: UIWindow?) -> UIInterfaceOrientationMask {
        // Let Stage Manager and iPad multitasking determine the available space.
        if UIDevice.current.userInterfaceIdiom == .pad { return .all }
        return Orientation.preferred
    }
}

private enum Orientation {
    static var value: String { UserDefaults.standard.string(forKey: "academic.orientation") ?? "portrait" }
    static var preferred: UIInterfaceOrientationMask { value == "landscape" ? .landscape : .portrait }
    static func apply(_ window: UIWindow?) {
        window?.rootViewController?.setNeedsUpdateOfSupportedInterfaceOrientations()
        window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: preferred)) { _ in
            // The OS may decline geometry changes in a multi-window scene.
        }
    }
}

struct HubReader: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }
    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .default()
        configuration.setURLSchemeHandler(PreviewAssetLoader(), forURLScheme: "academic-preview")
        configuration.userContentController.add(context.coordinator, name: "hub")
        let orientation = Orientation.value == "landscape" ? "landscape" : "portrait"
        let accessConfigured = ShareAccess.configured ? "true" : "false"
        let script = """
        (() => {
          let orientation = '\(orientation)';
          window.AcademicSystem = {
            orientation: () => orientation,
            setOrientation: value => {
              if (value !== 'portrait' && value !== 'landscape') return;
              orientation = value;
              window.webkit.messageHandlers.hub.postMessage({ type: 'orientation', value });
            }
          };
          window.AcademicAccess = {
            configured: () => \(accessConfigured),
            edition: () => 'shareable',
            platform: () => 'iOS',
            send: (id, operation, payload) => window.webkit.messageHandlers.hub.postMessage({type:'access', id, operation, payload})
          };
          window.AcademicFiles = {
            save: (name, mime, data) => window.webkit.messageHandlers.hub.postMessage({type:'export',name,data})
          };
          window.AcademicHaptics = {
            perform: () => window.webkit.messageHandlers.hub.postMessage({ type: 'haptic' })
          };
        })();
        """
        configuration.userContentController.addUserScript(WKUserScript(source: script, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let web = WKWebView(frame: .zero, configuration: configuration)
        web.navigationDelegate = context.coordinator
        context.coordinator.web = web
        context.coordinator.load(full: ShareAccess.authorizedDirectory() != nil)
        context.coordinator.watchAccess()
        return web
    }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
    static func dismantleUIView(_ uiView: WKWebView, coordinator: Coordinator) {
        coordinator.stopWatching()
        uiView.stopLoading()
        uiView.configuration.userContentController.removeScriptMessageHandler(forName: "hub")
    }
    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
        weak var web: WKWebView?
        private var observer: NSObjectProtocol?
        private var timer: Timer?
        private var downloading = false
        func load(full: Bool) {
            let path = full ? "/entitled/index.html" : "/index.html"
            if let url = URL(string:"academic-preview://hub" + path) { web?.load(URLRequest(url:url)) }
        }
        func watchAccess() {
            observer=NotificationCenter.default.addObserver(forName:UIApplication.didBecomeActiveNotification,object:nil,queue:.main){[weak self] _ in self?.verifyAccess()}
            timer=Timer.scheduledTimer(withTimeInterval: 15*60,repeats:true){[weak self] _ in self?.verifyAccess()}
            verifyAccess()
        }
        func stopWatching() {
            if let observer { NotificationCenter.default.removeObserver(observer) }
            timer?.invalidate()
        }
        private func verifyAccess() {
            guard web?.url?.path.hasPrefix("/entitled/") == true else { return }
            Task { @MainActor in
                let approved=await ShareAccess.synchronize()
                if !approved && web?.url?.path.hasPrefix("/entitled/") == true { load(full:false) }
            }
        }
        private let haptic = UISelectionFeedbackGenerator()
        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            let url = navigationAction.request.url
            decisionHandler(url?.scheme == "academic-preview" && url?.host == "hub" ? .allow : .cancel)
        }
        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            Orientation.apply(webView.window)
            verifyAccess()
            if webView.url?.path == "/index.html", ShareAccess.hasSession() {
                webView.evaluateJavaScript("window.__academicRestoreSession?.()")
            }
        }
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.scheme == "academic-preview",
                  let body = message.body as? [String: String] else { return }
            if body["type"] == "export",let name=body["name"],let encoded=body["data"],
               encoded.utf8.count<=90_000_000,let data=Data(base64Encoded:encoded),let window=web?.window {
                let fileName=String(name.split(separator:"/").last ?? "AcademicHub-export")
                guard !fileName.isEmpty,fileName != ".",fileName != "..",!fileName.contains("\\") else { return }
                let folder=FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString,isDirectory:true)
                do {
                    try FileManager.default.createDirectory(at:folder,withIntermediateDirectories:true)
                    let file=folder.appendingPathComponent(fileName)
                    try data.write(to:file,options:.atomic)
                    let picker=UIDocumentPickerViewController(forExporting:[file],asCopy:true)
                    var presenter=window.rootViewController
                    while let next=presenter?.presentedViewController { presenter=next }
                    presenter?.present(picker,animated:true)
                } catch { }
                return
            }
            if body["type"] == "access", let id=body["id"], id.range(of:"^[0-9]{1,12}$",options:.regularExpression) != nil,
               let operation=body["operation"],let payload=body["payload"],payload.utf8.count<=4096,
               let input=(try? JSONSerialization.jsonObject(with:Data(payload.utf8))) as? [String:Any] {
                Task { @MainActor in
                    await runAccess(id: id, operation: operation, input: input)
                }
                return
            }
            if body["type"] == "haptic" { haptic.selectionChanged() }
            if body["type"] == "orientation", let value = body["value"], ["portrait","landscape"].contains(value) {
                UserDefaults.standard.set(value, forKey: "academic.orientation")
                Orientation.apply(web?.window)
            }
        }

        @MainActor
        private func runAccess(id: String, operation: String, input: [String: Any]) async {
            let isDownload = operation == "download"
            let result: [String: Any]
            do {
                if isDownload && downloading {
                    throw AccessIssue("A download is already in progress.")
                }
                if isDownload { downloading = true }
                defer { if isDownload { downloading = false } }
                result = try await ShareAccess.handle(operation, input: input) { [weak self] stage, received, total in
                    Task { @MainActor in
                        self?.sendProgress(id: id, stage: stage, received: received, total: total)
                    }
                }
            } catch {
                await sendReply(id: id, result: ["error": error.localizedDescription])
                return
            }
            await sendReply(id: id, result: result)
            if operation == "openFull" { load(full: true) }
            if operation == "signOut" || (operation == "signIn" && web?.url?.path.hasPrefix("/entitled/") == true) {
                load(full: false)
            }
        }

        @MainActor
        private func sendProgress(id: String, stage: String, received: Int, total: Int) {
            let script = "window.__academicAccessProgress?.('\(id)','\(stage)',\(received),\(total))"
            web?.evaluateJavaScript(script, completionHandler: nil)
        }

        @MainActor
        private func sendReply(id: String, result: [String: Any]) async {
            guard let data = try? JSONSerialization.data(withJSONObject: result),
                  let json = String(data: data, encoding: .utf8) else { return }
            let safe = json.replacingOccurrences(of: "\u{2028}", with: "\\u2028")
                .replacingOccurrences(of: "\u{2029}", with: "\\u2029")
            let script = "window.__academicAccessReply?.('\(id)',\(safe))"
            _ = try? await web?.evaluateJavaScript(script)
        }

    }
}

final class PreviewAssetLoader: NSObject, WKURLSchemeHandler {
    private let mime = [
        "html":"text/html", "mjs":"text/javascript", "js":"text/javascript", "json":"application/json",
        "css":"text/css", "svg":"image/svg+xml", "webp":"image/webp", "woff2":"font/woff2", "pdf":"application/pdf"
    ]
    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url, url.host == "hub",
              let resources = Bundle.main.resourceURL else {
            urlSchemeTask.didFailWithError(URLError(.resourceUnavailable)); return
        }
        let entitled=url.path.hasPrefix("/entitled/")
        if entitled && ShareAccess.authorizedDirectory()==nil {
            urlSchemeTask.didFailWithError(URLError(.userAuthenticationRequired));return
        }
        let root=entitled ? ShareAccess.authorizedDirectory() : resources.appendingPathComponent("PreviewAssets",isDirectory:true)
        guard let base=root?.resolvingSymlinksInPath() else { urlSchemeTask.didFailWithError(URLError(.resourceUnavailable));return }
        let relative=String(url.path.dropFirst(entitled ? 10 : 1))
        let archivedFile=base.appendingPathComponent(relative).resolvingSymlinksInPath()
        guard archivedFile.path.hasPrefix(base.path + "/") else {
            urlSchemeTask.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        // Apply bundled app updates after the archive entitlement check.
        var file = archivedFile
        if entitled {
            let publicArt = relative.range(of: #"^(monoliths/[A-Z]{3}[0-9]{4}\.svg|notes-art/hd/AML20[567]0/g[1-6]\.webp)$"#,
                                          options: .regularExpression) != nil
            switch relative {
            case "crystal.css", "access-view.mjs", "course-cards.mjs", "fluid.mjs", "math.mjs", "notes-theme.mjs", "visual-gallery.mjs",
                 "notes-figures.mjs", "notes-tools.mjs", "notes-tools-extra.mjs", "svg-pen.mjs", "revision-models.mjs", "notes-figure-source.mjs", "scientific-labels.mjs":
                file = resources.appendingPathComponent("PreviewAssets/" + relative)
            case "pilot.mjs", "practice-studio.mjs", "practice-gaps.mjs", "notes-studio.mjs", "learning-studio.mjs",
                 "chapter-topics.mjs", "practice-landscape.mjs", "practice-pen-settings.mjs", "practice-handwriting.mjs":
                file = resources.appendingPathComponent("PreviewAssets/entitled-ui/" + relative)
            default:
                if publicArt { file = resources.appendingPathComponent("PreviewAssets/" + relative) }
            }
        }
        guard
              let data = try? Data(contentsOf: file, options: .mappedIfSafe),
              let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                  headerFields: ["Content-Type": mime[file.pathExtension] ?? "application/octet-stream",
                                 "Access-Control-Allow-Origin": "*"]) else {
            urlSchemeTask.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }
    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}
}
