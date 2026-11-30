#!/usr/bin/env python3
"""Gera dist/ubatuba.html (interface em arquivo único) e dist/Ubatuba-Historia.swb
(backup do Sketchware Pro pronto para restaurar).

Uso:  python3 tools/build.py
Requer: pip install cryptography  (e Pillow só para regerar o ícone)
"""
import json, os, re, zipfile, datetime
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(RAIZ, "src", "web")
SW = os.path.join(RAIZ, "sketchware")
IMG = os.path.join(RAIZ, "src", "web", "img")
DIST = os.path.join(RAIZ, "dist")
PACOTE = "com.ubatuba.historia"
CHAVE = b"sketchwaresecure"  # chave/IV padrão do Sketchware para os arquivos do projeto


def ler(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def int32(c):
    """cor ARGB 0xAARRGGBB -> int com sinal (formato do Sketchware)"""
    return c - (1 << 32) if c >= 1 << 31 else c


def cifrar(dados: bytes) -> bytes:
    pad = 16 - len(dados) % 16
    dados += bytes([pad]) * pad
    c = Cipher(algorithms.AES(CHAVE), modes.CBC(CHAVE)).encryptor()
    return c.update(dados) + c.finalize()


# ---------------------------------------------------------------- HTML único
def montar_html():
    html = ler(os.path.join(WEB, "index.html"))

    def css(m):
        import base64
        txt = ler(os.path.join(WEB, m.group(1)))
        def fonte(f):
            dados = open(os.path.join(WEB, f.group(1)), "rb").read()
            return "url(data:font/woff2;base64," + base64.b64encode(dados).decode() + ")"
        txt = re.sub(r"url\((fonts/[^)]+\.woff2)\)", fonte, txt)
        return "<style>\n" + txt + "\n</style>"

    def js(m):
        codigo = ler(os.path.join(WEB, m.group(1)))
        assert "</script" not in codigo.lower()
        return "<script>\n" + codigo + "\n</script>"

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
    html = re.sub(r'<script src="([^"]+)"></script>', js, html)
    return html


# ---------------------------------------------------------------- arquivos do projeto
def projeto():
    hoje = datetime.date.today().strftime("%Y%m%d") + "000000"
    return {
        "custom_icon": True, "sc_ver_code": "1", "my_ws_name": "UbatubaHistoria",
        "color_accent": int32(0xFF009C3B), "my_app_name": "Ubatuba História",
        "sc_ver_name": "1.0", "sc_id": "603", "color_primary": int32(0xFF00602A),
        "color_control_highlight": int32(0xFF009C3B), "color_control_normal": int32(0xFF8F8F8F),
        "my_sc_reg_dt": hoje, "sketchware_ver": 150, "isIconAdaptive": False,
        "my_sc_pkg_name": PACOTE, "color_primary_dark": int32(0xFF00602A),
    }


def view_widget(**extra):
    w = {"adSize": "", "adUnitId": "", "alpha": 1, "checked": 0, "choiceMode": 0, "clickable": 1, "convert": "",
         "customView": "", "dividerHeight": 1, "enabled": 1, "firstDayOfWeek": 1, "id": "",
         "image": {"rotate": 0, "scaleType": "CENTER"}, "indeterminate": "false", "index": 0, "inject": "",
         "layout": {"backgroundColor": 16777215, "borderColor": -16740915, "gravity": 0, "height": -2,
                    "layoutGravity": 0, "marginBottom": 0, "marginLeft": 0, "marginRight": 0, "marginTop": 0,
                    "orientation": -1, "paddingBottom": 0, "paddingLeft": 0, "paddingRight": 0, "paddingTop": 0,
                    "weight": 0, "weightSum": 0, "width": -2},
         "max": 100, "parentAttributes": {}, "parentType": -1, "preIndex": 0, "preParentType": 0, "progress": 0,
         "progressStyle": "?android:progressBarStyle", "scaleX": 1, "scaleY": 1, "spinnerMode": 1,
         "text": {"hint": "", "hintColor": 16777215, "imeOption": 0, "inputType": 1, "line": 0, "singleLine": 0,
                  "text": "", "textColor": 16777215, "textFont": "default_font", "textSize": 12, "textType": 0},
         "translationX": 0, "translationY": 0, "type": 0}
    for k, v in extra.items():
        if isinstance(v, dict):
            w[k].update(v)
        else:
            w[k] = v
    return json.dumps(w, ensure_ascii=False, separators=(",", ":"))


def view():
    web = view_widget(convert="WebView", id="webview1", parent="root", parentType=0, preParentType=-1, type=7,
                      layout={"backgroundColor": int32(0xFFF4F6F3), "height": -1, "width": -1})
    fab = view_widget(id="_fab", type=16, layout={"layoutGravity": 85, "marginBottom": 16, "marginLeft": 16,
                                                     "marginRight": 16, "marginTop": 16})
    return "@main.xml\n" + web + "\n\n@main.xml_fab\n" + fab + "\n"


def logica():
    bloco = {"color": -16729254, "id": "10", "nextBlock": -1, "opCode": "addSourceDirectly",
             "parameters": [ler(os.path.join(SW, "MainActivity_onCreate.java"))],
             "spec": "add source directly %s.inputOnly", "subStack1": -1, "subStack2": -1, "type": " ", "typeName": ""}
    return "@MainActivity.java_onCreate_initializeLogic\n" + json.dumps(bloco, ensure_ascii=False, separators=(",", ":")) + "\n"


ARQUIVO = ('@activity\n{"fileName":"main","fileType":0,"keyboardSetting":0,"options":0,"orientation":0,"theme":-1}\n'
           '@customview\n')
BIBLIOTECA = "".join(
    "@%s\n%s\n" % (n, json.dumps({"adUnits": [], "appId": "", "configurations": {}, "data": "", "libType": t,
                                  "reserved1": "", "reserved2": "", "reserved3": "", "testDevices": [],
                                  "useYn": "Y" if n == "compat" else "N"}, separators=(",", ":")))
    for n, t in (("firebaseDB", 0), ("compat", 1), ("admob", 2), ("googleMap", 3)))
ATRIBUTOS = [
    {"name": "MainActivity", "value": 'android:configChanges="orientation|screenSize|keyboardHidden|smallestScreenSize|screenLayout|uiMode"'},
    {"name": "MainActivity", "value": 'android:hardwareAccelerated="true"'},
    {"name": "MainActivity", "value": 'android:windowSoftInputMode="adjustResize|stateHidden"'},
]


def main():
    os.makedirs(DIST, exist_ok=True)
    html = montar_html()
    with open(os.path.join(DIST, "ubatuba.html"), "w", encoding="utf-8") as f:
        f.write(html)
    # fotos ao lado do HTML, para testar no navegador
    import shutil
    if os.path.isdir(IMG):
        for f in os.listdir(IMG):
            shutil.copy(os.path.join(IMG, f), os.path.join(DIST, f))

    java = ler(os.path.join(SW, "java", "UbatubaPonte.java"))
    icone = open(os.path.join(SW, "icon.png"), "rb").read()
    E = lambda s: cifrar(s.encode("utf-8"))
    U = lambda s: s.encode("utf-8")
    itens = [
        ("project", E(json.dumps(projeto(), ensure_ascii=False, separators=(",", ":")))),
        ("data/file", E(ARQUIVO)),
        ("data/view", E(view())),
        ("data/library", E(BIBLIOTECA)),
        ("data/resource", E("@images\n@sounds\n@fonts\n")),
        ("data/logic", E(logica())),
        ("data/permission", U(json.dumps(["android.permission.INTERNET", "android.permission.VIBRATE", "android.permission.RECORD_AUDIO"]))),
        ("data/project_config", U('{"enable_viewbinding":"true","xml_command":"true"}')),
        ("data/proguard", U('{"debug":"false","enabled":"false"}')),
        ("data/proguard-rules.pro", U("-repackageclasses\n-ignorewarnings\n-dontwarn\n-dontnote\n")),
        ("data/stringfog", U('{"enabled":"false"}')),
        ("data/custom_blocks", U("[]")),
        ("data/Injection/androidmanifest/attributes.json", U(json.dumps(ATRIBUTOS, indent=2))),
        ("data/Injection/androidmanifest/activities_components.json", U("[]")),
        ("data/Injection/androidmanifest/app_components.txt", U("")),
        ("data/files/assets/ubatuba.html", U(html)),
        ("data/files/java/UbatubaPonte.java", U(java)),
    ] + [("data/files/assets/" + f, open(os.path.join(IMG, f), "rb").read()) for f in sorted(os.listdir(IMG)) if f.endswith((".jpg", ".png", ".webp", ".ogg"))] + [
        ("resources/icons/icon.png", icone),
        ("resources/images/.nomedia", b""),
        ("resources/sounds/.nomedia", b""),
        ("resources/fonts/.nomedia", b""),
    ]
    destino = os.path.join(DIST, "Ubatuba-Historia.swb")
    with zipfile.ZipFile(destino, "w", zipfile.ZIP_DEFLATED) as z:
        for nome, dados in itens:
            info = zipfile.ZipInfo(nome, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, dados)
    print("OK:", destino, os.path.getsize(destino), "bytes  |  ubatuba.html", len(html.encode()), "bytes")


if __name__ == "__main__":
    main()
