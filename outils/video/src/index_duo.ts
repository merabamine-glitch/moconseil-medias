// Point d'entrée léger pour rendre les duos éducatifs sans les autres compositions (photos.ts non versionné).
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {DuoEdu1Court, DUREE_COURT} from './duo3_v1';
import {DuoEdu1Fun, DUREE_FUN} from './duo1_fun';
import {PresentationDeux, P2_DUREE} from './presentation2';
import {PresentationTrois, P3_DUREE} from './presentation3';
import {OrigineFonds, OF_DUREE} from './origine_fonds';
const RootDuo: React.FC = () => React.createElement(React.Fragment, null,
  React.createElement(Composition, {id: 'DuoEdu1Court', component: DuoEdu1Court, durationInFrames: Math.round(DUREE_COURT * 30), fps: 30, width: 1080, height: 1920}),
  React.createElement(Composition, {id: 'DuoEdu1Fun', component: DuoEdu1Fun, durationInFrames: Math.round(DUREE_FUN * 30), fps: 30, width: 1080, height: 1920}),
  React.createElement(Composition, {id: 'PresentationDeux', component: PresentationDeux, durationInFrames: Math.round(P2_DUREE * 30), fps: 30, width: 1080, height: 1920}),
  React.createElement(Composition, {id: 'PresentationTrois', component: PresentationTrois, durationInFrames: Math.round(P3_DUREE * 30), fps: 30, width: 1080, height: 1920}),
  React.createElement(Composition, {id: 'PresentationTroisCouv', component: PresentationTrois, durationInFrames: 60, fps: 30, width: 1080, height: 1920, defaultProps: {couverture: true}}),
  React.createElement(Composition, {id: 'OrigineFonds', component: OrigineFonds, durationInFrames: Math.round(OF_DUREE * 30), fps: 30, width: 1080, height: 1920}),
  React.createElement(Composition, {id: 'OrigineFondsCouv', component: OrigineFonds, durationInFrames: 60, fps: 30, width: 1080, height: 1920, defaultProps: {couverture: true}}));
registerRoot(RootDuo);
