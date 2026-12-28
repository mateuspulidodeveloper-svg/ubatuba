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

/* ---------- compartilhar arquivos gerados no app (vídeo WebM, GIF ou PNG) ----------
   Android 10+: grava em Download/Ubatuba pelo MediaStore (sem permissão) e compartilha o content://.
   Android 9 ou menos: grava no cache externo do app e compartilha o arquivo. */
private android.net.Uri gravarArquivo(String base64, String mime, String nome) throws Exception {
byte[] dados = android.util.Base64.decode(base64, android.util.Base64.DEFAULT);
if (android.os.Build.VERSION.SDK_INT >= 29) {
android.content.ContentValues cv = new android.content.ContentValues();
cv.put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, nome);
cv.put(android.provider.MediaStore.MediaColumns.MIME_TYPE, mime);
cv.put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH, "Download/Ubatuba");
android.net.Uri u = act.getContentResolver().insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
java.io.OutputStream os = act.getContentResolver().openOutputStream(u);
os.write(dados); os.close();
return u;
}
java.io.File pasta = new java.io.File(act.getExternalCacheDir(), "compartilhar");
pasta.mkdirs();
java.io.File f = new java.io.File(pasta, nome);
java.io.FileOutputStream fo = new java.io.FileOutputStream(f);
fo.write(dados); fo.close();
try { android.os.StrictMode.setVmPolicy(new android.os.StrictMode.VmPolicy.Builder().build()); } catch (Throwable e) { }
return android.net.Uri.fromFile(f);
}

@android.webkit.JavascriptInterface
public void compartilharArquivo(final String base64, final String mime, final String nome, final String texto) {
ui.post(new Runnable() { public void run() {
try {
android.net.Uri u = gravarArquivo(base64, mime, nome);
android.content.Intent it = new android.content.Intent(android.content.Intent.ACTION_SEND);
it.setType(mime);
it.putExtra(android.content.Intent.EXTRA_STREAM, u);
if (texto != null && texto.length() > 0) it.putExtra(android.content.Intent.EXTRA_TEXT, texto);
it.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION);
act.startActivity(android.content.Intent.createChooser(it, "Compartilhar"));
} catch (Throwable e) { aviso("Não foi possível compartilhar o arquivo"); }
} });
}

/* vários arquivos de uma vez (pacote para aula): JSON [[base64, mime, nome], ...] */
@android.webkit.JavascriptInterface
public void compartilharVarios(final String json, final String texto) {
ui.post(new Runnable() { public void run() {
try {
org.json.JSONArray a = new org.json.JSONArray(json);
java.util.ArrayList<android.net.Uri> us = new java.util.ArrayList<android.net.Uri>();
String tipo = null;
for (int i = 0; i < a.length(); i++) {
org.json.JSONArray x = a.getJSONArray(i);
us.add(gravarArquivo(x.getString(0), x.getString(1), x.getString(2)));
tipo = tipo == null ? x.getString(1) : (tipo.equals(x.getString(1)) ? tipo : "*/*");
}
android.content.Intent it = new android.content.Intent(android.content.Intent.ACTION_SEND_MULTIPLE);
it.setType(tipo == null ? "image/png" : tipo);
it.putParcelableArrayListExtra(android.content.Intent.EXTRA_STREAM, us);
if (texto != null && texto.length() > 0) it.putExtra(android.content.Intent.EXTRA_TEXT, texto);
it.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION);
act.startActivity(android.content.Intent.createChooser(it, "Compartilhar"));
} catch (Throwable e) { aviso("Não foi possível compartilhar os arquivos"); }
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
