package in.academichub.pilot;
import android.app.Activity;import android.os.Build;import android.graphics.Insets;import android.view.WindowInsets;import android.view.WindowManager;import android.view.View;import android.widget.FrameLayout;import android.widget.Toast;import android.util.Base64;import java.io.OutputStream;import android.os.Bundle;import android.webkit.*;import android.net.Uri;import android.content.Intent;import android.content.res.Configuration;
public class MainActivity extends Activity {
 FrameLayout rootView;
 // System theme: follows the device light/dark setting (no in-app selector).
 boolean night(){return (getResources().getConfiguration().uiMode&Configuration.UI_MODE_NIGHT_MASK)==Configuration.UI_MODE_NIGHT_YES;}
 void applySystemBars(){boolean n=night();int bg=n?0xFF000000:0xFFFFFFFF;if(web!=null)web.setBackgroundColor(bg);if(rootView!=null)rootView.setBackgroundColor(bg);getWindow().getDecorView().setBackgroundColor(bg);getWindow().setStatusBarColor(bg);getWindow().setNavigationBarColor(bg);
  View d=getWindow().getDecorView();int f=d.getSystemUiVisibility()&~(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);if(!n)f|=View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;d.setSystemUiVisibility(f);
  if(Build.VERSION.SDK_INT>=30&&getWindow().getInsetsController()!=null){int m=android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS|android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;getWindow().getInsetsController().setSystemBarsAppearance(n?0:m,m);}}
 @Override public void onConfigurationChanged(Configuration c){super.onConfigurationChanged(c);applySystemBars();if(web!=null)web.evaluateJavascript("window.__academicSystemTheme&&window.__academicSystemTheme('"+(night()?"dark":"light")+"')",null);}
 private static final String ORIENTATION_KEY = "layout.orientation";
 private String savedOrientation() {
  return getPreferences(MODE_PRIVATE).getString(ORIENTATION_KEY, "portrait");
 }
 private void applyOrientation(String value) {
  if(Build.VERSION.SDK_INT>=24 && isInMultiWindowMode()) return;
  int mode = "landscape".equals(value)
      ? android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
      : android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT;
  if(getRequestedOrientation()!=mode) setRequestedOrientation(mode);
 }
 @Override public void onMultiWindowModeChanged(boolean inMultiWindow, Configuration configuration) {
  super.onMultiWindowModeChanged(inMultiWindow, configuration);
  if(!inMultiWindow) applyOrientation(savedOrientation());
 }
 public final class SystemBridge {
  @JavascriptInterface public String theme(){return night()?"dark":"light";}
  @JavascriptInterface public String orientation(){return savedOrientation();}
  @JavascriptInterface public void setOrientation(String value) {
   if(!"portrait".equals(value) && !"landscape".equals(value)) return;
   runOnUiThread(()->{
    getPreferences(MODE_PRIVATE).edit().putString(ORIENTATION_KEY,value).apply();
    applyOrientation(value);
   });
  }
 }
 private AccessBridge access;
 WebView web; ValueCallback<Uri[]> pending; private byte[] exportBytes; private static final int EXPORT_REQUEST=8;
 @Override protected void onNewIntent(Intent intent){
  super.onNewIntent(intent);setIntent(intent);openAccessNotice();
 }
 private void openAccessNotice(){
  if(web==null||!getIntent().getBooleanExtra("academicAccess",false))return;
  String uid=getIntent().getStringExtra("requestUid"),decision=getIntent().getStringExtra("requestDecision");
  if(uid==null||!uid.matches("[A-Za-z0-9:_-]{0,128}"))uid="";
  if(!"approve".equals(decision)&&!"deny".equals(decision))decision="";
  String script="typeof window.__academicOpenAccess === 'function' && (window.__academicOpenAccess("
      +org.json.JSONObject.quote(uid)+","+org.json.JSONObject.quote(decision)+"),true)";
  web.evaluateJavascript(script,result->{if("true".equals(result))getIntent().removeExtra("academicAccess");});
 }
 @Override public void onCreate(Bundle b){super.onCreate(b);applyOrientation(savedOrientation());web=new StylusWebView(this);FrameLayout root=new FrameLayout(this);rootView=root;applySystemBars();root.addView(web,new FrameLayout.LayoutParams(-1,-1));setContentView(root);getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);if(Build.VERSION.SDK_INT>=30){getWindow().setDecorFitsSystemWindows(false);if(Build.VERSION.SDK_INT>=28)getWindow().getAttributes().layoutInDisplayCutoutMode=WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;root.setOnApplyWindowInsetsListener((v,insets)->{Insets bars=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());v.setPadding(bars.left,bars.top,bars.right,bars.bottom);return WindowInsets.CONSUMED;});root.requestApplyInsets();}web.getSettings().setJavaScriptEnabled(true);web.getSettings().setDomStorageEnabled(true);web.getSettings().setAllowFileAccess(false);web.getSettings().setAllowContentAccess(true);web.addJavascriptInterface(new LocalFiles(),"AcademicFiles");web.addJavascriptInterface(new SystemBridge(),"AcademicSystem");access=new AccessBridge(this,web);web.addJavascriptInterface(access,"AcademicAccess");web.addJavascriptInterface(new Haptics(),"AcademicHaptics");web.addJavascriptInterface(new NavBridge(),"AcademicNav");web.setOverScrollMode(View.OVER_SCROLL_IF_CONTENT_SCROLLS);web.setWebViewClient(new WebViewClient(){@Override public void onPageFinished(WebView v,String url){openAccessNotice();}@Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;} @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){Uri u=r.getUrl();if(!"https".equals(u.getScheme())||!"appassets.androidplatform.net".equals(u.getHost()))return new WebResourceResponse("text/plain","UTF-8",new java.io.ByteArrayInputStream(new byte[0]));String rawPath=u.getPath();if(rawPath==null||rawPath.length()<2)return new WebResourceResponse("text/plain","UTF-8",new java.io.ByteArrayInputStream(new byte[0]));String p=rawPath.substring(1);if(p.contains(".."))return new WebResourceResponse("text/plain","UTF-8",new java.io.ByteArrayInputStream(new byte[0]));try{return new WebResourceResponse((p.endsWith(".mjs")||p.endsWith(".js"))?"text/javascript":p.endsWith(".svg")?"image/svg+xml":p.endsWith(".webp")?"image/webp":p.endsWith(".png")?"image/png":p.endsWith(".jpg")||p.endsWith(".jpeg")?"image/jpeg":p.endsWith(".json")?"application/json":p.endsWith(".css")?"text/css":p.endsWith(".woff2")?"font/woff2":p.endsWith(".woff")?"font/woff":p.endsWith(".ttf")?"font/ttf":p.endsWith(".otf")?"font/otf":p.endsWith(".bcmap")?"application/octet-stream":"text/html","UTF-8",p.startsWith("entitled/") ? access.openContent(p.substring(9)) : getAssets().open(p));}catch(Exception e){return null;}}});web.setWebChromeClient(new WebChromeClient(){@Override public boolean onShowFileChooser(WebView w,ValueCallback<Uri[]> cb,FileChooserParams params){if(pending!=null)pending.onReceiveValue(null);pending=cb;try{startActivityForResult(params.createIntent(),7);return true;}catch(Exception e){pending=null;cb.onReceiveValue(null);return true;}}});web.loadUrl(access.startPage());}
 private final android.os.Handler accessHandler=new android.os.Handler(android.os.Looper.getMainLooper());
 private final Runnable syncAccess=new Runnable(){public void run(){if(access!=null)access.verifyCachedAccess();accessHandler.postDelayed(this,15*60*1000L);}};
 @Override protected void onResume(){super.onResume();accessHandler.post(syncAccess);}
 @Override protected void onPause(){accessHandler.removeCallbacks(syncAccess);super.onPause();}
 @Override public void onRequestPermissionsResult(int request,String[] permissions,int[] grants){
  super.onRequestPermissionsResult(request,permissions,grants);
  if(request==27&&grants.length>0&&grants[0]==android.content.pm.PackageManager.PERMISSION_GRANTED&&access!=null)access.registerNotifications();
 }
 @Override protected void onDestroy(){accessHandler.removeCallbacks(syncAccess);if(access!=null) access.destroy();super.onDestroy();}
 @Override protected void onActivityResult(int r,int c,Intent d){super.onActivityResult(r,c,d);if(r==EXPORT_REQUEST){byte[] data=exportBytes;exportBytes=null;if(c==RESULT_OK&&d!=null&&data!=null){try(OutputStream out=getContentResolver().openOutputStream(d.getData())){if(out==null)throw new java.io.IOException("No output stream");out.write(data);Toast.makeText(this,"File saved",Toast.LENGTH_SHORT).show();}catch(Exception ex){Toast.makeText(this,"File could not be saved",Toast.LENGTH_LONG).show();}}return;}if(r==7&&pending!=null){pending.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(c,d));pending=null;}}

 public final class LocalFiles {
  @JavascriptInterface public void save(String name,String mime,String encoded){
   if(encoded==null||encoded.length()>90000000){runOnUiThread(()->Toast.makeText(MainActivity.this,"File too large for this export",Toast.LENGTH_LONG).show());return;}
   runOnUiThread(()->{if(exportBytes!=null){Toast.makeText(MainActivity.this,"Another export is open",Toast.LENGTH_SHORT).show();return;}try{
    exportBytes=Base64.decode(encoded,Base64.DEFAULT);
    Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT);intent.addCategory(Intent.CATEGORY_OPENABLE);intent.setType(mime==null||mime.isEmpty()?"application/octet-stream":mime);intent.putExtra(Intent.EXTRA_TITLE,name);startActivityForResult(intent,EXPORT_REQUEST);
   }catch(Exception ex){exportBytes=null;Toast.makeText(MainActivity.this,"Export unavailable",Toast.LENGTH_LONG).show();}});
  }
 }
 // ---- Fluid Experience System: haptics (respects the system haptic setting via performHapticFeedback) ----
 public final class Haptics{@JavascriptInterface public void perform(String kind){runOnUiThread(()->{if(web==null)return;int c;
  if("confirm".equals(kind))c=Build.VERSION.SDK_INT>=30?android.view.HapticFeedbackConstants.CONFIRM:android.view.HapticFeedbackConstants.VIRTUAL_KEY;
  else if("toggle".equals(kind))c=android.view.HapticFeedbackConstants.KEYBOARD_TAP;
  else if("reject".equals(kind))c=Build.VERSION.SDK_INT>=30?android.view.HapticFeedbackConstants.REJECT:android.view.HapticFeedbackConstants.LONG_PRESS;
  else c=Build.VERSION.SDK_INT>=34?android.view.HapticFeedbackConstants.SEGMENT_FREQUENT_TICK:android.view.HapticFeedbackConstants.CLOCK_TICK;
  web.performHapticFeedback(c);});}}
 // ---- Predictive back: the web layer reports whether it can consume back. When it cannot (Academic Hub home,
 // nothing open) the callback is unregistered so Android plays its own back-to-home animation. ----
 Object backCallback; boolean backRegistered;
 public final class NavBridge{@JavascriptInterface public void setBackEnabled(boolean on){runOnUiThread(()->setBackHandling(on));}}
 void js(String s){if(web!=null)web.evaluateJavascript(s,null);}
 void setBackHandling(boolean on){if(Build.VERSION.SDK_INT<33||on==backRegistered)return;
  android.window.OnBackInvokedDispatcher d=getOnBackInvokedDispatcher();
  if(backCallback==null){
   if(Build.VERSION.SDK_INT>=34)backCallback=new android.window.OnBackAnimationCallback(){
    @Override public void onBackStarted(android.window.BackEvent e){js("window.__academicBackGesture&&__academicBackGesture('start',0,"+e.getSwipeEdge()+")");}
    @Override public void onBackProgressed(android.window.BackEvent e){js("window.__academicBackGesture&&__academicBackGesture('progress',"+e.getProgress()+","+e.getSwipeEdge()+")");}
    @Override public void onBackCancelled(){js("window.__academicBackGesture&&__academicBackGesture('cancel',0,0)");}
    @Override public void onBackInvoked(){handleBack();}};
   else backCallback=(android.window.OnBackInvokedCallback)this::handleBack;}
  if(on)d.registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,(android.window.OnBackInvokedCallback)backCallback);
  else d.unregisterOnBackInvokedCallback((android.window.OnBackInvokedCallback)backCallback);
  backRegistered=on;}
 void handleBack(){web.evaluateJavascript("(window.__academicBackGesture&&__academicBackGesture('commit',1,0)),typeof window.academicBack === 'function' && window.academicBack()",value->{if(!"true".equals(value)){setBackHandling(false);finish();}});}
 @Override public boolean dispatchKeyEvent(android.view.KeyEvent event){
  return (web instanceof StylusWebView && ((StylusWebView)web).handleStylusKey(event)) || super.dispatchKeyEvent(event);
 }
 @Override public void onBackPressed(){web.evaluateJavascript("typeof window.academicBack === 'function' && window.academicBack()",value->{if(!"true".equals(value))super.onBackPressed();});}
}
