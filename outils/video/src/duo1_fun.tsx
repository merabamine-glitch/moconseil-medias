// Duo éducatif n°1, version « ludique » du 10/12/2026 (demande d'Amine : décors animés, personnages qui bougent).
// Même bande-son que la version courte (14,8 s). Rue de Paris → atterrissage de super-héroïne → carte → avion en papier → Alger.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {D1F} from './duo1_fun_data';
import {Avion, Bloc, CarteMed, Duo, Estrade, eyebrow, FinCarte, Fond, Ico, Impact, Nuage, Panneau, Pastille, PH, PW, seg, SOL, Tampon, TH, VERT, NUIT, W, H, big, ramp} from './duoedu';
import {Accent, C, clamp, Particles, s, SANS, Word} from './kit';
import {MAP} from './map_med';

const th = 'bleu' as const;
// 10/12/2026 (retour d'Amine) : « Et à distance ? » retiré, la phrase de la conseillère va jusqu'au bout,
// et la vidéo finit sur la chute de l'homme « Donc mon projet avance sans moi dans l'avion ! ».
const d = D1F;
export const FIN_F = d.fin;
export const DUREE_FUN = d.duree;
const m = d.m;
const F2 = seg(d, 'F2'), F4 = seg(d, 'F4'), H5 = seg(d, 'H5');

