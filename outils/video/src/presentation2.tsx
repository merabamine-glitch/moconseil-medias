// Vidéo de présentation n°2 (dimanche 20/12/2026) : « Votre projet en Algérie, depuis l'Europe ? »
// Type 4 (vidéo animée avec photos et voix « Femme »), moins de 15 s, accent Création de Société, Retour Définitif, Achat Immobilier.
// Voix : ElevenLabs, voix « Femme » d'Amine (Eleven v3), prise 1 du 15/12/2026 (voix/presentation2/prise2.mp3), mots calés ci-dessous.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Avion, FinCarte, NUIT, ramp, W, H} from './duoedu';
import {Accent, C, clamp, Particles, s, SANS, Word} from './kit';

export const P2_DUREE = 14.8;
const FIN = 11.36; // carte de fin sur « M et O Conseil »
// repères de la voix, prise 2 du 15/12/2026 (s) ; message d'Amine du 15/12 : une équipe de chaque côté de la Méditerranée
const M = {votre: 0.15, algerie: 0.94, europe: 1.88, creer: 3.11, societe: 3.68, preparer: 4.43, retour: 5.29, acheter: 6.04, bien: 6.54,
  une: 7.43, europe2: 7.98, une2: 8.5, algerie2: 9.1, vous: 9.86, chez: 10.29};

/* photo plein cadre qui bouge (zoom et glissement lents), entrée par fondu ou en glissant depuis la droite */
const Plan: React.FC<{src: string; at: number; out: number; zoom?: [number, number]; dx?: [number, number]; enter?: 'fondu' | 'glisse'; focus?: string}> = ({src, at, out, zoom = [1.16, 1.04], dx = [0, 0], enter = 'glisse', focus = '50% 50%'}) => {
  const f = useCurrentFrame();
  if (f < s(at) || f > s(out) + 1) return null;
  const t = interpolate(f, [s(at), s(out)], [0, 1], clamp);
  const inP = interpolate(f, [s(at), s(at + 0.32)], [0, 1], {...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1)});
  const sc = zoom[0] + (zoom[1] - zoom[0]) * t;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: enter === 'fondu' ? inP : 1, transform: enter === 'glisse' ? `translateX(${(1 - inP) * W}px)` : undefined}}>
      <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover', objectPosition: focus, transform: `translateX(${dx[0] + (dx[1] - dx[0]) * t}px) scale(${sc})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,16,28,0.80) 0%, rgba(10,16,28,0.25) 34%, rgba(10,16,28,0) 55%, rgba(10,16,28,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

/* pastille numérotée d'un projet (01 · Société…) */
const Pastille: React.FC<{at: number; n: string; l: string}> = ({at, n, l}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [s(at), s(at + 0.25)], [0, 1], {...clamp, easing: Easing.bezier(0.3, 1.4, 0.5, 1)});
  return (
    <div style={{position: 'absolute', left: 70, top: 1330, display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${p})`, transformOrigin: '0% 50%', opacity: p}}>
      <div style={{width: 92, height: 92, borderRadius: 92, background: `linear-gradient(135deg, ${C.orClair}, ${C.or})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: NUIT}}>{n}</div>
      <div style={{padding: '12px 26px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: NUIT}}>{l}</div>
    </div>
  );
};

/* trois points qui avancent : 1, 2, 3 projets */
const Progres: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  if (f < s(at) || f > s(out)) return null;
  const on = [M.creer, M.preparer, M.acheter].map((x) => f >= s(x - 0.05));
  return (
    <div style={{position: 'absolute', left: 70, top: 1460, display: 'flex', gap: 14}}>
      {on.map((v, i) => <div key={i} style={{width: v ? 70 : 24, height: 12, borderRadius: 6, background: v ? C.or : 'rgba(255,255,255,0.45)', transition: 'none'}} />)}
    </div>
  );
};

const titre: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, color: '#FFFFFF', filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.55))'};

