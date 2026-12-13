import AppKit
import Foundation
import WebKit

@MainActor
func runNativeTests() throws {
    precondition(Language.resolve("auto",preferred:["es-ES"])=="es")
    precondition(Language.resolve("auto",preferred:["ca","pt_PT"])=="pt-BR")
    precondition(Language.resolve("auto",preferred:["zz"])=="en")
    precondition(Language.resolve("de",preferred:["fr"])=="de")
    precondition(Language.codes.count==22)
    let variants=["zh-Hans-CN":"zh-Hans","zh_CN":"zh-Hans","ro_MD":"ro-MD","mo":"ro-MD",
                  "ja-JP":"ja","ko-KR":"ko","uz-Latn-UZ":"uz-Latn","hi-IN":"hi","id-ID":"id",
                  "uk-UA":"uk","ky-KG":"ky","kk-KZ":"kk","ka-GE":"ka","hy-AM":"hy",
                  "be-BY":"be","ms-MY":"ms","tr-TR":"tr"]
    for (pref,id) in variants {
        precondition(Language.resolve("auto",preferred:["xx",pref,"en"])==id)
    }
    precondition(Language.resolve("auto",preferred:["ar","fa","he","uk"])=="uk")
    precondition(Language.resolve("auto",preferred:["ar","fa","he"])=="en")
    precondition(Set(Language.strings.keys)==Set(Language.codes))
    for code in Language.codes {
        precondition(Language.resolve(code,preferred:["fr"])==code)
        let catalog=Language.strings[code]!
        precondition(catalog.count>=150 && catalog.count==Language.strings["en"]?.count)
        let guide=String(data:Language.guides[code]!,encoding:.utf8)!
        precondition(guide.contains("# MDLito") && guide.contains(catalog["language"]!) && guide.contains("⌘S"))
    }
    precondition(MDLitoDocument.readerPage?.contains("window.LitoUI=")==true)
    print("PASS: system language matching, all 22 catalogs, help pages and offline reader")
    let expectedRU=["en","hy","be","ka","id","es","it","kk","ky","zh-Hans","ko","ms","de","pt-BR","ro-MD","ru","tr","uz-Latn","uk","fr","hi","ja"]
    precondition(Language.options(in:"ru").map{$0.code} == ["auto"] + expectedRU)
    for code in Language.codes {
        let options=Language.options(in:code)
        precondition(options.first?.code=="auto" && options.count==23)
        let rest=options.dropFirst()
        precondition(Set(rest.map{$0.code})==Set(Language.codes))
        let locale=Locale(identifier:code)
        for (a,b) in zip(rest,rest.dropFirst()){
            precondition(a.label.compare(b.label,options:.caseInsensitive,locale:locale) != .orderedDescending)
        }
    }
    print("PASS: locale-aware sorting and automatic item first in 22 languages")
    let utf8=Data([0xef,0xbb,0xbf])+Data("# Кофе \u{2615}\r\n\r\n**Мотошкола**\r\n".utf8)
    var file=try MarkdownFile(utf8)
    precondition(file.text=="# Кофе ☕\n\n**Мотошкола**\n")
    precondition(file.data==utf8)
    file.text+="Новая строка\n"
    precondition(file.data==utf8+Data("Новая строка\r\n".utf8))
    precondition((try? MarkdownFile(Data([0xff,0xff])))==nil)
    precondition((try? MarkdownFile(Data([0x00,0x01])))==nil)
    let tags=TelegramPasteboard.serialize([["offset":3,"length":4,"tag":"**"]],length:7)
    precondition(tags.map{String(format:"%02x",$0)}.joined()=="00000001000000030000000400000004002a002a")
    let fm=FileManager.default
    let scratch=fm.temporaryDirectory.appendingPathComponent("lito-tests-"+UUID().uuidString,isDirectory:true)
    try fm.createDirectory(at:scratch,withIntermediateDirectories:true)
    defer {try? fm.removeItem(at:scratch)}
    let sample=scratch.appendingPathComponent("Новый документ.md")
    try utf8.write(to:sample)
    precondition(FileSupport.local("Новый документ.md",near:sample,extensions:["md"]) != nil)
    precondition(FileSupport.local("../Новый документ.md",near:sample,extensions:["md"]) == nil)
    precondition(FileSupport.local("https://example.com/image.jpg",near:sample,extensions:["jpg"]) == nil)
    print("PASS: file encoding, line endings, Unicode offsets, local paths")
    let ctrl=NSDocumentController.shared
    print("Controller",type(of:ctrl),"default type",ctrl.defaultType as Any)
    let detected=try ctrl.typeForContents(of:sample)
    precondition(detected==FileSupport.type)
    let doc=try ctrl.makeDocument(withContentsOf:sample,ofType:detected) as! MDLitoDocument
    let initial=try doc.data(ofType:detected)
    precondition(initial==utf8 && !doc.isDocumentEdited)
    doc.handle("changed",["text":file.text])
    precondition(doc.isDocumentEdited)
    let saved=scratch.appendingPathComponent("Пост.tg.md")
    try doc.writeSafely(to:saved,ofType:detected,for:.saveAsOperation)
    let reread=try ctrl.makeDocument(withContentsOf:saved,ofType:detected) as! MDLitoDocument
    let reloaded=try reread.data(ofType:detected)
    precondition(reloaded==file.data)
    let old=try Data(contentsOf:sample);precondition(old==utf8)
    let fresh=try ctrl.makeUntitledDocument(ofType:FileSupport.type)
    precondition(fresh is MDLitoDocument)
    if ProcessInfo.processInfo.environment["MDLITO_WK_TEST"]=="1" {
        _=NSApplication.shared
        let live=try ctrl.makeDocument(withContentsOf:sample,ofType:detected) as! MDLitoDocument
        live.makeWindowControllers()
        defer { live.close() }
        let wk=live.windowControllers.first!.window!.contentView as! WKWebView
        let stop=Date().addingTimeInterval(12)
        var waiting=false, text=""
        while Date()<stop && !text.contains("Мотошкола") {
            if !waiting {
                waiting=true
                wk.evaluateJavaScript("document.querySelector('article')?.innerText"){value,error in
                    text=value as? String ?? ""
                    waiting=false
                }
            }
            RunLoop.main.run(until:Date().addingTimeInterval(0.06))
        }
        guard text.contains("Мотошкола") else {
            print("WK view could not render in time",wk.url as Any, wk.isLoading)
            exit(2)
        }
        print("PASS: native WKWebView rendered Markdown from disk using the application’s actual navigation delegate")
    }
    print("PASS: native open, edited flag, safe save as, reopen, original preserved, new document")
}

