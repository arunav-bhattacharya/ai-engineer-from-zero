// Build one time: swiftc -O redo/pipeline/webkit-meas.swift -o /tmp/meas. Then, for example: /tmp/meas https://…/lessons/w06d2/ 1440 860 redo/pipeline/webkit-center.js shot.png
// meas URL|FILE WIDTH HEIGHT JSFILE [OUT.png] : opens a page in WebKit (the engine of Safari), runs a script (async body, returns a string) and takes a picture
import AppKit
import WebKit
let a = CommandLine.arguments
final class N: NSObject, WKNavigationDelegate { var done = false; func webView(_ w: WKWebView, didFinish n: WKNavigation!) { done = true } ; func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { print("FAIL", e); exit(1) } }
let app = NSApplication.shared; app.setActivationPolicy(.prohibited)
let W = Double(a[2])!, H = Double(a[3])!
let c = WKWebViewConfiguration(); c.websiteDataStore = .nonPersistent()
let w = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H), configuration: c)
w.perform(NSSelectorFromString("_setWindowOcclusionDetectionEnabled:"), with: nil)   // nil is NO: the page runs as in a window that is seen
let win = NSWindow(contentRect: NSRect(x: -4000, y: -4000, width: W, height: H), styleMask: [.borderless], backing: .buffered, defer: false); win.contentView = w; win.orderBack(nil)
let n = N(); w.navigationDelegate = n
if a[1].hasPrefix("http") { w.load(URLRequest(url: URL(string: a[1])!)) } else { let u = URL(fileURLWithPath: a[1]); w.loadFileURL(u, allowingReadAccessTo: u.deletingLastPathComponent()) }
func spin(_ s: Double) { RunLoop.main.run(until: Date(timeIntervalSinceNow: s)) }
let t0 = Date(); while !n.done && Date().timeIntervalSince(t0) < 40 { spin(0.05) }
spin(1.5); var fin = false
w.callAsyncJavaScript(try! String(contentsOfFile: a[4], encoding: .utf8), arguments: [:], in: nil, in: .page) { r in switch r { case .success(let v): print(v ?? "nil"); case .failure(let e): print("JS", e) }; fin = true }
let t1 = Date(); while !fin && Date().timeIntervalSince(t1) < 40 { spin(0.05) }
if a.count > 5 { var s = false; spin(0.4); w.takeSnapshot(with: nil) { i, e in if let i = i, let t = i.tiffRepresentation, let b = NSBitmapImageRep(data: t) { try? b.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[5])) } else { print("shot", e as Any) }; s = true }; let t2 = Date(); while !s && Date().timeIntervalSince(t2) < 15 { spin(0.05) } }
exit(0)
