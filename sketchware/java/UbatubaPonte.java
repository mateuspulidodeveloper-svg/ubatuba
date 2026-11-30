package com.ubatuba.historia;

/* Ponte entre a interface (JavaScript, window.UbatubaApp) e o Android.
   A interface fica em assets/ubatuba.html. */
public class UbatubaPonte {
static String HTML = null;
public final android.app.Activity act;
public final android.webkit.WebView web;
public final android.os.Handler ui = new android.os.Handler(android.os.Looper.getMainLooper());

public UbatubaPonte(android.app.Activity a, android.webkit.WebView w) {
act = a; web = w;
}

/* ---------- configuração do WebView ---------- */
public static void configurar(android.webkit.WebView w) {
android.webkit.WebSettings s = w.getSettings();
s.setJavaScriptEnabled(true);
s.setDomStorageEnabled(true);
s.setDatabaseEnabled(true);
s.setAllowFileAccess(false);
s.setAllowContentAccess(false);
s.setLoadWithOverviewMode(true);
s.setUseWideViewPort(true);
s.setSupportZoom(false);
s.setBuiltInZoomControls(false);
s.setDisplayZoomControls(false);
s.setTextZoom(100);
s.setMediaPlaybackRequiresUserGesture(false);
w.setLayerType(android.view.View.LAYER_TYPE_HARDWARE, null);
w.setVerticalScrollBarEnabled(false);
w.setHorizontalScrollBarEnabled(false);
w.setOverScrollMode(android.view.View.OVER_SCROLL_NEVER);
}

/* lê assets/ubatuba.html uma única vez */
public static synchronized String html(android.content.Context c) {
if (HTML != null) return HTML;
try {
java.io.InputStream in = c.getAssets().open("ubatuba.html");
java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
byte[] buf = new byte[65536];
int n;
while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
in.close();
HTML = out.toString("UTF-8");
} catch (Throwable e) {
HTML = "<html><body style='font-family:sans-serif;padding:40px'>Erro: assets/ubatuba.html não encontrado. Adicione o arquivo pelo Asset Manager do Sketchware Pro.</body></html>";
}
return HTML;
}

public void carregar() {
web.loadDataWithBaseURL("https://ubatuba.local/", html(act), "text/html", "UTF-8", null);
}

/* imagens (fotos de cédulas e moedas) servidas a partir de assets/ em https://ubatuba.local/arquivo.jpg */
public android.webkit.WebResourceResponse interceptar(android.webkit.WebResourceRequest req) {
try {
android.net.Uri u = req.getUrl();
if (!"ubatuba.local".equals(u.getHost())) return null;
String nome = u.getLastPathSegment();
if (nome == null || !(nome.endsWith(".jpg") || nome.endsWith(".png") || nome.endsWith(".ogg"))) return null;
java.io.InputStream in = act.getAssets().open(nome);
java.util.Map<String, String> h = new java.util.HashMap<String, String>();
h.put("Cache-Control", "max-age=31536000");
return new android.webkit.WebResourceResponse(nome.endsWith(".png") ? "image/png" : nome.endsWith(".ogg") ? "audio/ogg" : "image/jpeg", null, 200, "OK", h, in);
} catch (Throwable e) { return null; }
}

/* executa JavaScript na página */
public void js(final String codigo) {
ui.post(new Runnable() { public void run() {
try { web.evaluateJavascript(codigo, null); } catch (Throwable e) { }
} });
}

/* ---------- tela cheia (modo imersivo) ----------
   Esconde barra de status e de navegação; elas reaparecem por um instante ao deslizar da borda.
   A área do recorte da câmera é informada à página em --ins-t (px CSS). */
public volatile boolean cheia = true;
public volatile int recorteTopo = 0, recorteBase = 0;

public void prepararTela() {
final android.view.Window w = act.getWindow();
if (android.os.Build.VERSION.SDK_INT >= 28) {
android.view.WindowManager.LayoutParams lp = w.getAttributes();
lp.layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
w.setAttributes(lp);
}
w.setStatusBarColor(0x00000000);
w.setNavigationBarColor(0x00000000);
final android.view.View decor = w.getDecorView();
decor.setOnApplyWindowInsetsListener(new android.view.View.OnApplyWindowInsetsListener() {
public android.view.WindowInsets onApplyWindowInsets(android.view.View v, android.view.WindowInsets ins) {
int topo = 0, base = 0;
if (android.os.Build.VERSION.SDK_INT >= 28 && ins.getDisplayCutout() != null) topo = ins.getDisplayCutout().getSafeInsetTop();
if (android.os.Build.VERSION.SDK_INT >= 28 && ins.getDisplayCutout() != null) base = ins.getDisplayCutout().getSafeInsetBottom();
if (!cheia) { topo = Math.max(topo, ins.getSystemWindowInsetTop()); base = Math.max(base, ins.getSystemWindowInsetBottom()); }
float d = act.getResources().getDisplayMetrics().density;
int css = Math.round(topo / d), cssB = Math.round(base / d);
if (css != recorteTopo || cssB != recorteBase) {
recorteTopo = css; recorteBase = cssB;
js(cssInsets());
}
return v.onApplyWindowInsets(ins);
}
});
aplicarTela();
}

@SuppressWarnings("deprecation")
public void aplicarTela() {
ui.post(new Runnable() { public void run() {
try {
android.view.Window w = act.getWindow();
android.view.View decor = w.getDecorView();
if (android.os.Build.VERSION.SDK_INT >= 30) {
w.setDecorFitsSystemWindows(false);
android.view.WindowInsetsController c = w.getInsetsController();
if (c != null) {
int barras = android.view.WindowInsets.Type.statusBars() | android.view.WindowInsets.Type.navigationBars();
if (cheia) {
c.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
c.hide(barras);
} else c.show(barras);
}
} else {
int f = android.view.View.SYSTEM_UI_FLAG_LAYOUT_STABLE | android.view.View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | android.view.View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
if (cheia) f |= android.view.View.SYSTEM_UI_FLAG_FULLSCREEN | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY;
decor.setSystemUiVisibility(f);
}
decor.requestApplyInsets();
} catch (Throwable e) { }
} });
}

public String cssInsets() {
return "document.documentElement.style.setProperty('--ins-t','" + recorteTopo + "px');document.documentElement.style.setProperty('--ins-b','" + recorteBase + "px')";
}

@android.webkit.JavascriptInterface
public void telaCheia(boolean on) { cheia = on; aplicarTela(); }

@android.webkit.JavascriptInterface
public int insetTopo() { return recorteTopo; }

/* ---------- chamadas feitas pela página ---------- */
@android.webkit.JavascriptInterface
public void compartilhar(final String texto) {
ui.post(new Runnable() { public void run() {
try {
android.content.Intent it = new android.content.Intent(android.content.Intent.ACTION_SEND);
it.setType("text/plain");
it.putExtra(android.content.Intent.EXTRA_TEXT, texto);
act.startActivity(android.content.Intent.createChooser(it, "Compartilhar"));
} catch (Throwable e) { aviso("Não foi possível compartilhar"); }
} });
}

@android.webkit.JavascriptInterface
public void vibrar(int ms) {
try {
android.os.Vibrator v = (android.os.Vibrator) act.getSystemService(android.content.Context.VIBRATOR_SERVICE);
if (v == null || !v.hasVibrator()) return;
if (android.os.Build.VERSION.SDK_INT >= 26) v.vibrate(android.os.VibrationEffect.createOneShot(Math.max(1, ms), android.os.VibrationEffect.DEFAULT_AMPLITUDE));
else v.vibrate(ms);
} catch (Throwable e) { }
}

@android.webkit.JavascriptInterface
public void aviso(final String msg) {
ui.post(new Runnable() { public void run() {
android.widget.Toast.makeText(act, msg, android.widget.Toast.LENGTH_SHORT).show();
} });
}

@android.webkit.JavascriptInterface
public void abrirUrl(String url) {
try {
act.startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(url)));
} catch (Throwable e) { aviso("Nenhum app para abrir o link"); }
}