/* deux rives : notre équipe en Europe (haut), notre équipe en Algérie (bas), reliées par un trait d'or au-dessus de la Méditerranée */
const DeuxRives: React.FC<{at: number; out: number}> = ({at, out}) => {
  const f = useCurrentFrame();
  if (f < s(at) || f > s(out) + 1) return null;
  const inH = interpolate(f, [s(M.une - 0.05), s(M.une + 0.3)], [0, 1], {...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1)});
  const inB = interpolate(f, [s(M.une2 - 0.05), s(M.une2 + 0.3)], [0, 1], {...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1)});
  const trait = ramp(f, M.algerie2 - 0.1, M.vous, Easing.bezier(0.45, 0, 0.2, 1));
  const sortie = ramp(f, M.vous - 0.3, M.vous - 0.12);
  const bascule = ramp(f, M.vous - 0.12, M.vous + 0.05);
  const t = interpolate(f, [s(at), s(out)], [0, 1], clamp);
  const half = H / 2;
  const lab = (txt: string, top: number, p: number) => (
    <div style={{position: 'absolute', left: 70, top, padding: '10px 26px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: NUIT, opacity: p, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: '0% 50%'}}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #16243A 0%, #1C4E7A 50%, #16243A 100%)'}}>
      {/* haut : notre équipe en Europe */}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: half + 60, overflow: 'hidden', transform: `translateY(${(inH - 1) * 500}px)`, WebkitMaskImage: 'linear-gradient(180deg, #000 72%, transparent 100%)', maskImage: 'linear-gradient(180deg, #000 72%, transparent 100%)'}}>
        <Img src={staticFile('img/s2-chez-vous.jpg')} style={{width: W, height: half + 60, objectFit: 'cover', objectPosition: '50% 60%', transform: `scale(${1.12 - 0.06 * t})`}} />
      </div>
      {/* bas : notre équipe en Algérie */}
      <div style={{position: 'absolute', left: 0, top: half - 60, width: W, height: half + 60, overflow: 'hidden', transform: `translateY(${(1 - inB) * 1000}px)`, WebkitMaskImage: 'linear-gradient(0deg, #000 72%, transparent 100%)', maskImage: 'linear-gradient(0deg, #000 72%, transparent 100%)'}}>
        <Img src={staticFile('img/entreprendre.jpg')} style={{width: W, height: half + 60, objectFit: 'cover', objectPosition: '50% 30%', transform: `scale(${1.1 - 0.05 * t})`}} />
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,16,28,0.55) 0%, rgba(10,16,28,0.05) 30%, rgba(10,16,28,0.35) 50%, rgba(10,16,28,0.05) 70%, rgba(10,16,28,0.5) 100%)'}} />
      {lab('📍 Notre équipe en Europe', 250, inH)}
      {lab('📍 Notre équipe en Algérie', 1600, inB)}
      {/* le trait d'union : ligne d'or qui traverse la Méditerranée */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <line x1={W / 2} y1={half - 470} x2={W / 2} y2={half - 470 + 200 * Math.min(1, trait * 2)} stroke={C.or} strokeWidth={12} strokeLinecap="round" />
        {trait > 0.5 && <line x1={W / 2} y1={half + 230} x2={W / 2} y2={half + 230 + 200 * Math.min(1, (trait - 0.5) * 2)} stroke={C.or} strokeWidth={12} strokeLinecap="round" />}
        {trait > 0 && <circle cx={W / 2} cy={half - 470} r={22} fill={C.orClair} />}
        {trait >= 1 && <circle cx={W / 2} cy={half + 430} r={22} fill={C.orClair} />}
      </svg>
      <div style={{position: 'absolute', top: half - 230, width: '100%', textAlign: 'center', opacity: 1 - sortie}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: 5, textTransform: 'uppercase', color: C.orClair, marginBottom: 14, filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.6))'}}><Word at={s(M.une - 0.1)}>Présents en Europe et en Algérie</Word></div>
        <div style={{...titre, fontSize: 82}}><Word at={s(M.une)}>Une équipe</Word></div>
        <div style={{...titre, fontSize: 82}}><Word at={s(M.une + 0.3)}>de chaque côté</Word></div>
        <div><Accent at={s(M.une2)} size={104} color={C.orClair} stroke="none">de la Méditerranée</Accent></div>
      </div>
      <div style={{position: 'absolute', top: half - 90, width: '100%', textAlign: 'center', opacity: bascule}}>
        <div style={{...titre, fontSize: 70}}>Vous restez</div>
        <div><Accent at={s(M.vous)} size={120} color={C.orClair} stroke="none">chez vous.</Accent></div>
      </div>
    </AbsoluteFill>
  );
};

