// Produce one ordering per interface language for AppKit and the embedded reader.
// Only the build uses Foundation's locale data. The app needs no network or language packs.
import Foundation

struct Option: Codable {
    let code: String
    let label: String
    let native: String
}
let names = try JSONDecoder().decode([[String]].self, from: FileHandle.standardInput.readDataToEndOfFile())
var menus = [String:[Option]]()
for item in names {
    let ui = item[0]
    let locale = Locale(identifier: ui)
    menus[ui] = names.map { pair -> Option in
        let code = pair[0], native = pair[1]
        let language = String(code.prefix(while: { $0 != "-" }))
        let raw = locale.localizedString(forLanguageCode: language) ?? native
        // Georgian doesn't use initial capitals. Avoid repeating a name on the same row.
        let label = ui == "ka" ? raw : raw.prefix(1).uppercased(with: locale) + raw.dropFirst()
        if code == ui || label.compare(native, options: .caseInsensitive, locale: locale) == .orderedSame {
            return Option(code: code, label: native, native: "")
        }
        return Option(code: code, label: label, native: native)
    }.sorted {
        let cmp = $0.label.compare($1.label, options: .caseInsensitive, locale: locale)
        return cmp == .orderedSame ? $0.code < $1.code : cmp == .orderedAscending
    }
}
let encoder = JSONEncoder()
encoder.outputFormatting = [.sortedKeys, .withoutEscapingSlashes]
FileHandle.standardOutput.write(try encoder.encode(menus))