@android.webkit.JavascriptInterface
public void sair() {
ui.post(new Runnable() { public void run() { act.finish(); } });
}

/* ---------- resposta por voz (SpeechRecognizer do Android, em português) ----------
   A página chama ouvir(); o resultado volta em window.vozResultado([alternativas])
   e o estado em window.vozEstado('ouvindo'|'permissao'|'indisponivel'|'erro'|'fim'). */
android.speech.SpeechRecognizer rec = null;

@android.webkit.JavascriptInterface
public boolean vozOk() {
try { return android.speech.SpeechRecognizer.isRecognitionAvailable(act); } catch (Throwable e) { return false; }
}

@android.webkit.JavascriptInterface
public void ouvir() {
ui.post(new Runnable() { public void run() {
try {
if (android.os.Build.VERSION.SDK_INT >= 23 && act.checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
act.requestPermissions(new String[] { android.Manifest.permission.RECORD_AUDIO }, 4711);
js("window.vozEstado&&vozEstado('permissao')");
return;
}
if (!android.speech.SpeechRecognizer.isRecognitionAvailable(act)) { js("window.vozEstado&&vozEstado('indisponivel')"); return; }
if (rec != null) { try { rec.destroy(); } catch (Throwable e) { } }
rec = android.speech.SpeechRecognizer.createSpeechRecognizer(act);
rec.setRecognitionListener(new android.speech.RecognitionListener() {
public void onReadyForSpeech(android.os.Bundle b) { js("window.vozEstado&&vozEstado('ouvindo')"); }
public void onBeginningOfSpeech() { }
public void onRmsChanged(float v) { }
public void onBufferReceived(byte[] b) { }
public void onEndOfSpeech() { }
public void onPartialResults(android.os.Bundle b) { }
public void onEvent(int t, android.os.Bundle b) { }
public void onError(int e) { js("window.vozEstado&&vozEstado('erro')"); }
public void onResults(android.os.Bundle b) {
java.util.ArrayList<String> l = b.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
if (l == null || l.isEmpty()) { js("window.vozEstado&&vozEstado('erro')"); return; }
js("window.vozResultado&&vozResultado(" + new org.json.JSONArray(l).toString() + ")");
}
});
android.content.Intent it = new android.content.Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
it.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
it.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, "pt-BR");
it.putExtra(android.speech.RecognizerIntent.EXTRA_MAX_RESULTS, 5);
rec.startListening(it);
js("window.vozEstado&&vozEstado('ouvindo')");
} catch (Throwable e) { js("window.vozEstado&&vozEstado('indisponivel')"); }
} });
}

