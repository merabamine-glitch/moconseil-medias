"""Couverture TikTok (1080x1920) et document LinkedIn (12 pages 1080x1350) « Nos services », même charte que les stories."""
import os, sys
ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ICI)
from gen import S, CLAIR, SOMBRE, FONTS

H_LI = 1350
# Réglages propres au format 4:5 (la photo est cadrée autrement qu'en story)
LI = {
    "01-creation-societe": dict(top=110),
    "02-nationalite": dict(top=110),
    "03-suivi-societe": dict(top=110),
    "04-logement": dict(top=110),
    "05-scolarisation": dict(top=110),
    "06-achat-immobilier": dict(top=110),
    "07-succession": dict(top=110),
    "08-compte-bancaire": dict(top=110),
    "09-conciergerie": dict(top=110),
    "10-retour-definitif": dict(top=110),
}
if os.path.exists(os.path.join(ICI, "li_reglages.py")):
    exec(open(os.path.join(ICI, "li_reglages.py")).read())

def src_local(f): return "file://" + os.path.join(ICI, "assets", f)

def page(body, w=1080, h=1350):
    return f'<!doctype html><html lang="fr"><head><meta charset="utf-8">{FONTS}<style>body{{margin:0}}</style></head><body><div style="width: {w}px; height: {h}px; position: relative; overflow: hidden; background: #2A1E09; font-family: Poppins, sans-serif">{body}</div></body></html>'

def img(f, pos, h, zoom=None):
    if zoom:
        z, ax, ay = zoom
        W, Hh = round(1080 * z), round(h * z)
        return f'<img src="{src_local(f)}" alt="" style="position: absolute; left: {-round((W - 1080) * ax)}px; top: {-round((Hh - h) * ay)}px; width: {W}px; height: {Hh}px; object-fit: cover; object-position: {pos}">'
    return f'<img src="{src_local(f)}" alt="" style="position: absolute; inset: 0; width: 1080px; height: {h}px; object-fit: cover; object-position: {pos}">'

def bloc(s, th, top):
    a = s["align"]
    if a == "right":
        pb = f"right: 84px; width: {s['w']}px; align-items: flex-end; text-align: right"
    else:
        pb = f"left: {s.get('left', 84)}px; width: {s['w']}px; align-items: flex-start; text-align: left"
    return (f'<div data-texte style="position: absolute; top: {top}px; {pb}; display: flex; flex-direction: column; gap: 26px">'
            f'<p style="margin: 0; font-weight: 700; font-size: 28px; letter-spacing: 5px; text-transform: uppercase; color: {th["sur"]}; text-shadow: {th["ombre"]}">{s["sur"]}</p>'
            f'<h1 style="margin: 0; font-family: Lora, serif; font-weight: 600; font-size: {s.get("ts", 84)}px; line-height: 1.08; color: {th["main"]}; text-shadow: {th["ombre"]}">{s["titre"]}</h1>'
            f'<div style="width: 120px; height: 5px; background: {th["acc"]}"></div>'
            f'<p style="margin: 0; max-width: {s.get("pw", s["w"])}px; font-weight: 500; font-size: 42px; line-height: 1.38; color: {th["main"]}; text-shadow: {th["ombre"]}">{s["texte"]}</p></div>')

def couverture(h):
    # Jardin d'Alger et Mémorial du Martyr : texte sombre dans les nuages, à droite du palmier
    th = CLAIR
    top = 250 if h == 1920 else 90
    pos = "40% 50%"
    tsz = 100 if h == 1920 else 84
    larg = 760 if h == 1920 else 700
    b = img("projet-jardin.jpg", "60% 40%", h)
    b += (f'<div data-texte style="position: absolute; top: {top}px; left: {(1080 - larg) // 2}px; width: {larg}px; align-items: center; text-align: center; display: flex; flex-direction: column; gap: 28px">'
          f'<p style="margin: 0; font-weight: 700; font-size: 32px; letter-spacing: 5px; text-transform: uppercase; color: {th["sur"]}; text-shadow: {th["ombre"]}">Vous vivez en Europe ?</p>'
          f'<h1 style="margin: 0; font-family: Lora, serif; font-weight: 600; font-size: {tsz}px; line-height: 1.06; color: {th["main"]}; text-shadow: {th["ombre"]}">Nos 10 services en Algérie, à&nbsp;distance</h1>'
          f'<div style="width: 120px; height: 5px; background: {th["acc"]}"></div></div>')
    return page(b, h=h)

