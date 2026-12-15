"""Bande son de la présentation v3 (15/12/2026) : voix d'Amine (out/pres3-voix.wav) + musique chill originale
(audio/musique_chill.py) à 0,2 + petits bruitages Game Boy à chaque réplique ; normalisation -14 LUFS."""
import json, pathlib, re, subprocess
import numpy as np, soundfile as sf
ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
d = json.loads(re.search(r'P3: DuoData = (\{.*\});', (ROOT / 'src' / 'pres3_data.ts').read_text()).group(1))
T = d['duree']; N = int(T * SR)
mus = ROOT / 'out' / 'chill-musique-seule.wav'
if not mus.exists():
    subprocess.run(['python3', str(ROOT / 'audio' / 'musique_chill.py'), str(ROOT / 'out' / 'chill.wav')], check=True)
m, sr = sf.read(str(mus), dtype='float32'); assert sr == SR
m = m[:N].mean(1) if m.ndim > 1 else m[:N]
v, _ = sf.read(str(ROOT / 'out' / 'pres3-voix.wav'), dtype='float32')
voice = np.zeros(N, np.float32); voice[:min(N, len(v))] = v[:N]
fx = np.zeros(N, np.float32)
def blip(t0, f0, f1, dur=0.09, g=0.05):
    L = int(dur * SR); tt = np.arange(L) / SR; fr = np.linspace(f0, f1, L)
    sig = g * np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * np.exp(-tt * 18)
    i = int(t0 * SR); fx[i:i + L] += sig[:max(0, N - i)]
for k, sg in enumerate(d['segs']):
    blip(max(0, sg['s'] - 0.06), 880 + 110 * (k % 4), 1320 + 110 * (k % 4))
for k in range(8):  # étincelles sur « Méditerranée »
    blip(d['m']['h6_med'] + k * 0.08, 1200 + k * 130, 1800 + k * 150, 0.08, 0.03)
fade = np.ones(N, np.float32); a = int((T - 0.6) * SR); fade[a:] = np.linspace(1, 0, N - a)
fin = int(d['fin'] * SR); mg = np.full(N, 0.2, np.float32); mg[fin:] = 0.3
mix = voice + m * mg * fade + fx
mix /= np.abs(mix).max() / 0.95
raw = ROOT / 'out' / 'pres3-mix-brut.wav'; sf.write(str(raw), mix, SR)
dst = ROOT / 'public' / 'audio' / 'presentation3-bande-son.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', '-t', str(T), str(dst)], check=True)
print('ok', dst, T)
