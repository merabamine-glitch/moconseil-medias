// Vidéo de présentation v3 (dimanche 20/12/2026, demande d'Amine du 15/12) : duo Game Boy dès la première image,
// voix enregistrées par Amine (prise unique découpée par voix/presentation3/build_pres3.py).
// Message imposé : « Nous sommes présents en Europe et en Algérie » (dit) + « Une équipe en Europe, une équipe en Algérie » (écrit).
import React from 'react';
import {AbsoluteFill, Audio, random, staticFile, useCurrentFrame} from 'remotion';
import {P3 as d} from './pres3_data';
import {Bloc, CarteMed, Estrade, eyebrow, FinCarte, Fond, NUIT, Panneau, Pastille, PH, Pop, PW, ramp, seg, SOL, TH, W, big, win} from './duoedu';
import {Chibi, ChibiPose, Mouth} from './chibi';
import {Accent, Particles, s, SANS, Word} from './kit';
import {MAP} from './map_med';

export const P3_DUREE = d.duree;
export const P3_FIN = d.fin;
const th = 'bleu' as const;
const m = d.m;
const F1 = seg(d, 'F1'), H2 = seg(d, 'H2'), F3 = seg(d, 'F3'), H4 = seg(d, 'H4'), F5 = seg(d, 'F5'), H6 = seg(d, 'H6'), F7 = seg(d, 'F7'), H8 = seg(d, 'H8');

const mouthOf = (v: number, f: number): Mouth => (v < 0.12 ? (v > 0 ? 'ferme' : 'sourire') : v < 0.42 ? 'e' : Math.floor(f / 3) % 2 ? 'a' : 'o');
const blinkAt = (f: number, seed: string, period: number) => {
  const k = Math.floor(f / period);
  const st = k * period + Math.floor(random(seed + k) * (period - 8));
  return f >= st && f < st + 4 ? 1 : 0;
};

