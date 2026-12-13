import AppKit

// The menu bar and the native settings control share actions and selection codes.
// The document's language menu uses the same rows, embedded at build time.
enum LanguagePicker {
    static func makeMenu(locale: String, selection: String, target: AppDelegate? = nil) -> NSMenu {
        let menu = NSMenu(title: Language.strings[locale]?["language"] ?? "Language")
        menu.autoenablesItems = false
        for option in Language.options(in: locale) {
            let item = NSMenuItem(title: option.title,
                                  action: target == nil ? nil : #selector(AppDelegate.selectLanguage(_:)),
                                  keyEquivalent: "")
            item.representedObject = option.code
            item.target = target
            item.state = selection == option.code ? .on : .off
            menu.addItem(item)
            if option.code == "auto" { menu.addItem(.separator()) }
        }
        return menu
    }
}

final class SettingsController: NSWindowController {
    private let label = NSTextField(labelWithString: "")
    let picker = NSPopUpButton(frame: .zero, pullsDown: false)
    private weak var applicationDelegate: AppDelegate?

    init(owner: AppDelegate) {
        self.applicationDelegate = owner
        let win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 440, height: 96),
                           styleMask: [.titled, .closable], backing: .buffered, defer: true)
        win.isReleasedWhenClosed = false
        win.isRestorable = false
        win.tabbingMode = .disallowed
        super.init(window: win)
        let icon = NSImageView()
        icon.image = NSImage(systemSymbolName: "globe", accessibilityDescription: nil)
        icon.contentTintColor = .secondaryLabelColor
        label.setContentHuggingPriority(.required, for: .horizontal)
        label.setContentCompressionResistancePriority(.required, for: .horizontal)
        picker.setContentHuggingPriority(.defaultLow, for: .horizontal)
        picker.target = self
        picker.action = #selector(pick(_:))
        picker.autoenablesItems = false
        let row = NSStackView(views: [icon, label, picker])
        row.alignment = .centerY
        row.spacing = 8
        row.setCustomSpacing(18, after: label)
        row.translatesAutoresizingMaskIntoConstraints = false
        let content = win.contentView!
        content.addSubview(row)
        NSLayoutConstraint.activate([
            row.leadingAnchor.constraint(equalTo: content.leadingAnchor, constant: 24),
            row.trailingAnchor.constraint(equalTo: content.trailingAnchor, constant: -24),
            row.centerYAnchor.constraint(equalTo: content.centerYAnchor)
        ])
        win.initialFirstResponder = picker
        refresh()
        win.center()
    }
    required init?(coder: NSCoder) { fatalError("No storyboard") }

    func refresh() {
        let selection = Language.choice
        let menu = LanguagePicker.makeMenu(locale: Language.current, selection: selection)
        window?.title = tr("preferences")
        label.stringValue = menu.title
        picker.setAccessibilityLabel(menu.title)
        picker.menu = menu
        picker.selectItem(at: menu.indexOfItem(withRepresentedObject: selection))
        // Size for the longest name so that changing the selection never clips its title.
        let font = picker.font ?? NSFont.systemFont(ofSize: NSFont.systemFontSize)
        let width = menu.items.map { ($0.title as NSString).size(withAttributes: [.font: font]).width }.max() ?? 0
        window?.setContentSize(NSSize(width: max(440, ceil(width + label.fittingSize.width + 166)), height: 96))
    }

    @objc private func pick(_ sender: NSPopUpButton) {
        if let code = sender.selectedItem?.representedObject as? String { applicationDelegate?.changeLanguage(code) }
    }
}
