// Point d'entrée léger pour rendre les duos éducatifs sans les autres compositions (photos.ts non versionné).
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {DuoEdu1Court, DUREE_COURT} from './duo3_v1';
const RootDuo: React.FC = () => React.createElement(Composition, {id: 'DuoEdu1Court', component: DuoEdu1Court, durationInFrames: Math.round(DUREE_COURT * 30), fps: 30, width: 1080, height: 1920});
registerRoot(RootDuo);
