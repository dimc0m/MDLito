import Foundation

struct MarkdownFile {
    var text = ""
    var newline = "\n"
    var bom = false
    init() {}
    init(_ data: Data) throws {
        bom = data.starts(with:[0xef,0xbb,0xbf])
        let content = data.dropFirst(bom ? 3 : 0)
        guard !content.contains(0), let raw = String(data:content,encoding:.utf8) else {
            throw NSError(domain:"MDLito",code:1,userInfo:[NSLocalizedDescriptionKey:tr("utf8")])
        }
        newline = raw.contains("\r\n") ? "\r\n" : raw.contains("\r") ? "\r" : "\n"
        text = raw.replacingOccurrences(of:"\r\n",with:"\n").replacingOccurrences(of:"\r",with:"\n")
    }
    var data: Data {
        let s = newline == "\n" ? text : text.replacingOccurrences(of:"\n",with:newline)
        return Data((bom ? "\u{FEFF}"+s : s).utf8)
    }
}

enum TelegramPasteboard {
    // Qt's QDataStream encodes qint32 and QString in big-endian byte order.
    static func serialize(_ runs: [[String:Any]], length: Int) -> Data {
        var result=Data(), count=0, end=0
        func put(_ n:Int) -> Data {
            var v=UInt32(n).bigEndian
            return withUnsafeBytes(of:&v) { Data($0) }
        }
        for r in runs {
            guard let start=r["offset"] as? Int, let n=r["length"] as? Int,
                let name=r["tag"] as? String, !name.isEmpty, start>=end, n>0,
                start<=length, n<=length-start, let bytes=name.data(using:.utf16BigEndian) else { continue }
            result.append(put(start)); result.append(put(n)); result.append(put(bytes.count)); result.append(bytes)
            end=start+n;count+=1
        }
        return put(count)+result
    }
}
enum FileSupport {
    static let ext = ["md","markdown","mdown","mkd","mkdn"]
    static let type = "net.daringfireball.markdown"
    static func local(_ relative:String, near source:URL?, extensions:[String]) -> URL? {
        guard let root=source?.deletingLastPathComponent().resolvingSymlinksInPath().standardizedFileURL,
              !relative.isEmpty,!relative.hasPrefix("/"),!relative.hasPrefix("~"),
              !relative.contains(":"),!relative.contains("\0") else {return nil}
        let resolved=root.appendingPathComponent(relative).standardizedFileURL.resolvingSymlinksInPath()
        guard resolved.path.hasPrefix(root.path.hasSuffix("/") ? root.path : root.path+"/"),
              extensions.contains(resolved.pathExtension.lowercased()),
              (try? resolved.resourceValues(forKeys:[.isRegularFileKey]).isRegularFile)==true else { return nil }
        return resolved
    }
}

