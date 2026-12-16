"""Décline un carrousel validé au format story 1080 × 1920 (stories et « à la une »).
Chaque slide garde exactement son dessin 1080 × 1350 (sans compteur « 1/9 », sans « Glissez »,
sans @moconseildz), centrée ; les 285 px du haut et du bas (zones masquées par l'interface
d'Instagram) reçoivent la même image floutée et assombrie, teintée d'or.
Usage : python3 outils/rendre_story.py <fiche.json> <dossier_sortie>
Ajouté le 16/12/2026 (stories à la une « Qui sommes-nous »)."""
import json, sys, os, tempfile
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from PIL import Image, ImageFilter
import mo_visuels as mv
mv.compteur = lambda *a, **k: None
mv.swipe = lambda *a, **k: None
mv.poignee = lambda *a, **k: None
fiche = json.load(open(sys.argv[1], encoding="utf-8"))
nom = fiche.get("nom", "post")
os.makedirs(sys.argv[2], exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    for f in mv.rendre(fiche, tmp):
        if not f.endswith(".jpg"):
            continue
        s = Image.open(f).convert("RGB")
        fond = s.resize((1080 * 1920 // 1350, 1920), Image.LANCZOS)
        x0 = (fond.width - 1080) // 2
        fond = fond.crop((x0, 0, x0 + 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
        a = np.asarray(fond).astype(np.float32) * 0.55 + np.array([70, 50, 16], np.float32) * 0.25
        story = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        # fondu de 120 px en haut et en bas de la slide : aucune ligne de coupure visible
        m = np.ones((1350, 1080), np.float32)
        r = np.linspace(0, 1, 120)
        r = r * r * (3 - 2 * r)
        m[:120] *= r[:, None]; m[-120:] *= r[::-1][:, None]
        story.paste(s, (0, (1920 - 1350) // 2), Image.fromarray((m * 255).astype(np.uint8)))
        out = os.path.join(sys.argv[2], os.path.basename(f).replace(nom, nom + "-story"))
        story.save(out, "JPEG", quality=92, subsampling=0, optimize=True)
        print(out)
