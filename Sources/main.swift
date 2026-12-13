import AppKit
import UniformTypeIdentifiers

final class AppDelegate:NSObject,NSApplicationDelegate,NSMenuItemValidation {
    var current:MDLitoDocument? {NSDocumentController.shared.currentDocument as? MDLitoDocument}
    func applicationWillFinishLaunching(_ note:Notification){
        Language.migrateSettings()
        _=Language.guides
        _=MDLitoDocument.readerPage
        setupMenus()
    }
    func applicationDidFinishLaunching(_ note:Notification){
        NSApp.activate(ignoringOtherApps:true)
    }
    @objc func route(_ sender:NSMenuItem){
        if let key=sender.representedObject as? String {current?.command(key)}
    }
    @objc func post(_ sender:Any?){
        do {
            let d=try NSDocumentController.shared.openUntitledDocumentAndDisplay(true)
            (d as? MDLitoDocument)?.command("telegram")
        } catch {NSApp.presentError(error)}
    }
    @objc func guide(_ sender:Any?) {
        guard let data=Language.guides[Language.current] ?? Language.guides["en"] else{return}
        do {
            let doc=try NSDocumentController.shared.makeUntitledDocument(ofType:FileSupport.type)
            try doc.read(from:data,ofType:FileSupport.type)
            NSDocumentController.shared.addDocument(doc)
            doc.makeWindowControllers();doc.showWindows()
        }catch{NSApp.presentError(error)}
    }
    @objc func recent(_ item:NSMenuItem) {
        guard let url=item.representedObject as? URL else{return}
        NSDocumentController.shared.openDocument(withContentsOf:url,display:true){_,_,err in if let e=err {NSApp.presentError(e)}}
    }
    @objc func setDefault(_ sender:Any?){
        let app=Bundle.main.bundleURL
        let candidate=UTType(filenameExtension:"md")
        let uti=(candidate?.preferredFilenameExtension == "md" && candidate?.isDeclared == true)
            ? candidate! : UTType(importedAs:FileSupport.type,conformingTo:.plainText)
        let alert=NSAlert()
        alert.messageText=tr("setQuestion")
        alert.informativeText=tr("setNote")
        alert.addButton(withTitle:tr("makeDefault"))
        alert.addButton(withTitle:tr("cancel"))
        guard alert.runModal() == .alertFirstButtonReturn else{return}
        NSWorkspace.shared.setDefaultApplication(at:app,toOpen:uti){error in
            DispatchQueue.main.async {
                let info=NSAlert()
                if error != nil {
                    info.messageText=tr("defaultError")
                    info.informativeText=tr("defaultHow")
                }else{info.messageText=tr("defaultOK")}
                info.runModal()
            }
        }
    }
    func validateMenuItem(_ item:NSMenuItem)->Bool {
        if item.action == #selector(route(_:)){return current != nil}
        return true
    }
    private var settingsController: SettingsController?
    @objc func showSettings(_ sender: Any?) {
        if settingsController == nil { settingsController = SettingsController(owner: self) }
        settingsController?.showWindow(sender)
        settingsController?.window?.makeKeyAndOrderFront(sender)
    }
    @objc func selectLanguage(_ sender:NSMenuItem){
        if let code=sender.representedObject as? String {changeLanguage(code)}
    }
    func changeLanguage(_ code:String) {
        guard code=="auto" || Language.codes.contains(code) else{return}
        UserDefaults.standard.set(code,forKey:"displayLanguage")
        // Rebuild outside the NSMenu tracking loop. Never reset a document's text or undo history.
        DispatchQueue.main.async { [weak self] in
            self?.setupMenus()
            self?.settingsController?.refresh()
            for case let doc as MDLitoDocument in NSDocumentController.shared.documents { doc.localize() }
        }
    }
    func setupMenus(){
        let bar=NSMenu()
        func menu(_ title:String)->NSMenu{
            let item=NSMenuItem(title:title,action:nil,keyEquivalent:"")
            let sub=NSMenu(title:title);item.submenu=sub;bar.addItem(item);return sub
        }
        @discardableResult func item(_ m:NSMenu,_ title:String,_ action:Selector,_ key:String="",_ mods:NSEvent.ModifierFlags = .command,_ target:AnyObject?=nil)->NSMenuItem {
            let i=m.addItem(withTitle:title,action:action,keyEquivalent:key)
            i.keyEquivalentModifierMask=mods;i.target=target;return i
        }
        func routeItem(_ m:NSMenu,_ title:String,_ code:String,_ key:String="",_ mods:NSEvent.ModifierFlags = .command){
            item(m,title,#selector(route(_:)),key,mods,self).representedObject=code
        }
        func sep(_ m:NSMenu){m.addItem(.separator())}
        let a=menu("MDLito")
        item(a,tr("about"),#selector(NSApplication.orderFrontStandardAboutPanel(_:)))
        sep(a)
        let preferences=item(a,tr("preferences")+"…",#selector(showSettings(_:)),",",.command,self)
        preferences.image=NSImage(systemSymbolName:"gearshape",accessibilityDescription:nil)
        let picker=LanguagePicker.makeMenu(locale:Language.current,selection:Language.choice,target:self)
        let languages=a.addItem(withTitle:picker.title,action:nil,keyEquivalent:"")
        languages.image=NSImage(systemSymbolName:"globe",accessibilityDescription:nil)
        languages.submenu=picker
        item(a,tr("defaultApp"),#selector(setDefault(_:)),"",[],self)
        sep(a)
        let svc=NSMenu(title:tr("services"))
        a.addItem(withTitle:tr("services"),action:nil,keyEquivalent:"").submenu=svc
        NSApp.servicesMenu=svc
        sep(a)
        item(a,tr("hideApp"),#selector(NSApplication.hide(_:)),"h")
        item(a,tr("hideOthers"),#selector(NSApplication.hideOtherApplications(_:)),"h",[.option,.command])
        item(a,tr("showAll"),#selector(NSApplication.unhideAllApplications(_:)))
        sep(a);item(a,tr("quit"),#selector(NSApplication.terminate(_:)),"q")
        let f=menu(tr("file"))
        item(f,tr("new"),#selector(NSDocumentController.newDocument(_:)),"n",.command,NSDocumentController.shared)
        item(f,tr("newPost"),#selector(post(_:)),"n",[.shift,.command],self)
        item(f,tr("openMenu"),#selector(NSDocumentController.openDocument(_:)),"o",.command,NSDocumentController.shared)
        let recent=NSMenu(title:tr("recent"));recent.delegate=self
        f.addItem(withTitle:tr("recent"),action:nil,keyEquivalent:"").submenu=recent
        sep(f)
        item(f,tr("close"),#selector(NSWindow.performClose(_:)),"w")
        item(f,tr("save"),#selector(NSDocument.save(_:)),"s")
        item(f,tr("saveAs"),#selector(NSDocument.saveAs(_:)),"s",[.command,.shift])
        let e=menu(tr("editMenu"))
        item(e,tr("undo"),Selector(("undo:")),"z")
        item(e,tr("redo"),Selector(("redo:")),"z",[.command,.shift]);sep(e)
        item(e,tr("cut"),#selector(NSText.cut(_:)),"x")
        item(e,tr("copy"),#selector(NSText.copy(_:)),"c")
        item(e,tr("paste"),#selector(NSText.paste(_:)),"v")
        item(e,tr("all"),#selector(NSText.selectAll(_:)),"a");sep(e)
        routeItem(e,tr("export"),"export","c",[.shift,.command]);sep(e)
        routeItem(e,tr("find")+"…","find","f");routeItem(e,tr("nextMatch"),"next","g");routeItem(e,tr("prevMatch"),"prev","g",[.shift,.command])
        let view=menu(tr("view"))
        routeItem(view,tr("read"),"read","1");routeItem(view,tr("edit"),"edit","2");routeItem(view,tr("split"),"split","3")
        routeItem(view,tr("toggle"),"toggle","e")
        routeItem(view,tr("outline"),"outline","o",[.shift,.command]);sep(view)
        routeItem(view,tr("bigger"),"bigger","=");routeItem(view,tr("smaller"),"smaller","-")
        routeItem(view,tr("reset"),"reset","0");sep(view)
        item(view,tr("full"),#selector(NSWindow.toggleFullScreen(_:)),"f",[.command,.control])
        let format=menu(tr("format"))
        routeItem(format,tr("bold"),"b","b");routeItem(format,tr("italic"),"i","i");routeItem(format,tr("underline"),"u","u")
        routeItem(format,tr("strike"),"strike");routeItem(format,tr("link")+"…","link","k")
        routeItem(format,tr("spoiler"),"hide");routeItem(format,tr("quote"),"quote");routeItem(format,tr("code"),"code")
        let w=menu(tr("window"))
        item(w,tr("minimize"),#selector(NSWindow.performMiniaturize(_:)),"m")
        item(w,tr("zoom"),#selector(NSWindow.performZoom(_:)))
        item(w,tr("front"),#selector(NSApplication.arrangeInFront(_:)))
        NSApp.windowsMenu=w
        let h=menu(tr("help"));item(h,tr("guide"),#selector(guide(_:)),"/",[.command,.shift],self)
        NSApp.helpMenu=h; NSApp.mainMenu=bar
    }
}
extension AppDelegate:NSMenuDelegate {
    func menuNeedsUpdate(_ menu:NSMenu){
        menu.removeAllItems()
        for url in NSDocumentController.shared.recentDocumentURLs.prefix(15) {
            let item=menu.addItem(withTitle:url.lastPathComponent,action:#selector(recent(_:)),keyEquivalent:"")
            item.target=self; item.representedObject=url; item.toolTip=url.path
        }
        if menu.items.isEmpty{menu.addItem(withTitle:tr("noRecent"),action:nil,keyEquivalent:"")}
        else {
            menu.addItem(.separator())
            menu.addItem(withTitle:tr("clearRecent"),action:#selector(NSDocumentController.clearRecentDocuments(_:)),keyEquivalent:"").target=NSDocumentController.shared
        }
    }
}
#if !LITO_TEST
let app=NSApplication.shared
#endif
let documents=Documents()
let delegate=AppDelegate()
#if LITO_TEST
try MainActor.assumeIsolated { try runNativeTests() }
#else
app.setActivationPolicy(.regular)
app.delegate=delegate
app.run()

#endif