@android.webkit.JavascriptInterface
public void pararOuvir() {
ui.post(new Runnable() { public void run() {
try { if (rec != null) { rec.stopListening(); rec.destroy(); rec = null; } } catch (Throwable e) { }
} });
}

/* ---------- leitura em voz alta (TextToSpeech do Android, em português) ---------- */
android.speech.tts.TextToSpeech tts = null;
boolean ttsPronto = false;
float ttsVel = 1f;
java.util.ArrayList<String> ttsFila = new java.util.ArrayList<String>();

private void ttsFalarFila() {
if (!ttsPronto || tts == null) return;
tts.setSpeechRate(ttsVel);
boolean primeiro = true;
for (String parte : ttsFila) {
if (android.os.Build.VERSION.SDK_INT >= 21) tts.speak(parte, primeiro ? android.speech.tts.TextToSpeech.QUEUE_FLUSH : android.speech.tts.TextToSpeech.QUEUE_ADD, null, "ub" + parte.hashCode());
else tts.speak(parte, primeiro ? android.speech.tts.TextToSpeech.QUEUE_FLUSH : android.speech.tts.TextToSpeech.QUEUE_ADD, null);
primeiro = false;
}
ttsFila.clear();
}

@android.webkit.JavascriptInterface
public void falar(final String texto) {
ui.post(new Runnable() { public void run() {
try {
ttsFila.clear();
String t = texto == null ? "" : texto;
while (t.length() > 0) {
int n = Math.min(t.length(), 3000);
if (n < t.length()) { int c = t.lastIndexOf(". ", n); if (c > 500) n = c + 1; }
ttsFila.add(t.substring(0, n)); t = t.substring(n).trim();
}
if (tts == null) {
tts = new android.speech.tts.TextToSpeech(act, new android.speech.tts.TextToSpeech.OnInitListener() {
public void onInit(int st) {
if (st == android.speech.tts.TextToSpeech.SUCCESS) {
tts.setLanguage(new java.util.Locale("pt", "BR"));
ttsPronto = true; ttsFalarFila();
} else aviso("Leitura em voz alta indisponível");
}
});
} else ttsFalarFila();
} catch (Throwable e) { aviso("Leitura em voz alta indisponível"); }
} });
}

@android.webkit.JavascriptInterface
public void calar() {
ui.post(new Runnable() { public void run() { try { ttsFila.clear(); if (tts != null) tts.stop(); } catch (Throwable e) { } } });
}

@android.webkit.JavascriptInterface
public void vozVelocidade(float v) { ttsVel = Math.max(.5f, Math.min(2f, v)); }
}
