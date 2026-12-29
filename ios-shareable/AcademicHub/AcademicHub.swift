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
        let script = """
        (() => {
          let orientation = '(orientation)';
          window.AcademicSystem = {
            orientation: () => orientation,
            setOrientation: value => {
              if (value !== 'portrait' && value !== 'landscape') return;
              orientation = value;
              window.webkit.messageHandlers.hub.postMessage({ type: 'orientation', value });
            }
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
        if let url = URL(string: "academic-preview://hub/index.html") { web.load(URLRequest(url: url)) }
        return web
    }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
    static func dismantleUIView(_ uiView: WKWebView, coordinator: Coordinator) {
        uiView.stopLoading()
        uiView.configuration.userContentController.removeScriptMessageHandler(forName: "hub")
    }
    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
        weak var web: WKWebView?
        private let haptic = UISelectionFeedbackGenerator()
        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            let url = navigationAction.request.url
            decisionHandler(url?.scheme == "academic-preview" && url?.host == "hub" ? .allow : .cancel)
        }
        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { Orientation.apply(webView.window) }
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.scheme == "academic-preview",
                  let body = message.body as? [String: String] else { return }
            if body["type"] == "haptic" { haptic.selectionChanged() }
            if body["type"] == "orientation", let value = body["value"], ["portrait","landscape"].contains(value) {
                UserDefaults.standard.set(value, forKey: "academic.orientation")
                Orientation.apply(web?.window)
            }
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
        let base = resources.appendingPathComponent("PreviewAssets", isDirectory: true).resolvingSymlinksInPath()
        let file = base.appendingPathComponent(String(url.path.dropFirst())).resolvingSymlinksInPath()
        guard file.path.hasPrefix(base.path + "/"),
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
