import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers
let urls=URL(fileURLWithPath:"build/MDLito.iconset")
try FileManager.default.createDirectory(at:urls,withIntermediateDirectories:true)
let rgb=CGColorSpace(name:CGColorSpace.sRGB)!
func color(_ n:UInt32,_ a:CGFloat=1)->CGColor{
    CGColor(colorSpace:rgb,components:[CGFloat(n>>16)/255,CGFloat((n>>8)&255)/255,CGFloat(n&255)/255,a])!
}
for i in [16,32,128,256,512] {
  for r in [1,2]{
    let n=i*r
    let ctx=CGContext(data:nil,width:n,height:n,bitsPerComponent:8,bytesPerRow:4*n,space:rgb,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.scaleBy(x:CGFloat(n)/1024,y:CGFloat(n)/1024)
    func rounded(_ x:CGFloat,_ y:CGFloat,_ w:CGFloat,_ h:CGFloat,_ radius:CGFloat)->CGPath{
        CGPath(roundedRect:CGRect(x:x,y:y,width:w,height:h),cornerWidth:radius,cornerHeight:radius,transform:nil)
    }
    func fill(_ shape:CGPath,_ paint:CGColor){
        ctx.addPath(shape);ctx.setFillColor(paint);ctx.fillPath()
    }
    ctx.translateBy(x:0,y:1024)
    ctx.scaleBy(x:1,y:-1)
    let tile=rounded(96,96,832,832,158)
    fill(tile,color(0xfaf9f6))
    ctx.setLineWidth(n<128 ? 7 : 2)
    ctx.setStrokeColor(color(0x171719,0.12))
    ctx.addPath(tile);ctx.strokePath()
    func polygon(_ points:[(CGFloat,CGFloat)],_ paint:UInt32,_ unit:CGFloat=1){
        let shape=CGMutablePath()
        shape.addLines(between:points.map {CGPoint(x:$0.0*unit,y:$0.1*unit)})
        shape.closeSubpath()
        fill(shape,color(paint))
    }
    if n==16 {
        polygon([(3,11),(3,5),(5,5),(6,7),(7,5),(9,5),(9,11),(7.5,11),(7.5,8.5),(6.25,10),(5.75,10),(4.5,8.5),(4.5,11)],0x151518,64)
        polygon([(10.75,5),(12.25,5),(12.25,8),(14,8),(14,9),(13,9),(13,10),(12,10),(12,11),(11,11),(11,10),(10,10),(10,9),(9.5,9),(9.5,8),(10.75,8)],0xff5b0a,64)
    } else {
        polygon([(177,684),(177,340),(292,340),(363,454),(437,340),(537,340),(537,684),(435,684),(435,536),(374,630),(349,630),(281,536),(281,684)],0x151518)
        polygon([(659,340),(759,340),(759,520),(847,520),(847,576),(810,576),(810,612),(774,612),(774,648),(738,648),(738,684),(680,684),(680,648),(644,648),(644,612),(608,612),(608,576),(571,576),(571,520),(659,520)],0xff5b0a)
    }
    let file=urls.appendingPathComponent("icon_\(i)x\(i)"+(r==2 ? "@2x":"")+".png")
    let target=CGImageDestinationCreateWithURL(file as CFURL, UTType.png.identifier as CFString, 1,nil)!
    CGImageDestinationAddImage(target,ctx.makeImage()!,nil);precondition(CGImageDestinationFinalize(target))
  }
}
func chunk(_ code:String,_ data:Data)->Data{
    var n=UInt32(data.count+8).bigEndian
    return Data(code.utf8)+withUnsafeBytes(of:&n){ Data($0) }+data
}
var records=Data()
for (i,lo,hi) in [(16,"icp4","ic11"),(32,"icp5","ic12"),(128,"ic07","ic13"),(256,"ic08","ic14"),(512,"ic09","ic10")]{
    for (code,tail) in [(lo,""),(hi,"@2x")]{
        records.append(chunk(code,try Data(contentsOf:urls.appendingPathComponent("icon_\(i)x\(i)"+tail+".png"))))
    }
}
try chunk("icns",records).write(to:URL(fileURLWithPath:"Resources/MDLito.icns"))
