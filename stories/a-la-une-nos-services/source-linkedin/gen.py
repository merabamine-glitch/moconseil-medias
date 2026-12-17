"""Génère les 11 stories « Nos services » (1080x1920) en HTML : version locale (rendu) et version Claude Design (.dc.html)."""
import json, sys, os

ICI = os.path.dirname(os.path.abspath(__file__))

CLAIR = dict(main="#0F1B2D", acc="#9C7726", sur="#0F1B2D", ombre="0 0 22px rgba(255,255,255,0.55)")
SOMBRE = dict(main="#FFFFFF", acc="#E9CF8E", sur="#E9CF8E", ombre="0 2px 18px rgba(0,0,0,0.55)")

S = [
 dict(id="01-creation-societe", img="creation-arcades.jpg", pos="50% 50%", th=CLAIR, align="left", w=900, top=250,
      sur="Pack 1", titre="Création de société", texte="Créer et immatriculer votre société en Algérie, à distance.", mot="SOCIÉTÉ",
      alt="Arcades blanches de Djamaa El Djazaïr à Alger, fontaines au premier plan"),
 dict(id="02-nationalite", img="nationalite-maqam.jpg", pos="40% 50%", th=CLAIR, align="right", w=640,
      sur="Pack 2", titre="Reconnaissance de nationalité", texte="Faire reconnaître votre nationalité algérienne, et celle de vos enfants.", mot="NATIONALITÉ",
      alt="Jardin d'Alger, bassin et palmiers, Mémorial du Martyr au loin"),
 dict(id="03-suivi-societe", img="suivi-ruelle.jpg", pos="88% 50%", th=CLAIR, align="left", left=356, w=660, top=250, ts=80, pw=480,
      sur="Pack 3", titre="Suivi de société", texte="Garder votre société conforme et à jour, à&nbsp;distance.", mot="SUIVI",
      alt="Ruelle aux façades ocre et encorbellements en bois, architecture mauresque"),
 dict(id="04-logement", img="logement-nuit.jpg", pos="45% 50%", th=SOMBRE, align="left", w=700, top=250,
      sur="Pack 4", titre="Logement & Installation", texte="Visite, bail authentifié, compteurs ouverts : votre logement prêt à votre arrivée.", mot="LOGEMENT",
      alt="Carrefour d'Alger de nuit, immeubles éclairés et palmiers"),
 dict(id="05-scolarisation", img="scolarisation-barques.jpg", pos="50% 50%", th=CLAIR, align="left", w=860,
      sur="Pack 5", titre="Scolarisation", texte="Inscrire vos enfants à l'école en Algérie, sans manquer la période d'inscription.", mot="ÉCOLE",
      alt="Petit port, barques bleues sur la mer, un chat sur un rocher"),
 dict(id="06-achat-immobilier", img="achat-pont.jpg", pos="35% 50%", th=CLAIR, align="left", w=760,
      sur="Pack 6", titre="Achat immobilier", texte="Acheter un bien depuis l'Europe : titre et héritiers vérifiés par le notaire avant de payer.", mot="IMMOBILIER",
      alt="Pont à haubans au coucher du soleil, collines d'Alger au loin"),
 dict(id="07-succession", img="succession-minaret.jpg", pos="0% 50%", th=CLAIR, align="left", w=500, ts=76,
      sur="Pack 7", titre="Succession & Transmission", texte="Débloquer un héritage en Algérie, même avec des héritiers dispersés.", mot="SUCCESSION",
      alt="Cour de Djamaa El Djazaïr, minaret, un père et ses enfants près d'une fontaine"),
 dict(id="08-compte-bancaire", img="compte-nda.jpg", pos="45% 50%", th=SOMBRE, align="right", w=760,
      sur="Pack 8", titre="Compte bancaire", texte="Ouvrir votre compte en devises en Algérie, prêt à recevoir vos virements.", mot="COMPTE",
      alt="Basilique Notre-Dame d'Afrique éclairée la nuit"),
 dict(id="09-conciergerie", img="conciergerie-dunes.jpg", pos="50% 50%", th=CLAIR, align="right", w=760,
      sur="Pack 9", titre="Conciergerie", texte="Un représentant de confiance sur place, chaque mois.", mot="CONCIERGERIE",
      alt="Dunes de sable au bord de la mer, ciel bleu"),
 dict(id="10-retour-definitif", img="retour-montagnes.jpg", pos="30% 50%", th=CLAIR, align="left", w=860,
      sur="Pack 10", titre="Retour définitif", texte="CCR, déménagement, voiture : votre retour préparé, étape par étape.", mot="RETOUR",
      alt="Collines boisées et baie, vue sur la mer"),
 dict(id="11-parlons-en", img="projet-jardin.jpg", pos="60% 50%", th=CLAIR, align="center", w=900, cta=True,
      sur="Quel que soit votre projet", titre="Parlons-en !", texte="", mot="PROJET",
      alt="Jardin d'Alger, bassin, jets d'eau et allée de palmiers"),
]

FONTS = '<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;1,500&amp;family=Poppins:wght@400;500;700&amp;display=swap" rel="stylesheet">'