/* décor photo plein écran qui défile (caméra qui accompagne) */
const DecorPhoto: React.FC<{src: string; at: number; out: number; from: number; to: number; zoom?: [number, number]; enter?: 'fondu' | 'glisse'}> = ({src, at, out, from, to, zoom = [1.18, 1.08], enter = 'fondu'}) => {
  const f = useCurrentFrame();
  if (f < s(at) || f > s(out)) return null;
  const t = interpolate(f, [s(at), s(out)], [0, 1], clamp);
  const inP = enter === 'glisse' ? interpolate(f, [s(at), s(at + 0.45)], [0, 1], {...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1)}) : 1;
  const op = enter === 'fondu' ? interpolate(f, [s(at), s(at + 0.3)], [0, 1], clamp) : 1;
  const sc = zoom[0] + (zoom[1] - zoom[0]) * t;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: op, transform: `translateX(${(1 - inP) * W}px)`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', width: W * 1.3, height: H * 1.3, left: -W * 0.15, top: -H * 0.15, objectFit: 'cover', transform: `translateX(${from + (to - from) * t}px) scale(${sc})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,16,32,0.78) 0%, rgba(8,16,32,0.15) 30%, rgba(8,16,32,0) 55%, rgba(8,16,32,0.45) 100%)'}} />
    </AbsoluteFill>
  );
};
/* petits nuages blancs qui traversent le ciel */
const Ciel: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  if (f < s(at) || f > s(out)) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {[0, 1, 2].map((i) => {
        const x = ((f * (1.2 + i * 0.6) + i * 420) % (W + 500)) - 250;
        const y = 330 + i * 110;
        return (
          <svg key={i} width={260} height={110} viewBox="0 0 260 110" style={{position: 'absolute', left: x, top: y, opacity: 0.75}}>
            <ellipse cx={80} cy={70} rx={70} ry={34} fill="#FFFFFF" /><ellipse cx={140} cy={52} rx={60} ry={44} fill="#FFFFFF" /><ellipse cx={195} cy={72} rx={55} ry={30} fill="#FFFFFF" />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};
/* éclat blanc + ouverture en cercle du fond bleu à l'atterrissage */
const Bascule: React.FC<{at: number; cx: number; cy: number}> = ({at, cx, cy}) => {
  const f = useCurrentFrame();
  if (f < s(at)) return null;
  const p = interpolate(f, [s(at), s(at + 0.4)], [0, 1], {...clamp, easing: Easing.bezier(0.6, 0, 0.2, 1)});
  return (
    <AbsoluteFill style={{clipPath: `circle(${p * 160}% at ${(cx / W) * 100}% ${(cy / H) * 100}%)`}}>
      <Fond theme={th} />
    </AbsoluteFill>
  );
};
const Flash: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const k = f - s(at);
  if (k < 0 || k > 8) return null;
  return <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.85 * (1 - k / 8)}} />;
};
/* poussière d'atterrissage */
const Poussiere: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const f = useCurrentFrame();
  const k = (f - s(at)) / s(0.8);
  if (k < 0 || k > 1) return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: 14}).map((_, i) => {
        const dir = i % 2 ? 1 : -1;
        const r = 40 + 50 * random('pd' + i);
        const px = x + dir * (60 + 380 * k * (0.5 + random('px' + i)));
        const py = y - 30 - 120 * k * random('py' + i);
        return <circle key={i} cx={px} cy={py} r={r * (0.6 + k)} fill="#E9DFC9" opacity={0.85 * (1 - k)} />;
      })}
    </svg>
  );
};
/* lignes de vitesse pendant la chute */
const Vitesse: React.FC<{a: number; b: number; x: number}> = ({a, b, x}) => {
  const f = useCurrentFrame();
  if (f < s(a) || f > s(b)) return null;
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: 7}).map((_, i) => {
        const lx = x - 180 + i * 60;
        const y0 = ((f * 60 + i * 230) % 1400) - 200;
        return <line key={i} x1={lx} y1={y0} x2={lx} y2={y0 + 260} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.7} />;
      })}
    </svg>
  );
};
const DocMini: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px 8px 10px', borderRadius: 12, background: '#FFFFFF', border: `4px solid ${NUIT}`, boxShadow: `0 6px 0 ${NUIT}`}}>
    <Ico k="doc" size={44} color={C.or} />
    <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: NUIT}}>Procuration</span>
  </div>
);
const Representant: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 20px 8px 10px', borderRadius: 999, background: '#F2DDA2', border: `4px solid ${NUIT}`, boxShadow: `0 6px 0 ${NUIT}`, whiteSpace: 'nowrap'}}>
    <div style={{width: 50, height: 50, borderRadius: 50, background: '#FFFFFF', border: `4px solid ${NUIT}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="personne" size={36} color={NUIT} /></div>
    <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: NUIT}}>Votre représentant</span>
  </div>
);
/* grand avion en papier « Procuration » qui traverse l'écran de gauche à droite */
const AvionPapier: React.FC<{at: number; dur: number}> = ({at, dur}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + dur, Easing.bezier(0.35, 0, 0.55, 1));
  if (p <= 0 || p >= 1) return null;
  const x = -260 + p * (W + 520);
  const y = 520 - Math.sin(p * Math.PI) * 200 + Math.sin(f / 4) * 10;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${-10 + 20 * p}deg)`}}>
      <svg width={300} height={170} viewBox="0 0 300 170" style={{overflow: 'visible'}}>
        {[0, 1, 2].map((i) => <line key={i} x1={-40 - i * 55} y1={92 + i * 12} x2={-6 - i * 55} y2={92 + i * 12} stroke={C.orClair} strokeWidth={8} strokeLinecap="round" />)}
        <path d="M 10 90 L 290 20 L 120 120 Z" fill="#FFFFFF" stroke={NUIT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 120 120 L 290 20 L 150 160 Z" fill="#E6E0D4" stroke={NUIT} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 60, top: -46, padding: '6px 18px', borderRadius: 999, background: '#F2DDA2', border: `4px solid ${NUIT}`, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: NUIT, whiteSpace: 'nowrap'}}>Procuration</div>
    </div>
  );
};
const Confettis: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const k = f - s(at);
  if (k < 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 46}).map((_, i) => {
        const x0 = W * random('cx' + i);
        const y = -60 + k * (9 + 8 * random('cv' + i)) - 300 * random('cy' + i);
        const x = x0 + Math.sin(k / 6 + i) * 30;
        const col = [C.or, '#F2DDA2', '#FFFFFF', '#2C64B0', VERT][i % 5];
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 10, background: col, transform: `rotate(${k * 12 + i * 40}deg)`, borderRadius: 3}} />;
      })}
    </AbsoluteFill>
  );
};

