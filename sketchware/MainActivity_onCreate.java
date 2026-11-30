/* Ubatuba: História — código Android (Sketchware Pro: bloco "add source directly" em MainActivity › onCreate › initializeLogic).
   Requer na tela main um WebView com id "webview1" e View Binding ativo.
   Usa o arquivo Java UbatubaPonte (Java Manager) e a interface em assets/ubatuba.html (Asset Manager).
   Ponte JavaScript: window.UbatubaApp  |  Botão Voltar: window.App.voltar() */
final android.webkit.WebView ubWeb = binding.webview1;
final android.view.Window ubWin = getWindow();
final boolean ubEscuro = (getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK) == android.content.res.Configuration.UI_MODE_NIGHT_YES;

/* ---------- janela: tela cheia ---------- */
ubWin.addFlags(android.view.WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
ubWin.addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
ubWeb.setBackgroundColor(ubEscuro ? 0xFF0E1116 : 0xFFF4F2ED);

/* ---------- WebView ---------- */
UbatubaPonte.configurar(ubWeb);
final UbatubaPonte ubPonte = new UbatubaPonte(this, ubWeb);
ubPonte.prepararTela();
/* volta ao modo imersivo sempre que o app retorna ao primeiro plano */
getLifecycle().addObserver(new androidx.lifecycle.LifecycleEventObserver() {
@Override
public void onStateChanged(androidx.lifecycle.LifecycleOwner dono, androidx.lifecycle.Lifecycle.Event ev) {
if (ev == androidx.lifecycle.Lifecycle.Event.ON_RESUME) ubPonte.aplicarTela();
}
});
ubWeb.setWebChromeClient(new android.webkit.WebChromeClient());
ubWeb.setWebViewClient(new android.webkit.WebViewClient() {
@Override
public android.webkit.WebResourceResponse shouldInterceptRequest(android.webkit.WebView view, android.webkit.WebResourceRequest req) {
android.webkit.WebResourceResponse r = ubPonte.interceptar(req);
return r != null ? r : super.shouldInterceptRequest(view, req);
}
@Override
public void onPageFinished(android.webkit.WebView view, String url) {
ubPonte.js(ubPonte.cssInsets());
}
@Override
public boolean shouldOverrideUrlLoading(android.webkit.WebView view, android.webkit.WebResourceRequest req) {
android.net.Uri u = req.getUrl();
if ("ubatuba.local".equals(u.getHost())) return false;
ubPonte.abrirUrl(u.toString());
return true;
}
});

/* ---------- botão/gesto Voltar: fecha detalhes e volta páginas; na tela inicial, sai ---------- */
getOnBackPressedDispatcher().addCallback(this, new androidx.activity.OnBackPressedCallback(true) {
@Override
public void handleOnBackPressed() {
ubPonte.js("(window.App ? App.voltar() : UbatubaApp.sair())");
}
});

ubWeb.addJavascriptInterface(ubPonte, "UbatubaApp");
ubPonte.carregar();
