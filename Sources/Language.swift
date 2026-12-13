import Foundation

enum Language {
    struct Option: Decodable {
        let code: String
        let label: String
        let native: String
        var title: String { native.isEmpty ? label : label + "  —  " + native }
    }
    static let menus:[String:[Option]] = {
        guard let url=Bundle.main.url(forResource:"LanguageMenus",withExtension:"json"),
              let data=try? Data(contentsOf:url),
              let entries=try? JSONDecoder().decode([String:[Option]].self,from:data)
        else {return ["en":[Option(code:"en", label:"English", native:"")]]}
        return entries
    }()
    static let codes=menus.keys.sorted()
    static func options(in locale:String) -> [Option] {
        let automatic=Option(code:"auto", label:strings[locale]?["auto"] ?? "Automatic", native:"")
        return [automatic] + (menus[locale] ?? menus["en"] ?? [])
    }
    static let strings: [String:[String:String]] = {
        guard let url=Bundle.main.url(forResource:"Locales",withExtension:"json"),
              let data=try? Data(contentsOf:url),
              let table=try? JSONDecoder().decode([String:[String:String]].self,from:data)
        else {return [:]}
        return table
    }()
    static func resolve(_ selection:String, preferred:[String]=Locale.preferredLanguages) -> String {
        if codes.contains(selection){return selection}
        for preference in preferred {
            let code=preference.prefix(while:{$0 != "-" && $0 != "_"}).lowercased()
            // Some macOS preferences include scripts, regions or deprecated ISO codes.
            switch code {
            case "pt": return "pt-BR"
            case "ro","mo": return "ro-MD"
            case "zh": return "zh-Hans"
            case "uz": return "uz-Latn"
            case "in": return "id"
            default: if codes.contains(code){return code}
            }
        }
        return "en"
    }
    static var choice:String {
        let c=UserDefaults.standard.string(forKey:"displayLanguage") ?? "auto"
        return codes.contains(c) ? c : "auto"
    }
    static var current:String {resolve(choice)}
    static let guides:[String:Data] = {
        guard let root=Bundle.main.resourceURL else {return [:]}
        var map=[String:Data]()
        for id in codes { map[id]=try? Data(contentsOf:root.appendingPathComponent(id+".lproj/Guide.md")) }
        return map
    }()
    static func migrateSettings(){
        let settings=UserDefaults.standard
        if settings.bool(forKey:"importedLitoPreferences"){return}
        let old=settings.persistentDomain(forName:"com.saptsov.Lito") ?? [:]
        for (k,v) in old where (k=="style" || k.hasPrefix("format.")) && settings.object(forKey:k)==nil {
            settings.set(v,forKey:k)
        }
        settings.set(true,forKey:"importedLitoPreferences")
    }
}

func tr(_ key:String)->String {
    Language.strings[Language.current]?[key] ?? Language.strings["en"]?[key] ?? key
}