/* les deux personnages sont sur scène dès la première image ; chacun joue l'émotion de sa réplique */
const Personnages: React.FC = () => {
  const f = useCurrentFrame();
  const hv = d.mh[f] ?? 0, fv = d.mf[f] ?? 0;
  const talk = (k: number, v: number) => 22 + 26 * Math.abs(k ? Math.cos(f / 6) : Math.sin(f / 6)) * (v > 0.3 ? 1 : 0.35);
  const breathe = (k: number) => Math.sin(f / 14 + k) * 3;
  const entree = ramp(f, 0, 0.35);
  const hop = (a: number) => (win(f, a, a + 0.45) ? Math.sin(((f - s(a)) / s(0.45)) * Math.PI) * 70 : 0);
  // homme : excité (société), confiant (bien), fier (Méditerranée), très excité (fin)
  const hPose: ChibiPose = {
    sticker: true,
    mouth: mouthOf(hv, f),
    blink: blinkAt(f, 'p3h', 88),
    brow: win(f, F1.s, F1.e) ? 1 : win(f, H2.s, H2.e) || win(f, H6.s, H6.e) ? 1 : 0,
    lookX: win(f, F1.s, F1.e) || win(f, F3.s, F3.e) || win(f, F5.s, F5.e) || win(f, F7.s, F7.e) ? 0.8 : 0.1,
    lookY: 0,
    armL: win(f, H2.s, H2.e + 0.1) ? 150 * ramp(f, H2.s, H2.s + 0.2) : win(f, H4.s, H4.e) ? talk(0, hv) : win(f, H6.s, H6.e + 0.1) ? 140 : win(f, H8.s, 99) ? 150 : 0,
    armR: win(f, H2.s, H2.e + 0.1) ? 150 * ramp(f, H2.s, H2.s + 0.2) : win(f, H4.s, H4.e) ? 120 : win(f, H6.s, H6.e + 0.1) ? 140 : win(f, H8.s, 99) ? 150 : 0,
    tilt: win(f, F1.s, F1.e) ? -5 : Math.sin(f / 3) * 3 * hv,
    fx: win(f, H2.s, H2.e) || win(f, H6.s + 0.3, H6.e + 0.2) ? 'etoiles' : undefined,
    fxT: (f % 50) / 50,
    bounce: hop(H2.s) + hop(H6.s) + (win(f, H8.s, 99) ? Math.abs(Math.sin((f - s(H8.s)) / 4)) * 40 : 0) + breathe(0),
  };
  // femme : curieuse (projet ?), joyeuse (retour), chaleureuse (présents, chez vous)
  const fPose: ChibiPose = {
    sticker: true,
    mouth: mouthOf(fv, f),
    blink: blinkAt(f, 'p3f', 100),
    brow: win(f, F1.s, F1.e) ? 1 : 0,
    lookX: win(f, H2.s, H2.e) || win(f, H4.s, H4.e) || win(f, H6.s, H6.e) ? -0.8 : -0.1,
    lookY: win(f, F1.s, F1.e) ? 0.3 : 0,
    armR: win(f, F1.s, F1.e) ? 70 : win(f, F3.s, F3.e) ? 120 + 22 * Math.sin(f / 2.5) : win(f, F5.s, F5.e) ? 95 : win(f, F7.s, F7.e) ? talk(1, fv) : win(f, H8.s, 99) ? 140 : 0,
    armL: win(f, F5.s, F5.e) ? 95 : win(f, F7.s, F7.e) ? 60 : win(f, H8.s, 99) ? 140 : 0,
    tilt: win(f, F1.s, F1.e) ? 7 : win(f, F7.s, F7.e) ? 4 : Math.sin(f / 3 + 1) * 3 * fv,
    fx: win(f, F1.s + 0.6, F1.e + 0.1) ? 'question' : win(f, F7.s + 0.2, F7.e) ? 'coeurs' : win(f, F3.s, F3.e) ? 'etoiles' : undefined,
    fxT: win(f, F1.s + 0.6, F1.e + 0.1) ? ramp(f, F1.s + 0.6, F1.s + 0.9) : ((f + 25) % 50) / 50,
    bounce: hop(F3.s) + (win(f, H8.s, 99) ? Math.abs(Math.sin((f - s(H8.s)) / 4 + 1)) * 30 : 0) + breathe(2),
  };
  const dy = (1 - entree) * 260;
  return (
    <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
      <Chibi kind="homme" x={225} y={SOL + dy} scale={0.8} pose={hPose} />
      <Chibi kind="femme" x={855} y={SOL + dy} scale={0.8} pose={fPose} />
    </svg>
  );
};

const Badge: React.FC<{l: string}> = ({l}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 22px 8px 10px', borderRadius: 999, background: '#FFFFFF', border: `4px solid ${NUIT}`, boxShadow: `0 6px 0 ${NUIT}`, whiteSpace: 'nowrap'}}>
    <Pastille ok size={44} /><span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: NUIT}}>{l}</span>
  </div>
);

