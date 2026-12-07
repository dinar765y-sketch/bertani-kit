// SET — Bertani (02_bertani): the farm kit renders the world; the grocery/downtown
// kits are NOT used here. Voice = the measured gTTS track (public/bertani/vo_track.mp3).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useFarmMats, FarmSet, type FarmMats} from '../../engine/kits/farm/field';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bertani/vo_track.mp3', bed: null};
export const useSetData = () => useFarmMats();
type P = {d: FarmMats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st}) => (<>
  <FarmSet m={d} f={f} st={st} />
</>);
export const SetAfter: React.FC<P> = () => null;