GRAIN = None
def nationalite_drapeau(h, pill):
    # Photo du drapeau en plein cadre ; texte blanc sur la bande verte, au-dessus du croissant
    th = SOMBRE
    if h == 1920:
        W = round(1600 * 1920 / 1067); left = -round(475 * 1920 / 1067); hh = 1920; top = 300; ts = 80; larg = 660; tl = 130; ttop = 262; fs = 40
    else:
        k = 1.75; W = round(1600 * k); hh = round(1067 * k); left = -round(775 * k - 540); top = -round((hh - 1350) * 0.12) ; ts = 76; larg = 600; tl = 120; ttop = 192; fs = 36
    b = f'<img src="{src_local("couverture-drapeau.jpg")}" alt="" style="position: absolute; left: {left}px; top: {0 if h == 1920 else top}px; width: {W}px; height: {hh}px">'
    b += (f'<div data-texte style="position: absolute; top: {ttop}px; left: {tl}px; width: {larg}px; display: flex; flex-direction: column; gap: 24px">'
          f'<p style="margin: 0; font-weight: 700; font-size: 28px; letter-spacing: 5px; text-transform: uppercase; color: #FFFFFF; text-shadow: {th["ombre"]}">Pack 2</p>'
          f'<h1 style="margin: 0; font-family: Lora, serif; font-weight: 600; font-size: {ts}px; line-height: 1.08; color: #FFFFFF; text-shadow: {th["ombre"]}">Reconnaissance de nationalité</h1>'
          f'<div style="width: 120px; height: 5px; background: #FFFFFF"></div>'
          f'<p style="margin: 0; font-weight: 500; font-size: {fs}px; line-height: 1.38; color: #FFFFFF; text-shadow: {th["ombre"]}">Faire reconnaître votre nationalité algérienne, et celle de vos enfants.</p></div>')
    if pill:
        b += ('<div style="position: absolute; left: 84px; right: 84px; top: 1560px; display: flex">'
              '<div style="padding: 22px 36px; border-radius: 999px; background: #0F1B2D; color: #FFFFFF; font-weight: 500; font-size: 32px; line-height: 1.2; box-shadow: 0 6px 24px rgba(0,0,0,0.25)">Écrivez-nous <span style="color: #E9CF8E; font-weight: 700">NATIONALITÉ</span> en message privé</div></div>')
    return page(b, h=h)

def fin_li(tiktok=False):
    th = CLAIR
    b = img("projet-jardin.jpg", "60% 40%", H_LI)
    b += (f'<div data-texte style="position: absolute; top: 110px; left: 90px; width: 900px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 26px">'
          f'<img src="{src_local("logo-couleur.png")}" alt="M&amp;O Conseil" style="width: 210px; height: auto; display: block">'
          f'<p style="margin: -6px 0 40px 0; font-family: Lora, serif; font-style: italic; font-weight: 500; font-size: 32px; color: {th["main"]}; text-shadow: {th["ombre"]}">Le trait d\'union avec votre Algérie</p>'
          f'<p style="margin: 0; font-weight: 500; font-size: 46px; line-height: 1.3; color: {th["main"]}; text-shadow: {th["ombre"]}">Quel que soit votre projet</p>'
          f'<div style="width: 120px; height: 5px; background: {th["acc"]}"></div>'
          f'<h1 style="margin: 0; font-family: Lora, serif; font-weight: 600; font-size: 104px; line-height: 1.05; color: {th["main"]}; text-shadow: {th["ombre"]}">Parlons-en !</h1></div>')
    b += ('<div style="position: absolute; left: 0; right: 0; top: 1060px; display: flex; justify-content: center">'
          '<div style="padding: 26px 44px; border-radius: 999px; background: #0F1B2D; color: #FFFFFF; font-weight: 500; font-size: 34px; line-height: 1.3; text-align: center; box-shadow: 0 6px 24px rgba(0,0,0,0.25)">Appel découverte gratuit<br><span style="color: #E9CF8E; font-weight: 700">moconseildz.com</span></div></div>') if not tiktok else ('<div style="position: absolute; left: 0; right: 0; top: 1060px; display: flex; justify-content: center">'
          '<div style="padding: 26px 44px; border-radius: 999px; background: #0F1B2D; color: #FFFFFF; font-weight: 500; font-size: 34px; line-height: 1.3; text-align: center; box-shadow: 0 6px 24px rgba(0,0,0,0.25)">Écrivez-nous <span style="color: #E9CF8E; font-weight: 700">PROJET</span><br>en message privé</div></div>')
    return page(b)

if __name__ == "__main__":
    out = os.path.join(ICI, "render_li"); os.makedirs(out, exist_ok=True)
    for f in os.listdir(out):
        os.remove(os.path.join(out, f))
    open(os.path.join(out, "00-couverture.html"), "w").write(couverture(H_LI))
    for s in S:
        if s.get("cta"): continue
        s2 = dict(s); s2.update(LI.get(s["id"], {}))
        open(os.path.join(out, s["id"] + ".html"), "w").write(page(img(s2["img"], s2.get("lpos", s2["pos"]), H_LI, s2.get("zoom")) + bloc(s2, s2["th"], s2["top"])))
    open(os.path.join(out, "11-parlons-en.html"), "w").write(fin_li())
    tk = os.path.join(ICI, "render_tk"); os.makedirs(tk, exist_ok=True)
    for f in os.listdir(tk): os.remove(os.path.join(tk, f))
    open(os.path.join(tk, "11-parlons-en-tiktok.html"), "w").write(fin_li(True))
    print("ok")