export const PresentationTrois: React.FC<{couverture?: boolean}> = ({couverture = false}) => {
  const t = (x: number) => s(x);
  const A = MAP.villes.paris as [number, number], B = MAP.villes.alger as [number, number];
  return (
    <AbsoluteFill style={{background: NUIT}}>
      {!couverture && <Audio src={staticFile('audio/presentation3-bande-son.wav')} />}
      <Fond theme={th} />
      {/* photos : le projet, puis les trois services */}
      <Panneau theme={th} at={0} out={F5.s - 0.12} slides={[
        {at: 0, src: 'img/s2-algerie-pont.jpg', l: 'Votre projet en Algérie'},
        {at: m.f1_europe - 0.05, src: 'img/europe.jpg', l: "Depuis l'Europe ?"},
        {at: H2.s, src: 'img/t-creation.jpg', l: 'Créer votre société'},
        {at: F3.s, src: 'img/couchant.jpg', l: 'Préparer votre retour'},
        {at: H4.s, src: 'img/duo-cles.jpg', l: 'Acheter un bien'},
      ]} />
      {/* Europe et Algérie : une équipe de chaque côté de la Méditerranée */}
      <CarteMed theme={th} at={F5.s - 0.08} out={F7.s - 0.12} from={A} to={B} labelFrom="Europe" labelTo="Algérie" draw={[m.f5_europe, m.f5_algerie + 0.2]}>
        <Pop at={m.h6_equipe - 0.1} x={PW / 2 + 225} y={70}><Badge l="Une équipe en Europe" /></Pop>
        <Pop at={m.h6_chaque} x={PW / 2 + 225} y={PH - 70}><Badge l="Une équipe en Algérie" /></Pop>
      </CarteMed>
      <Panneau theme={th} at={F7.s - 0.05} out={d.fin} slides={[{at: F7.s - 0.05, src: 'img/s2-chez-vous.jpg', l: 'Vous restez chez vous'}]} />
      <Estrade theme={th} />
      {/* textes du haut, dès 0,0 s */}
      <Bloc at={0} out={H2.s - 0.06}>
        <div style={{...big(th), fontSize: 84}}><Word at={0}>Votre projet en Algérie…</Word></div>
        <div><Accent at={t(m.f1_europe - 0.2)} size={118} color={TH[th].accent} stroke="none">depuis l’Europe ?</Accent></div>
      </Bloc>
      <Bloc at={H2.s} out={F3.s - 0.04}>
        <div style={{...big(th), fontSize: 100}}><Word at={t(H2.s)}>Créer</Word></div>
        <div><Accent at={t(H2.s + 0.1)} size={124} color={TH[th].accent} stroke="none">votre société !</Accent></div>
      </Bloc>
      <Bloc at={F3.s} out={H4.s - 0.04}>
        <div style={{...big(th), fontSize: 100}}><Word at={t(F3.s)}>Préparer</Word></div>
        <div><Accent at={t(F3.s + 0.1)} size={124} color={TH[th].accent} stroke="none">votre retour.</Accent></div>
      </Bloc>
      <Bloc at={H4.s} out={F5.s - 0.06}>
        <div style={{...big(th), fontSize: 100}}><Word at={t(H4.s)}>Acheter</Word></div>
        <div><Accent at={t(H4.s + 0.1)} size={124} color={TH[th].accent} stroke="none">un bien !</Accent></div>
      </Bloc>
      <Bloc at={F5.s} out={H6.s - 0.06}>
        <div style={{...big(th), fontSize: 84}}><Word at={t(F5.s)}>Nous sommes présents</Word></div>
        <div><Accent at={t(m.f5_europe - 0.25)} size={104} color={TH[th].accent} stroke="none">en Europe et en Algérie.</Accent></div>
      </Bloc>
      <Bloc at={H6.s} out={F7.s - 0.06} y={120}>
        <div style={eyebrow(th)}><Word at={t(H6.s)}>De chaque côté de la Méditerranée</Word></div>
        <div style={{...big(th), fontSize: 86, marginTop: 14}}><Word at={t(m.h6_equipe - 0.1)}>Une équipe en Europe,</Word></div>
        <div><Accent at={t(m.h6_chaque - 0.1)} size={104} color={TH[th].accent} stroke="none">une équipe en Algérie.</Accent></div>
      </Bloc>
      <Bloc at={F7.s} out={d.fin}>
        <div style={{...big(th), fontSize: 92}}><Word at={t(F7.s)}>Restez chez vous,</Word></div>
        <div><Accent at={t(m.f7_gerons - 0.35)} size={108} color={TH[th].accent} stroke="none">nous gérons le reste.</Accent></div>
      </Bloc>
      <Personnages />
      <Particles at={t(m.h6_med - 0.2)} dur={s(1.1)} cx={540} cy={760} mode="out" n={80} spread={600} seed="p3" />
      {!couverture && <FinCarte theme={th} at={d.fin} bouton="Écrivez-nous PROJET en message privé" partage="Envoyez-la à un proche qui a un projet en Algérie" />}
    </AbsoluteFill>
  );
};