def corps(s, src):
    th = s["th"]; a = s["align"]
    if a == "right":
        pos_bloc = f"right: 84px; width: {s['w']}px; align-items: flex-end; text-align: right"
    elif a == "center":
        pos_bloc = f"left: {(1080 - s['w']) // 2}px; width: {s['w']}px; align-items: center; text-align: center"
    else:
        pos_bloc = f"left: {s.get('left', 84)}px; width: {s['w']}px; align-items: flex-start; text-align: left"
    top = s.get("top", 340 if not s.get("cta") else 300)
    h = []
    h.append(f'<div style="width: 1080px; height: 1920px; position: relative; overflow: hidden; background: #2A1E09; font-family: Poppins, sans-serif">')
    h.append(f'<img src="{src(s["img"])}" alt="{s["alt"]}" style="position: absolute; inset: 0; width: 1080px; height: 1920px; object-fit: cover; object-position: {s["pos"]}">')
    h.append(f'<div data-texte style="position: absolute; top: {top}px; {pos_bloc}; display: flex; flex-direction: column; gap: 26px">')
    if s.get("cta"):
        h.append(f'<img src="{src("logo-couleur.png")}" alt="M&amp;O Conseil" style="width: 210px; height: auto; display: block">')
        h.append(f'<p style="margin: -6px 0 64px 0; font-family: Lora, serif; font-style: italic; font-weight: 500; font-size: 32px; color: {th["main"]}; text-shadow: {th["ombre"]}">Le trait d\'union avec votre Algérie</p>')
        h.append(f'<p style="margin: 0; font-weight: 500; font-size: 46px; line-height: 1.3; color: {th["main"]}; text-shadow: {th["ombre"]}">{s["sur"]}</p>')
        h.append(f'<div style="width: 120px; height: 5px; background: {th["acc"]}"></div>')
        h.append(f'<h1 style="margin: 0; font-family: Lora, serif; font-weight: 600; font-size: 118px; line-height: 1.05; color: {th["main"]}; text-shadow: {th["ombre"]}">{s["titre"]}</h1>')
    else:
        h.append(f'<p style="margin: 0; font-weight: 700; font-size: 28px; letter-spacing: 5px; text-transform: uppercase; color: {th["sur"]}; text-shadow: {th["ombre"]}">{s["sur"]}</p>')
        h.append(f'<h1 style="margin: 0; font-family: Lora, serif; font-weight: 600; font-size: {s.get("ts", 84)}px; line-height: 1.08; color: {th["main"]}; text-shadow: {th["ombre"]}">{s["titre"]}</h1>')
        h.append(f'<div style="width: 120px; height: 5px; background: {th["acc"]}"></div>')
        h.append(f'<p style="margin: 0; max-width: {s.get("pw", s["w"])}px; font-weight: 500; font-size: 42px; line-height: 1.38; color: {th["main"]}; text-shadow: {th["ombre"]}">{s["texte"]}</p>')
    h.append('</div>')
    # bouton message privé
    if s.get("cta"):
        h.append('<div style="position: absolute; left: 0; right: 0; top: 1440px; display: flex; flex-direction: column; align-items: center; gap: 30px">')
        h.append(f'<div style="padding: 26px 44px; border-radius: 999px; background: #0F1B2D; color: #FFFFFF; font-weight: 500; font-size: 36px; line-height: 1.25; text-align: center; box-shadow: 0 6px 24px rgba(0,0,0,0.25)">Écrivez-nous <span style="color: #E9CF8E; font-weight: 700">{s["mot"]}</span><br>en message privé</div>')
        h.append('</div>')
    else:
        just = "flex-end" if a == "right" else "flex-start"
        h.append(f'<div style="position: absolute; left: 84px; right: 84px; top: 1560px; display: flex; justify-content: {just}">')
        h.append(f'<div style="padding: 22px 36px; border-radius: 999px; background: #0F1B2D; color: #FFFFFF; font-weight: 500; font-size: 32px; line-height: 1.2; box-shadow: 0 6px 24px rgba(0,0,0,0.25)">Écrivez-nous <span style="color: #E9CF8E; font-weight: 700">{s["mot"]}</span> en message privé</div>')
        h.append('</div>')
    h.append('</div>')
    return "\n".join(h)

def local(s):
    src = lambda f: "file://" + os.path.join(ICI, "assets", f)
    return f'<!doctype html><html lang="fr"><head><meta charset="utf-8">{FONTS}<style>body{{margin:0}}</style></head><body>{corps(s, src)}</body></html>'

def dc(s, blobs):
    src = lambda f: blobs[f]
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{s["titre"]}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
body{{margin:0}}
</style>
</helmet>
{corps(s, src)}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1080,"height":1920}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''

if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "local":
        for s in S:
            open(os.path.join(ICI, "render", s["id"] + ".html"), "w").write(local(s))
    elif mode == "dc":
        blobs = json.load(open(sys.argv[2]))
        os.makedirs(os.path.join(ICI, "design", "project"), exist_ok=True)
        for s in S:
            open(os.path.join(ICI, "design", "project", s["id"] + ".dc.html"), "w").write(dc(s, blobs))
    print("ok", len(S))