/* paillettes d'or qui montent en continu sur le fond bleu */
const Paillettes: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  if (f < s(at) || f > s(out)) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 34}).map((_, i) => {
        const sp = 2 + 4 * random('ps' + i);
        const y = H - ((f * sp + 900 * random('py0' + i)) % (H + 100));
        const x = W * random('px0' + i) + Math.sin(f / 15 + i) * 25;
        const sz = 6 + 10 * random('pz' + i);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: sz, background: i % 3 ? '#F2DDA2' : '#FFFFFF', opacity: 0.55, boxShadow: '0 0 14px rgba(242,221,162,0.9)'}} />;
      })}
    </AbsoluteFill>
  );
};

export const DuoEdu1Fun: React.FC<{couverture?: boolean}> = ({couverture = false}) => {
  const f = useCurrentFrame();
  const t = (x: number) => s(x);
  const shake = f >= t(F2.s) && f < t(F2.s + 0.35) ? Math.sin(f * 3) * 14 : 0;
  const A = MAP.villes.paris as [number, number], B = MAP.villes.alger as [number, number];
  const WALK_END = 1.0;
  const landAt = F2.s + 0.02;
  const FX = 800;
  /* lui : entre en marchant, s'effondre sur « c'est mort », sursaute à l'atterrissage, saute de joie à Alger */
  const hOver = (fr: number) => {
    const sec = fr / 30;
    const walk = interpolate(fr, [0, t(WALK_END)], [-160, 270], {...clamp, easing: Easing.bezier(0.25, 0.6, 0.4, 1)});
    const walking = sec < WALK_END;
    const down = sec >= m.h1_mort - 0.05 && sec < F2.s;
    const happy = sec >= H5.s + 0.1;
    const o: any = {x: walk};
    if (walking) Object.assign(o, {bounce: Math.abs(Math.sin(fr / 3)) * 26, armL: 25 * Math.sin(fr / 3), armR: -25 * Math.sin(fr / 3) + 20, tilt: 4 * Math.sin(fr / 3)});
    if (down) Object.assign(o, {squash: 0.25, tilt: 10, lookY: 0.9, brow: -1, armL: 0, armR: 0, bounce: -10});
    const kj = fr - t(m.f2_obligatoire);
    if (kj >= 0 && kj < 30) Object.assign(o, {bounce: 140 * Math.exp(-kj / 9) * Math.abs(Math.cos(kj / 4)), armL: 150, armR: 150, brow: 1, mouth: 'o'});
    if (sec >= m.f4_procuration && sec < m.f4_place) Object.assign(o, {lookX: 1, lookY: -1, brow: 1, x: interpolate(fr, [t(m.f4_procuration), t(m.f4_place)], [270, 340], clamp), bounce: Math.abs(Math.sin(fr / 3)) * 18});
    if (happy) Object.assign(o, {bounce: Math.abs(Math.sin((fr - t(H5.s)) / 3.5)) * 90, armL: 150, armR: 150, fx: 'etoiles', fxT: (fr % 40) / 40, brow: 1, mouth: 'o'});
    return o;
  };
  /* elle : atterrissage de super-héroïne depuis le haut de l'écran */
  const fOver = (fr: number) => {
    const y = interpolate(fr, [t(F2.s - 0.4), t(landAt)], [-500, SOL], {...clamp, easing: Easing.bezier(0.6, 0, 1, 1)});
    const k = fr - t(landAt);
    const squash = k >= 0 && k < 14 ? 0.5 * Math.exp(-k / 4) * Math.cos(k / 2) : fr < t(landAt) ? -0.4 : 0;
    const happy = fr / 30 >= H5.s + 0.4;
    const kt = fr - t(m.f4_procuration - 0.25);
    const lance = kt >= 0 && kt < 16 ? {armR: kt < 6 ? 60 + kt * 20 : 180 - (kt - 6) * 10, tilt: -6, lookX: 1, lookY: -1} : {};
    const marche = fr >= t(m.f2_vivre) && fr < t(F4.s) ? {x: FX - 60 * Math.sin((fr - t(m.f2_vivre)) / 10) ** 2} : {};
    return {x: FX, ...marche, ...lance, y, squash, bounce: happy ? Math.abs(Math.sin((fr - t(H5.s)) / 3.5 + 1)) * 70 : 0, ...(happy ? {armL: 140, armR: 140} : {})} as any;
  };
  const nuageP = ramp(f, m.h1_mort - 0.15, m.h1_mort + 0.1);
  const souffle = ramp(f, F2.s + 0.1, F2.s + 0.7, Easing.bezier(0.5, 0, 0.8, 0.6));
  return (
    <AbsoluteFill style={{background: NUIT, transform: `translateX(${shake}px)`}}>
      <Audio src={staticFile('audio/duo1-fun-bande-son.wav')} />
      {/* 1. Rue de Paris, la caméra accompagne la marche */}
      <DecorPhoto src="img/s2-europe-paris.jpg" at={0} out={F2.s + 0.5} from={60} to={-90} zoom={[1.12, 1.2]} />
      <Ciel at={0} out={F2.s + 0.5} />
      {couverture && (
        <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center'}}>
          <div style={{...eyebrow(th)}}>Vous vivez en France ?</div>
          <div style={{...big(th), fontSize: 112, marginTop: 18}}>Créer sa société</div>
          <div style={{...big(th), fontSize: 112, color: TH[th].accent}}>en Algérie ?</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 60, top: 440, padding: '10px 26px', borderRadius: 999, background: '#FFFFFF', border: `4px solid ${NUIT}`, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: NUIT, display: couverture ? 'none' : undefined, opacity: f < t(F2.s) ? interpolate(f, [t(0.6), t(0.9)], [0, 1], clamp) : 0, transform: `scale(${interpolate(f, [t(0.6), t(0.9)], [0.6, 1], clamp)})`}}>📍 France</div>
      {/* 2. Atterrissage : le fond bleu à rayons d'or s'ouvre depuis le point d'impact */}
      <Bascule at={landAt} cx={FX} cy={SOL - 200} />
      {f >= t(landAt) && f < t(m.f4_place - 0.05) && <Estrade theme={th} />}
      <Panneau theme={th} at={F2.s + 0.35} out={F4.s - 0.25} slides={[{at: F2.s + 0.35, src: 'img/creation.jpg', l: 'Votre société'}]}>
        <Tampon at={m.f2_obligatoire + 0.15} x={PW - 230} y={PH - 110} txt="POSSIBLE ✓" color={VERT} rot={-9} />
      </Panneau>
      {/* 3. Carte : la procuration part de France vers Alger */}
      <Paillettes at={landAt} out={m.f4_place} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${W / 2}px 760px`, transform: `scale(${1 + 0.14 * ramp(f, F4.s, m.f4_representant, Easing.bezier(0.4, 0, 0.3, 1))})`}}>
      <CarteMed theme={th} at={F4.s - 0.1} out={m.f4_place - 0.1} from={A} to={B} labelFrom="Vous" labelTo="Alger"
        draw={[F4.s + 0.05, m.f4_procuration + 0.35]} travel={[m.f4_procuration + 0.1, m.f4_representant]} mobile={<DocMini />}
        badge={{at: m.f4_representant, node: <Representant />, dx: -120, dy: -95}} />
      </div>
      <AvionPapier at={m.f4_procuration - 0.05} dur={1.5} />
      {/* 4. Alger : la photo glisse, le tampon tombe */}
      <DecorPhoto src="img/s2-algerie-cote.jpg" at={m.f4_place - 0.25} out={FIN_F + 0.6} from={-40} to={40} zoom={[1.15, 1.06]} enter="glisse" />
      {f >= t(m.f4_place - 0.25) && <div style={{position: 'absolute', left: 60, top: 440, padding: '10px 26px', borderRadius: 999, background: '#FFFFFF', border: `4px solid ${NUIT}`, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: NUIT, transform: `scale(${interpolate(f, [t(m.f4_place), t(m.f4_place + 0.25)], [0.6, 1], clamp)})`}}>📍 Alger</div>}
      <Tampon at={m.f4_place + 0.05} x={W / 2} y={820} txt="AGIT SUR PLACE ✓" color={VERT} rot={-8} size={64} />
      {/* textes du haut, lisibles dès 0,0 s */}
      {!couverture && <Bloc at={0} out={F2.s - 0.1}>
        <div style={{...big(th), fontSize: 86}}><Word at={0}>Ma société en Algérie ?</Word></div>
        <div style={{...big(th), fontSize: 66, marginTop: 8, opacity: 0.95}}><Word at={t(m.h1_france - 0.4)}>Mais je vis en France…</Word></div>
        <div><Accent at={t(m.h1_mort - 0.08)} size={130} color={TH[th].alerte} stroke="none">c’est mort.</Accent></div>
      </Bloc>}
      <Impact theme={th} at={F2.s} out={m.f2_vivre - 0.08} l1="PAS DU" l2="TOUT !" />
      <Bloc at={m.f2_vivre} out={F4.s - 0.08}>
        <div style={{...big(th), fontSize: 92}}><Word at={t(m.f2_vivre)}>Vivre là-bas</Word></div>
        <div><Accent at={t(m.f2_obligatoire - 0.3)} size={104} color={TH[th].accent} stroke="none">n’est pas obligatoire.</Accent></div>
      </Bloc>
      <Bloc at={F4.s} out={H5.s - 0.08}>
        <div style={eyebrow(th)}><Word at={t(m.f4_procuration - 0.25)}>Avec une procuration,</Word></div>
        <div style={{...big(th), fontSize: 84, marginTop: 12}}><Word at={t(m.f4_representant - 0.25)}>votre représentant</Word></div>
        <div><Accent at={t(m.f4_place - 0.2)} size={118} color={TH[th].accent} stroke="none">agit sur place.</Accent></div>
      </Bloc>
      <Bloc at={H5.s} out={FIN_F}>
        <div style={{...big(th), fontSize: 86}}><Word at={t(m.h5_projet - 0.3)}>Mon projet avance…</Word></div>
        <div><Accent at={t(m.h5_sans - 0.2)} size={104} color={TH[th].accent} stroke="none">sans moi, dans l’avion !</Accent></div>
      </Bloc>
      {/* nuage gris au-dessus de lui, soufflé à l'arrivée de la conseillère */}
      <div style={{position: 'absolute', inset: 0, transform: `translate(${-700 * souffle}px, ${-300 * souffle}px) rotate(${-20 * souffle}deg)`, opacity: 1 - souffle}}>
        <Nuage x={270} y={760} p={f < t(F2.s + 0.7) ? nuageP : 0} bolts={[{t: m.h1_mort + 0.1, len: 300}, {t: m.h1_mort + 0.45, len: 260}]} />
      </div>
      <Vitesse a={F2.s - 0.4} b={landAt} x={FX} />
      <Flash at={landAt} />
      <Poussiere at={landAt} x={FX} y={SOL} />
      <Duo d={d} hx={270} fx={FX} scale={0.8} h1="inquiet" hOver={hOver} fOver={fOver} />
      <Avion at={m.h5_avion - 0.7} y={1000} dur={1.1} />
      <Confettis at={m.f4_place + 0.1} />
      <Particles at={t(m.f4_place + 0.05)} dur={s(1.1)} cx={W / 2} cy={820} mode="out" n={90} spread={600} seed="fun" />
      <FinCarte theme={th} at={FIN_F} bouton="Écrivez-nous SOCIÉTÉ" partage="Envoyez-la à un proche qui hésite" />
    </AbsoluteFill>
  );
};
