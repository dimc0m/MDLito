import AppKit

// Construct AppKit controls in an isolated test process. No window is shown.
@MainActor
func runNativeTests() throws {
    _ = NSApplication.shared
    precondition(NSDocumentController.shared.documents.isEmpty)
    let appDelegate = AppDelegate()
    let panel = SettingsController(owner: appDelegate)
    let prefs = UserDefaults.standard
    let original = prefs.volatileDomain(forName: UserDefaults.argumentDomain)
    defer {prefs.setVolatileDomain(original, forName: UserDefaults.argumentDomain)}
    for selection in ["auto"] + Language.codes {
        var domain = original
        domain["displayLanguage"] = selection
        prefs.setVolatileDomain(domain, forName: UserDefaults.argumentDomain)
        appDelegate.setupMenus()
        panel.refresh()
        let main = NSApp.mainMenu!.items[0].submenu!
        main.update()
        let settings = main.items.first { $0.action == #selector(AppDelegate.showSettings(_:)) }!
        precondition(settings.keyEquivalent == "," && settings.keyEquivalentModifierMask.contains(.command))
        precondition(settings.isEnabled && settings.target === appDelegate)
        let entry = main.items.first { $0.submenu?.title == tr("language") }!
        let menu = entry.submenu!
        menu.update()
        precondition(entry.isEnabled && menu.items[1].isSeparatorItem)
        let codes = menu.items.compactMap{$0.representedObject as? String}
        let options = Language.options(in: Language.current)
        precondition(codes == options.map{$0.code} && codes.count == 23)
        let active = menu.items.filter{$0.state == .on}
        precondition(active.count == 1 && active[0].representedObject as? String == selection)
        precondition(menu.items.filter{!$0.isSeparatorItem}.allSatisfy{$0.isEnabled && $0.target === appDelegate && $0.action == #selector(AppDelegate.selectLanguage(_:))})
        precondition(panel.window?.title == tr("preferences"))
        precondition(panel.picker.selectedItem?.representedObject as? String == selection)
        precondition(panel.picker.itemTitles == menu.items.map{$0.title})
        precondition(panel.picker.isEnabled && panel.picker.target === panel && panel.picker.action != nil)
        precondition(panel.picker.itemArray.allSatisfy{$0.isSeparatorItem || $0.isEnabled})
        panel.window!.contentView?.layoutSubtreeIfNeeded()
        precondition(panel.picker.frame.width > 200 && !panel.picker.hasAmbiguousLayout)
        precondition(!panel.window!.isVisible)
    }
    print("PASS: AppKit language submenu, Settings, Cmd-comma, 23 choices with no document")
}
