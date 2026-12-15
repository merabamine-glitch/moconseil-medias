"""Vidéo du 27/12 (origine des fonds) — même méthode que la présentation v3 ; rôles inversés à la demande d'Amine :
la femme pose les questions, l'homme apporte les réponses.
Ancien en-tête : Vidéo de présentation v3 (15/12/2026) : duo Game Boy, voix enregistrées par Amine (ElevenLabs v3, un seul fichier :
d'abord les 4 répliques de l'homme, puis les 4 de la femme). Découpe mesurée à l'énergie (pauses < -42 dB),
remise dans l'ordre du dialogue, pauses internes ramenées à 0,15 s, tempo léger (hauteur conservée) pour tenir sous 15 s.
Écrit out/pres3-voix.wav et src/pres3_data.ts (répliques, repères de mots, bouches par image)."""
import json, pathlib, re, subprocess
import numpy as np, soundfile as sf
D = pathlib.Path(__file__).resolve().parent; ROOT = D.parent.parent
SR = 48000; FPS = 30; OFF = 0.05; INNER_MAX = 0.25
# (id, personnage, [(début, fin, texte)], pause après) — temps dans prise-amine.mp3
L = [
    ('F1', 'femme', [(8.36, 9.53, "J'achète en Algérie…"), (9.95, 10.99, "j'envoie l'argent comment ?")], 0.18),
    ('H2', 'homme', [(0.11, 0.77, "Par virement."), (1.12, 1.63, "Mais avant :"), (1.94, 3.29, "la preuve de l'origine des fonds.")], 0.16),
    ('F3', 'femme', [(11.24, 11.80, "Sinon ?")], 0.12),
    ('H4', 'homme', [(3.58, 5.81, "Sinon, le rendez-vous à la banque est reporté.")], 0.18),
    ('F5', 'femme', [(12.17, 13.96, "Je prépare mes justificatifs avant !")], 0.2),
    ('H6', 'homme', [(6.14, 8.02, "Envoyez-la à un proche qui achète en Algérie !")], 0.0),
]
MARKS = [('f1_achete', 'F1', 'achète'), ('f1_algerie', 'F1', 'Algérie'), ('f1_envoie', 'F1', "envoie"), ('f1_comment', 'F1', 'comment'),
         ('h2_virement', 'H2', 'virement'), ('h2_avant', 'H2', 'Mais avant'), ('h2_preuve', 'H2', 'preuve'), ('h2_origine', 'H2', 'origine'), ('h2_fonds', 'H2', 'fonds'),
         ('f3_sinon', 'F3', 'Sinon'), ('h4_rdv', 'H4', 'rendez-vous'), ('h4_banque', 'H4', 'banque'), ('h4_reporte', 'H4', 'reporté'),
         ('f5_prepare', 'F5', 'prépare'), ('f5_justificatifs', 'F5', 'justificatifs'), ('f5_avant', 'F5', 'avant'),
         ('h6_envoyez', 'H6', 'Envoyez'), ('h6_proche', 'H6', 'proche')]
VOY = re.compile(r"[aeiouyàâäéèêëîïôöùûüœ]+", re.I)
syl = lambda t: max(1, len(VOY.findall(t)))

src = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(D / 'prise-amine.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
pieces, segs, srcmap = [], [], []
t = OFF
for name, who, parts, gap in L:
    st = t
    for j, (a, b, _x) in enumerate(parts):
        if j: t += min(INNER_MAX, a - parts[j - 1][1])
        pieces.append((a, b, t)); srcmap.append((name, a, b, t)); t += b - a
    segs.append({'id': name, 'k': who, 's': round(st, 3), 'e': round(t, 3), 'txt': ' '.join(p[2] for p in parts)})
    t += gap
end = t
tempo = 1.0  # 15/12 14h45 : vitesse naturelle (décision d'Amine ; l'accélération rendait les voix robotiques)
voice = np.zeros(int((end + 0.6) * SR), np.float32)
for a, b, st in pieces:
    seg = src[int(a * SR):int(b * SR)].copy(); r = int(0.01 * SR)
    seg[:r] *= np.linspace(0, 1, r); seg[-r:] *= np.linspace(1, 0, r)
    i0 = int(st * SR); voice[i0:i0 + len(seg)] += seg
raw = ROOT / 'out' / 'of-voix-brut.wav'; sf.write(str(raw), voice, SR)
wav = ROOT / 'out' / 'of-voix.wav'
af = f'rubberband=tempo={tempo}:formant=preserved' if tempo > 1 else 'anull'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', af, '-ar', str(SR), '-ac', '1', str(wav)], check=True)
v, _ = sf.read(str(wav), dtype='float32'); v *= 0.5 / np.abs(v).max(); sf.write(str(wav), v, SR)
sc = lambda x: round(x / tempo, 3)
for s_ in segs: s_['s'] = sc(s_['s']); s_['e'] = sc(s_['e'])


def mont(name, x):
    for n, a, b, st in srcmap:
        if n == name and a - 0.02 <= x <= b + 0.02: return sc(st + (x - a))
    raise ValueError((name, x))


M = {}
for key, name, word in MARKS:
    parts = [p for l in L if l[0] == name for p in l[2]]
    for a, b, txt in parts:
        i = txt.find(word)
        if i >= 0:
            M[key] = mont(name, a + (b - a) * syl(txt[:i]) / syl(txt) if i else a); break
    else: raise ValueError(key)
H8 = segs[-1]
fin = round(H8['s'] + 0.1, 2)            # carte de fin pendant « Envoyez-la à un proche… »
T = round(H8['e'] + 0.5, 2)
nf = int(T * FPS) + 1; hop = SR // FPS
vv = np.zeros(nf * hop, np.float32); vv[:min(len(v), len(vv))] = v[:len(vv)]
rms = np.array([np.sqrt((vv[i * hop:(i + 1) * hop] ** 2).mean()) for i in range(nf)])
mouth = {'homme': [0.0] * nf, 'femme': [0.0] * nf}
for s_ in segs:
    f0, f1 = int(s_['s'] * FPS), int(s_['e'] * FPS) + 1
    seg = rms[f0:f1]; mx = np.percentile(seg, 95) + 1e-6
    for j, x in enumerate(seg): mouth[s_['k']][f0 + j] = round(float(min(1, x / mx)), 2)
d = {'segs': segs, 'm': M, 'mh': mouth['homme'], 'mf': mouth['femme'], 'duree': T, 'fin': fin, 'tempo': tempo}
print('tempo', tempo, 'voix fin', H8['e'], 'carte', fin, 'durée', T, 'voix wav', round(len(v) / SR, 2))
for s_ in segs: print('  ', s_['id'], s_['s'], s_['e'], s_['txt'])
print(M)
ts = '// généré par voix/origine-fonds/build_of.py\nimport type {DuoData} from \'./duo3_data\';\n'
ts += f'export const OF: DuoData = {json.dumps(d, ensure_ascii=False)};\n'
(ROOT / 'src' / 'of_data.ts').write_text(ts)
