// Vidéo du dimanche 27/12/2026 : « Acheter en Algérie : la preuve de l'origine des fonds avant le virement ».
// Duo Game Boy, voix enregistrées par Amine ; rôles inversés (demande du 15/12) : la femme demande, l'homme répond.
// Sources : check-lists Pack 6 et Pack 8 (justificatifs d'origine des fonds réunis avant tout rendez-vous bancaire ;
// dossier incomplet = rendez-vous reporté ; origine : salaire, vente, héritage, activité). Aucun seuil ni sanction cité.
import React from 'react';
import {AbsoluteFill, Audio, random, staticFile, useCurrentFrame} from 'remotion';
import {OF as d} from './of_data';
import {Board, Bloc, Carte, CarteMed, Estrade, eyebrow, FinCarte, Fond, Impact, NUIT, Panneau, PH, Pop, PW, ramp, seg, SOL, Tampon, TERRE, TH, VERT, W, big, win} from './duoedu';
import {Chibi, ChibiPose, Mouth} from './chibi';
import {Accent, Particles, s, SANS, Word} from './kit';
import {MAP} from './map_med';

export const OF_DUREE = d.duree;
const th = 'or' as const; // fond or (demande d'Amine du 15/12)
const m = d.m;
const F1 = seg(d, 'F1'), H2 = seg(d, 'H2'), F3 = seg(d, 'F3'), H4 = seg(d, 'H4'), F5 = seg(d, 'F5'), H6 = seg(d, 'H6');

const mouthOf = (v: number, f: number): Mouth => (v < 0.12 ? (v > 0 ? 'ferme' : 'sourire') : v < 0.42 ? 'e' : Math.floor(f / 3) % 2 ? 'a' : 'o');
const blinkAt = (f: number, seed: string, period: number) => {
  const k = Math.floor(f / period);
  const st = k * period + Math.floor(random(seed + k) * (period - 8));
  return f >= st && f < st + 4 ? 1 : 0;
};

const Personnages: React.FC = () => {
  const f = useCurrentFrame();
  const hv = d.mh[f] ?? 0, fv = d.mf[f] ?? 0;
  const talk = (k: number, v: number) => 22 + 26 * Math.abs(k ? Math.cos(f / 6) : Math.sin(f / 6)) * (v > 0.3 ? 1 : 0.35);
  const breathe = (k: number) => Math.sin(f / 14 + k) * 3;
  const entree = ramp(f, 0, 0.35);
  const hop = (a: number, h = 70) => (win(f, a, a + 0.45) ? Math.sin(((f - s(a)) / s(0.45)) * Math.PI) * h : 0);
  const fin = win(f, H6.s, 99);
  // femme : inquiète (comment ?), surprise (sinon ?), soulagée (je prépare avant !)
  const fPose: ChibiPose = {
    sticker: true,
    mouth: mouthOf(fv, f),
    blink: blinkAt(f, 'off', 100),
    brow: win(f, F1.s, F1.e + 0.2) ? -1 : win(f, F3.s, F3.e + 0.2) ? 1 : 0,
    lookX: win(f, H2.s, H2.e) || win(f, H4.s, H4.e) ? -0.85 : -0.1,
    lookY: win(f, F1.s, F1.e) ? 0.4 : 0,
    armL: win(f, F1.s, F1.e) ? talk(0, fv) : win(f, F5.s, F5.e + 0.2) ? 140 * ramp(f, F5.s, F5.s + 0.2) : fin ? 140 : 0,
    armR: win(f, F1.s, F1.e) ? talk(1, fv) : win(f, F3.s, F3.e) ? 75 : win(f, F5.s, F5.e + 0.2) ? 140 * ramp(f, F5.s, F5.s + 0.2) : fin ? 140 : 0,
    tilt: win(f, F3.s, F3.e + 0.2) ? 8 : Math.sin(f / 3 + 1) * 3 * fv,
    squash: win(f, F3.s, F3.s + 0.4) ? 0.4 * Math.exp(-(f - s(F3.s)) / 4) : 0,
    fx: win(f, F1.s + 0.8, F1.e + 0.2) ? 'sueur' : win(f, F3.s, F3.e + 0.25) ? 'question' : win(f, F5.s + 0.3, F5.e + 0.3) ? 'etoiles' : undefined,
    fxT: win(f, F3.s, F3.e + 0.25) ? ramp(f, F3.s, F3.s + 0.3) : (f % 50) / 50,
    bounce: hop(F5.s, 80) + (fin ? Math.abs(Math.sin((f - s(H6.s)) / 4 + 1)) * 30 : 0) + breathe(2),
  };
  // homme : confiant, il explique (désigne le panneau), sérieux sur le rendez-vous reporté, enjoué à la fin
  const hPose: ChibiPose = {
    sticker: true,
    mouth: mouthOf(hv, f),
    blink: blinkAt(f, 'ofh', 88),
    brow: win(f, H4.s, H4.e) ? -1 : win(f, H2.s, H2.s + 0.6) ? 1 : 0,
    lookX: win(f, F1.s, F1.e) || win(f, F3.s, F3.e) || win(f, F5.s, F5.e) ? 0.85 : 0.1,
    lookY: win(f, H2.s + 1, H2.e) ? -0.5 : 0,
    armL: win(f, H2.s, H2.e) ? talk(0, hv) : win(f, H4.s, H4.e) ? 60 : fin ? 150 : 0,
    armR: win(f, H2.s, H2.s + 0.9) ? 125 : win(f, H2.s + 0.9, H2.e) ? 110 : win(f, H4.s, H4.e) ? talk(1, hv) : fin ? 150 : 0,
    tilt: win(f, H4.s, H4.e) ? -4 : Math.sin(f / 3) * 3 * hv,
    fx: win(f, H2.s, H2.s + 0.8) ? 'exclam' : fin && f < s(d.duree - 0.3) ? 'etoiles' : undefined,
    fxT: win(f, H2.s, H2.s + 0.8) ? ramp(f, H2.s, H2.s + 0.3) : ((f + 25) % 50) / 50,
    bounce: hop(H2.s, 50) + (fin ? Math.abs(Math.sin((f - s(H6.s)) / 4)) * 40 : 0) + breathe(0),
  };
  const dy = (1 - entree) * 260;
  return (
    <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
      <Chibi kind="homme" x={225} y={SOL + dy} scale={0.8} pose={hPose} />
      <Chibi kind="femme" x={855} y={SOL + dy} scale={0.8} pose={fPose} />
    </svg>
  );
};