export const PresentationDeux: React.FC<{couverture?: boolean}> = ({couverture = false}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: NUIT}}>
      {!couverture && <Audio src={staticFile('audio/presentation2-bande-son.wav')} />}
      {/* 1. Accroche : vous, en Europe ; un avion part vers l'Algérie */}
      <Plan src="img/europe.jpg" at={0} out={M.creer} zoom={[1.18, 1.05]} dx={[30, -40]} enter="fondu" focus="50% 40%" />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
        <div style={{...titre, fontSize: 104}}><Word at={couverture ? -30 : 0}>Votre projet</Word></div>
        <div style={{...titre, fontSize: 104}}><Word at={couverture ? -30 : s(M.votre + 0.1)}>en Algérie,</Word></div>
        <div><Accent at={couverture ? -30 : s(M.europe - 0.3)} size={118} color={C.orClair} stroke="none">depuis l’Europe ?</Accent></div>
      </div>
      {!couverture && <Avion at={M.europe - 0.2} y={1180} dur={1.1} />}
      {/* 2. Trois projets, une photo chacun */}
      <Plan src="img/t-creation.jpg" at={M.creer - 0.05} out={M.preparer} zoom={[1.2, 1.08]} dx={[0, -50]} />
      <Plan src="img/couchant.jpg" at={M.preparer - 0.05} out={M.acheter} zoom={[1.15, 1.05]} dx={[-30, 30]} />
      <Plan src="img/duo-cles.jpg" at={M.acheter - 0.05} out={M.une} zoom={[1.12, 1.24]} />
      {f >= s(M.creer - 0.05) && f < s(M.preparer - 0.05) && (
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
          <div style={{...titre, fontSize: 112}}><Word at={s(M.creer)}>Créer</Word></div>
          <div><Accent at={s(M.societe - 0.2)} size={128} color={C.orClair} stroke="none">votre société</Accent></div>
        </div>
      )}
      {f >= s(M.preparer - 0.05) && f < s(M.acheter - 0.05) && (
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
          <div style={{...titre, fontSize: 112}}><Word at={s(M.preparer)}>Préparer</Word></div>
          <div><Accent at={s(M.retour - 0.25)} size={128} color={C.orClair} stroke="none">votre retour</Accent></div>
        </div>
      )}
      {f >= s(M.acheter - 0.05) && f < s(M.une - 0.1) && (
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
          <div style={{...titre, fontSize: 112}}><Word at={s(M.acheter)}>Acheter</Word></div>
          <div><Accent at={s(M.bien - 0.25)} size={128} color={C.orClair} stroke="none">un bien</Accent></div>
        </div>
      )}
      {f >= s(M.creer - 0.05) && f < s(M.preparer - 0.05) && <Pastille at={M.creer} n="1" l="Création de société" />}
      {f >= s(M.preparer - 0.05) && f < s(M.acheter - 0.05) && <Pastille at={M.preparer} n="2" l="Retour définitif" />}
      {f >= s(M.acheter - 0.05) && f < s(M.une - 0.1) && <Pastille at={M.acheter} n="3" l="Achat immobilier" />}
      <Progres at={M.creer - 0.05} out={M.une - 0.1} />
      {/* 3. Deux rives reliées par le trait d'union */}
      <DeuxRives at={M.une - 0.1} out={FIN + 0.5} />
      <Particles at={s(M.vous - 0.1)} dur={s(1.0)} cx={W / 2} cy={H / 2} mode="out" n={70} spread={520} seed="p2" />
      {/* 4. Carte de fin */}
      {!couverture && <FinCarte theme="bleu" at={FIN} bouton="Écrivez-nous PROJET en message privé" partage="Envoyez-la à un proche qui a un projet en Algérie" />}
    </AbsoluteFill>
  );
};
