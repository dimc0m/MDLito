#import <WebKit/WebKit.h>
#import <AppKit/AppKit.h>
int main(int argc, char **argv){
 @autoreleasepool {
  [NSApplication sharedApplication];
  WebView *w=[[WebView alloc] initWithFrame:NSMakeRect(0,0,argc>2 ? atoi(argv[2]) : 995,argc>3 ? atoi(argv[3]) : 740) frameName:@"MDLitoTests" groupName:@"lito"];
  NSURL *url=[NSURL fileURLWithPath:[[[NSFileManager defaultManager]currentDirectoryPath] stringByAppendingPathComponent:@"build/MDLito.app/Contents/Resources/index.html"]];
  NSString *markup=[NSString stringWithContentsOfURL:url encoding:NSUTF8StringEncoding error:nil];
  NSString *jsonHTML=[[NSString alloc]initWithData:[NSJSONSerialization dataWithJSONObject:@[markup] options:0 error:nil] encoding:NSUTF8StringEncoding];
  [w stringByEvaluatingJavaScriptFromString:[NSString stringWithFormat:@"document.open();document.write(%@[0]);document.close()",jsonHTML]];
  NSString *js=@"JSON.stringify([document.title,typeof LitoUI,typeof Lito,typeof marked,document.body.innerText.slice(0,100)])";
  NSLog(@"%@", [w stringByEvaluatingJavaScriptFromString:js]);
  NSString *sample=[NSString stringWithContentsOfFile:@"Tests/sample.md" encoding:NSUTF8StringEncoding error:nil];
  NSString *json=[[NSString alloc]initWithData:[NSJSONSerialization dataWithJSONObject:@{@"text":sample,@"kind":@"md"} options:0 error:nil] encoding:NSUTF8StringEncoding];
  NSLog(@"%@",[w stringByEvaluatingJavaScriptFromString:[NSString stringWithFormat:@"(()=>{try{LitoUI.init(%@);return JSON.stringify([LitoUI.state.stats,document.querySelector('article').offsetWidth,document.querySelector('header').scrollWidth, document.querySelectorAll('h2').length])}catch(e){return String(e)+'  '+e.stack}})()",json]]);
  if(argc>1){
    NSString *tests=[NSString stringWithContentsOfFile:[NSString stringWithUTF8String:argv[1]] encoding:NSUTF8StringEncoding error:nil];
    NSString *result=[w stringByEvaluatingJavaScriptFromString:tests];NSLog(@"%@",result);if(![result hasPrefix:@"PASS:"]) return 1;
  }
  NSRect rect=w.bounds;
  NSBitmapImageRep *bitmap=[[NSBitmapImageRep alloc] initWithBitmapDataPlanes:NULL pixelsWide:rect.size.width pixelsHigh:rect.size.height bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSDeviceRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
  NSGraphicsContext *ctx=[NSGraphicsContext graphicsContextWithBitmapImageRep:bitmap];
  [NSGraphicsContext saveGraphicsState];
  [NSGraphicsContext setCurrentContext:ctx];
  [[NSColor whiteColor] setFill];NSRectFill(rect);
  [w displayRectIgnoringOpacity:rect inContext:ctx];
  [NSGraphicsContext restoreGraphicsState];
  [[bitmap representationUsingType:NSBitmapImageFileTypePNG properties:@{}] writeToFile:@"build/render.png" atomically:YES];
  return 0;
 }
}
