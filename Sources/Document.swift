import AppKit
import WebKit
import UniformTypeIdentifiers
import CryptoKit

final class Documents: NSDocumentController {
    override func typeForContents(of url: URL) throws -> String {
        if FileSupport.ext.contains(url.pathExtension.lowercased()){return FileSupport.type}
        return try super.typeForContents(of:url)
    }
    override func documentClass(forType typeName:String) -> AnyClass? {
        if typeName==FileSupport.type || typeName=="Markdown" {return MDLitoDocument.self}
        return super.documentClass(forType:typeName)
    }
}

private final class Bridge:NSObject,WKScriptMessageHandler {
    weak var owner:MDLitoDocument?
    func userContentController(_ userContentController:WKUserContentController,didReceive message:WKScriptMessage){
        guard message.frameInfo.isMainFrame, let params=message.body as? [String:Any],let op=params["op"] as? String else{return}
        owner?.handle(op,params)
    }
}

@objc(MDLitoDocument) final class MDLitoDocument:NSDocument,WKNavigationDelegate {
    private var file=MarkdownFile()
    private var original=""
    private var web:WKWebView?
    private var pageReady=false
    private var reloadCount=0
    private var pending:[String]=[]
    private var kind="md",loaded=false
    // Keep an in-memory copy so moving the running .app never breaks a new window.
    static let readerPage:String? = {
        guard let url=Bundle.main.url(forResource:"index",withExtension:"html") else{return nil}
        return try? String(contentsOf:url,encoding:.utf8)
    }()
    private func showPage(_ view:WKWebView) {
        guard let html=Self.readerPage else{showError(view);return}
        view.loadHTMLString(html,baseURL:nil)
    }
    private func showError(_ view:WKWebView) {
        guard let window=view.window else{return}
        let alert=NSAlert()
        alert.messageText=tr("loadFail")
        alert.informativeText=tr("reload")
        alert.beginSheetModal(for:window)
    }
    func webView(_ view:WKWebView,didFailProvisionalNavigation navigation:WKNavigation!,withError error:Error){
        if (error as NSError).code != NSURLErrorCancelled {showError(view)}
    }
    func webView(_ view:WKWebView,didFail navigation:WKNavigation!,withError error:Error){
        if (error as NSError).code != NSURLErrorCancelled {showError(view)}
    }
    func webView(_ view:WKWebView,didFinish navigation:WKNavigation!) {
        view.evaluateJavaScript("typeof window.LitoUI === 'object'"){ [weak self,weak view] result,_ in
            guard let self,let view else{return}
            if result as? Bool != true{ self.showError(view) }
            else if !self.pageReady{self.pageReady=true;self.loadModel()}
        }
    }
    func localize(){
        if pageReady{call("setLocale",[Language.current,Language.choice])}
    }
    private var modeKey:String? {
        guard let url=fileURL else{return nil}
        return "format."+SHA256.hash(data:Data(url.path.utf8)).map{String(format:"%02x",$0)}.joined()
    }
    override class var autosavesInPlace:Bool {false}
    override class var readableTypes:[String]{[FileSupport.type]}
    override class var writableTypes:[String]{[FileSupport.type]}
    override init(){super.init();hasUndoManager=false}
    override func read(from data:Data,ofType typeName:String)throws {
        file=try MarkdownFile(data)
        original=file.text
        loaded=true
        if pageReady { loadModel() }
    }
    override func data(ofType typeName:String)throws ->Data {file.data}
    override func prepareSavePanel(_ savePanel:NSSavePanel)->Bool {
        let ok=super.prepareSavePanel(savePanel)
        savePanel.isExtensionHidden=false
        savePanel.canSelectHiddenExtension=true
        if fileURL==nil{
            let name=["post":tr("post")+".tg","article":tr("article")+".article","caption":tr("caption")+".caption"][kind] ?? tr("untitled")
            savePanel.nameFieldStringValue=name+".md"
        }
        return ok
    }
    override func save(to url: URL, ofType typeName: String, for saveOperation: NSDocument.SaveOperationType, completionHandler: @escaping (Error?) -> Void) {
        let snapshot=file.text
        super.save(to:url,ofType:typeName,for:saveOperation){[weak self] error in
            if error==nil,let self=self,saveOperation == .saveOperation || saveOperation == .saveAsOperation {
                self.original=snapshot
                self.rememberMode()
                self.toast(tr("saved"))
            }
            completionHandler(error)
        }
    }
    func rememberMode(){
        if let key=modeKey{UserDefaults.standard.set(kind,forKey:key)}
    }
    func applyStyle(_ style:[String:Any]){
        let theme=style["theme"] as? String
        let appearance:NSAppearance? = theme=="dark" ? NSAppearance(named:.darkAqua) : theme=="light" ? NSAppearance(named:.aqua) : nil
        web?.window?.appearance=appearance
    }
    override func makeWindowControllers() {
        let screen=NSScreen.main?.visibleFrame.size ?? NSSize(width:1300,height:840)
        let size=NSSize(width:min(1050,screen.width*0.88),height:min(820,screen.height*0.88))
        let window=NSWindow(contentRect:NSRect(origin:.zero,size:size),styleMask:[.titled,.closable,.resizable,.miniaturizable],backing:.buffered,defer:false)
        window.contentMinSize=NSSize(width:630,height:365)
        window.tabbingMode = .preferred
        window.tabbingIdentifier="com.saptsov.MDLito.docs"
        window.isRestorable=false
        window.center()
        let config=WKWebViewConfiguration()
        config.websiteDataStore = .nonPersistent()
        config.preferences.javaScriptCanOpenWindowsAutomatically=false
        let proxy=Bridge();proxy.owner=self
        config.userContentController.add(proxy,name:"lito")
        let view=WKWebView(frame:NSRect(origin:.zero,size:size),configuration:config)
        view.navigationDelegate=self
        view.allowsBackForwardNavigationGestures=false
        view.autoresizingMask=[.width,.height]
        web=view
        window.contentView=view
        let controller=NSWindowController(window:window)
        addWindowController(controller)
        controller.shouldCascadeWindows=true
        if let style=UserDefaults.standard.dictionary(forKey:"style"){applyStyle(style)}
        showPage(view)
        window.makeFirstResponder(view)
    }
    override func close() {
        web?.configuration.userContentController.removeScriptMessageHandler(forName:"lito")
        web?.navigationDelegate=nil;web=nil
        super.close()
    }
    func webView(_ webView:WKWebView,decidePolicyFor navigationAction:WKNavigationAction,decisionHandler:@escaping(WKNavigationActionPolicy)->Void) {
        let url=navigationAction.request.url
        decisionHandler(url?.absoluteString=="about:blank" && navigationAction.targetFrame?.isMainFrame != false ? .allow : .cancel)
    }
    func webViewWebContentProcessDidTerminate(_ webView:WKWebView) {
        pageReady=false
        if reloadCount < 2 {
            reloadCount+=1
            showPage(webView)
        } else if let window=webView.window {
            let alert=NSAlert()
            alert.messageText=tr("loadFail")
            alert.informativeText=tr("reload")
            alert.beginSheetModal(for:window)
        }
    }
    func call(_ function:String,_ args:[Any]=[]){
        guard let bytes=try? JSONSerialization.data(withJSONObject:args),
              let s=String(data:bytes,encoding:.utf8) else{return}
        web?.evaluateJavaScript("window.LitoUI.\(function)(...\(s)); void 0"){ [weak self] _,err in
            if let error=err, self?.web != nil { NSLog("MDLito: %@",error.localizedDescription) }
        }
    }
    func command(_ c:String){if pageReady{call("command",[c])}else{pending.append(c)}}
    func toast(_ value:String){call("notify",[value])}
    func loadModel(){
        if let url=fileURL{
            let ext=url.deletingPathExtension().pathExtension.lowercased()
            let defaultMode=["tg":"post","article":"article","caption":"caption"][ext] ?? "md"
            kind=modeKey.flatMap{UserDefaults.standard.string(forKey:$0)} ?? defaultMode
        }
        let params:[String:Any]=["locale":Language.current,"choice":Language.choice,"kind":kind,"text":file.text,"fresh":!loaded && fileURL==nil,"style":UserDefaults.standard.dictionary(forKey:"style") ?? [:]]
        call("init",[params])
        for c in pending{command(c)};pending.removeAll()
    }
    func handle(_ op:String,_ args:[String:Any]){
        switch op {
        case "ready":
            if !pageReady{pageReady=true;loadModel()}
        case "language":
            if let code=args["value"] as? String{(NSApp.delegate as? AppDelegate)?.changeLanguage(code)}
        case "changed":
            guard let value=args["text"] as? String else{return}
            file.text=value
            if value.utf8.elementsEqual(original.utf8) {updateChangeCount(.changeCleared)}
            else if !isDocumentEdited {updateChangeCount(.changeDone)}
        case "mode":
            guard let k=args["kind"] as? String,["md","post","caption","article"].contains(k) else{return}
            kind=k;rememberMode()
        case "style":
            if let prefs=args["style"] as? [String:Any]{UserDefaults.standard.set(prefs,forKey:"style");applyStyle(prefs)}
        case "open":NSDocumentController.shared.openDocument(nil)
        case "save":save(nil)
        case "saveAs":saveAs(nil)
        case "default":(NSApp.delegate as? AppDelegate)?.setDefault(nil)
        case "guide":(NSApp.delegate as? AppDelegate)?.guide(nil)
        case "copy":copyText(args)
        case "link":if let u=args["url"] as? String{follow(u)}
        case "image":image(args)
        default:break
        }
    }
    private func image(_ p:[String:Any]){
        guard let name=p["file"] as? String,let v=p["version"] as? Int,let index=p["index"] as? Int else{return}
        let source=fileURL
        DispatchQueue.global(qos:.utility).async { [weak self] in
            guard let url=FileSupport.local(name.removingPercentEncoding ?? name,near:source,extensions:["jpg","jpeg","png","gif","webp"]),
                  let size=try? url.resourceValues(forKeys:[.fileSizeKey]).fileSize,size<16*1024*1024,
                  let bytes=try? Data(contentsOf:url),bytes.count<16*1024*1024 else{return}
            let ext=url.pathExtension.lowercased()
            let data="data:image/"+(ext=="jpg" ? "jpeg":ext)+";base64,"+bytes.base64EncodedString()
            DispatchQueue.main.async{[weak self] in self?.call("imageReady",[v,index,data])}
        }
    }
    private func follow(_ s:String){
        if let url=URL(string:s),["https","http","mailto","tel","tg"].contains(url.scheme?.lowercased() ?? ""){
            NSWorkspace.shared.open(url);return
        }
        let rel=String(s.prefix(while:{$0 != "#"}))
        guard let u=FileSupport.local(rel.removingPercentEncoding ?? rel,near:fileURL,extensions:FileSupport.ext) else {toast(tr("badLink"));return}
        NSDocumentController.shared.openDocument(withContentsOf:u,display:true){_,_,err in if let e=err {NSApp.presentError(e)}}
    }
    private func copyText(_ p:[String:Any]){
        guard let text=p["text"] as? String,let type=p["type"] as? String else{return}
        let item=NSPasteboardItem()
        item.setString(text,forType:.string)
        if type=="telegram",let html=p["html"] as? String,let tags=p["tags"] as? [[String:Any]]{
            let formatted="<meta charset=\"utf-8\"><div style=\"white-space:pre-wrap\">"+html.replacingOccurrences(of:"\n",with:"<br>")+"</div>"
            item.setData(Data(formatted.utf8),forType:.html)
            let prefix="com.trolltech.anymime.application--x-td-field-"
            item.setData(Data(text.utf8),forType:NSPasteboard.PasteboardType(prefix+"text"))
            item.setData(TelegramPasteboard.serialize(tags,length:text.utf16.count),forType:NSPasteboard.PasteboardType(prefix+"tags"))
        }
        let board=NSPasteboard.general;board.clearContents()
        if board.writeObjects([item]){
            let formats=["html":"HTML","v2":"MarkdownV2","source":"Rich Markdown"]
            if let format=formats[type] {toast(tr("copyBot").replacingOccurrences(of:"{format}",with:format))}
            else{toast(tr(type=="telegram" ? "copyTG":"copied"))}
        }else{toast(tr("copyFail"))}
    }
}