const Virement: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 20px', borderRadius: 999, background: '#F2DDA2', border: `4px solid ${NUIT}`, boxShadow: `0 6px 0 ${NUIT}`, whiteSpace: 'nowrap'}}>
    <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: NUIT}}>€ → DA</span>
  </div>
);

export const OrigineFonds: React.FC<{couverture?: boolean}> = ({couverture = false}) => {
  const f = useCurrentFrame();
  const t = (x: number) => s(x);
  const A = MAP.villes.paris as [number, number], B = MAP.villes.alger as [number, number];
  const shake = f >= t(m.h4_reporte) && f < t(m.h4_reporte + 0.3) ? Math.sin(f * 3) * 8 : 0;
  return (
    <AbsoluteFill style={{background: NUIT, transform: `translateX(${shake}px)`}}>
      {!couverture && <Audio src={staticFile('audio/origine-fonds-bande-son.wav')} />}
      <Fond theme={th} />
      {/* F1 : le bien en Algérie, la question */}
      <Panneau theme={th} at={0} out={H2.s - 0.1} slides={[
        {at: 0, src: 'img/t-immobilier.jpg', l: "J'achète en Algérie"},
        {at: m.f1_comment - 0.1, src: 'img/t-immobilier.jpg', l: "L'argent, comment ?", mark: 'q'},
      ]} />
      {/* H2 : le virement Europe → Algérie */}
      <CarteMed theme={th} at={H2.s - 0.05} out={m.h2_avant - 0.1} from={A} to={B} labelFrom="Europe" labelTo="Algérie"
        draw={[H2.s, m.h2_virement + 0.3]} travel={[m.h2_virement, m.h2_avant - 0.15]} mobile={<Virement />} />
      {/* H2 fin + F3 : la preuve avant le virement */}
      <Board at={m.h2_avant} out={H4.s - 0.08} h={500}>
        <Pop at={m.h2_avant + 0.05} x={450} y={190}>
          <div style={{width: 720, padding: '26px 30px', borderRadius: 22, background: '#FFFFFF', border: `5px solid ${NUIT}`, boxShadow: `0 10px 0 ${NUIT}`, textAlign: 'center'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: '#8C6418', textTransform: 'uppercase'}}>Avant le virement</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: NUIT, marginTop: 8, lineHeight: 1.1}}>Preuve de l’origine des fonds</div>
          </div>
        </Pop>
        <Tampon at={m.h2_fonds + 0.05} until={H4.s - 0.08} x={450} y={400} txt="D’ABORD" color={VERT} rot={-6} />
      </Board>
      {/* H4 : dossier incomplet = rendez-vous reporté */}
      <Board at={H4.s} out={F5.s - 0.08} h={500}>
        <Pop at={m.h4_rdv - 0.1} x={450} y={170}>
          <div style={{width: 720, padding: '24px 30px', borderRadius: 22, background: '#FFFFFF', border: `5px solid ${NUIT}`, boxShadow: `0 10px 0 ${NUIT}`, textAlign: 'center'}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, letterSpacing: 4, color: '#8C6418', textTransform: 'uppercase'}}>Dossier incomplet</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: NUIT, marginTop: 8}}>Rendez-vous à la banque</div>
          </div>
        </Pop>
        <Tampon at={m.h4_reporte} until={F5.s - 0.08} x={450} y={390} txt="REPORTÉ" color={TERRE} rot={-8} size={72} />
      </Board>
      {/* F5 : les justificatifs prêts avant */}
      <Board at={F5.s} out={d.fin} h={500}>
        <div style={{position: 'absolute', top: 34, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: 4, color: '#8C6418', textTransform: 'uppercase'}}>Justificatifs, selon l’origine</div>
      </Board>
      <Carte k="doc" l="Salaire" at={m.f5_prepare} out={d.fin} x={W / 2} y={675} r={-2} mark="ok" markAt={m.f5_justificatifs} />
      <Carte k="doc" l="Vente d’un bien" at={m.f5_prepare + 0.2} out={d.fin} x={W / 2} y={790} r={1.5} mark="ok" markAt={m.f5_justificatifs + 0.2} />
      <Carte k="doc" l="Héritage" at={m.f5_prepare + 0.4} out={d.fin} x={W / 2} y={905} r={-1} mark="ok" markAt={m.f5_justificatifs + 0.4} />
      <Estrade theme={th} />
      {/* textes du haut, dès 0,0 s */}
      <Bloc at={0} out={H2.s - 0.06}>
        <div style={{...big(th), fontSize: 86}}><Word at={0}>J’achète en Algérie…</Word></div>
        <div><Accent at={t(m.f1_envoie - 0.2)} size={104} color={TH[th].accent} stroke="none">l’argent, comment ?</Accent></div>
      </Bloc>
      <Bloc at={H2.s} out={m.h2_avant - 0.06}>
        <div style={{...big(th), fontSize: 100}}><Word at={t(H2.s)}>Par</Word></div>
        <div><Accent at={t(m.h2_virement - 0.15)} size={130} color={TH[th].accent} stroke="none">virement.</Accent></div>
      </Bloc>
      <Bloc at={m.h2_avant} out={F3.s - 0.06}>
        <div style={eyebrow(th)}><Word at={t(m.h2_avant)}>Mais avant :</Word></div>
        <div style={{...big(th), fontSize: 84, marginTop: 12}}><Word at={t(m.h2_preuve - 0.15)}>la preuve de</Word></div>
        <div><Accent at={t(m.h2_origine - 0.15)} size={104} color={TH[th].accent} stroke="none">l’origine des fonds.</Accent></div>
      </Bloc>
      <Impact theme={th} at={F3.s} out={H4.s - 0.06} l1="SINON ?" />
      <Bloc at={H4.s} out={F5.s - 0.06}>
        <div style={{...big(th), fontSize: 76}}><Word at={t(m.h4_rdv - 0.2)}>Le rendez-vous à la banque</Word></div>
        <div><Accent at={t(m.h4_reporte - 0.15)} size={120} color={TH[th].alerte} stroke="none">est reporté.</Accent></div>
      </Bloc>
      <Bloc at={F5.s} out={d.fin}>
        <div style={{...big(th), fontSize: 90}}><Word at={t(F5.s)}>Je prépare</Word></div>
        <div><Accent at={t(m.f5_justificatifs - 0.2)} size={104} color={TH[th].accent} stroke="none">mes justificatifs avant !</Accent></div>
      </Bloc>
      <Personnages />
      <Particles at={t(m.f5_avant)} dur={s(1.0)} cx={540} cy={850} mode="out" n={80} spread={600} seed="of" />
      {!couverture && <FinCarte theme={th} at={d.fin} bouton="Écrivez-nous ACHAT en message privé" partage="Envoyez-la à un proche qui achète en Algérie" />}
    </AbsoluteFill>
  );
};
