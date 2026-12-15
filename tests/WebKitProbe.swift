import AppKit
import WebKit
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let config=WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
let view=WKWebView(frame:CGRect(x:0,y:0,width:390,height:844),configuration:config)
let url=URL(fileURLWithPath:CommandLine.arguments[1])
class Probe: NSObject,WKNavigationDelegate {
 func webView(_ webView:WKWebView,didFinish navigation:WKNavigation!){
  Task { @MainActor in
   do {
    let script = """
    function ok(value,tag){if(!value)throw Error(tag)}
    const wait=async()=>await new Promise(r=>setTimeout(r,180));
    await wait();
    const summary={browser:navigator.userAgent,readyState:document.readyState,width:innerWidth,height:innerHeight};
    const get=s=>document.querySelector(s);
    const click=s=>{const item=get(s);ok(item,s);item.click()};
    ok(!get('#opening')&&get('.central.selected'),'tree');
    summary.nodeSize=get('.selected .face').getBoundingClientRect().width;
    summary.loaded=document.querySelectorAll('.tree-node img').length;
    ok([...document.querySelectorAll('.tree-node img')].every(i=>i.complete&&i.naturalWidth),'initial images');
    click('.selected .node-main');await wait();ok(get('#profile').open,'quick');
    click('.node-main[data-v="Q33550"]');await wait();
    click('[data-act="reading"]');await wait();
    summary.peers=get('#peers').textContent.includes('路易十五');
    summary.plate=get('.biography-plate img').naturalWidth;
    ok(summary.plate>200&&summary.peers,'portrait');
    click('.plate-map');await wait();
    ok(get('#sheetRail').children.length===36,'maps');
    const year=get('#yearEntry');year.value=1715;year.dispatchEvent(new Event('change'));await wait();
    summary.reference=get('#baseYear').textContent;
    click('[data-act="alternateSheet"]');await wait();ok(get('#baseYear').textContent.includes('1715'),'switch');
    click('#cmpToggle');click('[data-v="cmp/1815"]');await wait();
    ok(get('#compareUnit'),'comparable units');
    click('[data-act="tracks"]');await wait();
    summary.rows=document.querySelectorAll('.track-group').length;
    ok(summary.rows===4,'timeline');
    return JSON.stringify(summary)
    """
    let value=try await view.callAsyncJavaScript(script, arguments:[:],in:nil,contentWorld:.page)
    print(value ?? "undefined")
    exit(0)
   }catch{print(error as NSError);exit(1)}
  }
 }
}
let probe=Probe()
view.navigationDelegate=probe
view.loadFileURL(url,allowingReadAccessTo:url.deletingLastPathComponent())
Timer.scheduledTimer(withTimeInterval:35,repeats:false){_ in print("timeout");exit(1)}
app.run()

