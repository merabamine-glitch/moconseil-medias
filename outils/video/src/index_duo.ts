// Point d'entrée léger pour rendre les duos éducatifs sans les autres compositions (photos.ts non versionné).
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {DuoEdu1Court, DUREE_COURT} from './duo3_v1';
import {DuoEdu1Fun, DUREE_FUN} from './duo1_fun';
const RootDuo: React.FC = () => React.createElement(React.Fragment, null,
  React.createElement(Composition, {id: 'DuoEdu1Court', component: DuoEdu1Court, durationInFrames: Math.round(DUREE_COURT * 30), fps: 30, width: 1080, height: 1920}),
  React.createElement(Composition, {id: 'DuoEdu1Fun', component: DuoEdu1Fun, durationInFrames: Math.round(DUREE_FUN * 30), fps: 30, width: 1080, height: 1920}));
registerRoot(RootDuo);
