"""Bande son de la présentation v3 (15/12/2026) : voix d'Amine (out/pres3-voix.wav) + musique chill originale
(audio/musique_chill.py) à 0,2 + petits bruitages Game Boy à chaque réplique ; normalisation -14 LUFS."""
import json, pathlib, re, subprocess
import numpy as np, soundfile as sf
ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
d = json.loads(re.search(r'P3: DuoData = (\{.*\});', (ROOT / 'src' / 'pres3_data.ts').read_text()).group(1))
T = d['duree']; N = int(T * SR)
mus = ROOT / 'out' / 'chill-propre-musique-seule.wav'  # sans craquements de vinyle ni réverbération (source du bruit, 15/12)
if not mus.exists():
    subprocess.run(['python3', str(ROOT / 'audio' / 'musique_chill.py'), str(ROOT / 'out' / 'chill-propre.wav')], check=True, env={**__import__('os').environ, 'MUSIQUE_PROPRE': '1'})
m, sr = sf.read(str(mus), dtype='float32'); assert sr == SR
m = m[:N].mean(1) if m.ndim > 1 else m[:N]
v, _ = sf.read(str(ROOT / 'out' / 'pres3-voix.wav'), dtype='float32')
voice = np.zeros(N, np.float32); voice[:min(N, len(v))] = v[:N]
fx = np.zeros(N, np.float32)
def blip(t0, f0, f1, dur=0.09, g=0.05):
    L = int(dur * SR); tt = np.arange(L) / SR; fr = np.linspace(f0, f1, L)
    sig = g * np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * np.exp(-tt * 18)
    i = int(t0 * SR); fx[i:i + L] += sig[:max(0, N - i)]
# aucun bruitage sur les voix (15/12)
fade = np.ones(N, np.float32); a = int((T - 0.6) * SR); fade[a:] = np.linspace(1, 0, N - a)
fin = int(d['fin'] * SR); mg = np.full(N, 0.13, np.float32); mg[fin:] = 0.22
mix = voice + m * mg * fade + fx
mix /= np.abs(mix).max() / 0.95
raw = ROOT / 'out' / 'pres3-mix-brut.wav'; sf.write(str(raw), mix, SR)
dst = ROOT / 'public' / 'audio' / 'presentation3-bande-son.wav'
# normalisation linéaire en deux passes (gain fixe, pas de pompage qui ferait remonter le bruit de fond)
meas = subprocess.run(['ffmpeg', '-v', 'info', '-i', str(raw), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(meas[meas.rfind('{'):meas.rfind('}') + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', af, '-ar', str(SR), '-ac', '2', '-t', str(T), str(dst)], check=True)
print('ok', dst, T)
