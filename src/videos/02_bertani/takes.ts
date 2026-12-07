// CAMERA — Bertani (02_bertani), per references/03_CAMERA_GRAMMAR.md:
// one take per shot (13 takes); inside a take the camera TRAVELS between subjects
// (push-in default 53%, arc/pull-back to reveal), never a hard cut mid-shot.
// Every key pushes or arcs (camera never still); keys land ON narration words.
// Framing: leads MS/MCU (50-70% of frame height); FS/WS only for the village
// and the closing pull-back. ASL ≈ 4.7 s (61.2 s / 13 shots).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  plaqueHook: [[-2.2, 1.15, 5.2], 1.2],
  plaqueYangtze: [[3.2, 1.15, 4.2], 1.2],
  plaqueClose: [[0, 1.15, 2.5], 1.2],
  pen: [[-6, 0.8, 9], [2.5, 1, 2]],
  granary: [[1.5, 2, -2.5], 2],
  mortar: [[3, 0.3, 8], 0.5],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'dusk hook: she buries food on purpose — FS on her + the plaque, then MCU on her face', keys: [
    K(R.hook, ['youngwoman', 'prop:plaqueHook'], 'FS', 10, 6, 42, {push: 1.05}),
    K(T('hook', 'tanah'), 'youngwoman', 'MCU', -10, 4, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.08})]},
  {name: 'hunt', why: 'two hunters walk home empty-handed — follow them, land on the tired lead', keys: [
    K(R.hunt, ['man', 'youngman'], 'FS', 15, 6, 42, {push: 1.04}),
    K(T('hunt', 'kosong'), 'man', 'MS', -15, 5, 40, {move: 'arc', dur: 0.9, push: 1.07})]},
  {name: 'sow', why: 'close-up sowing: hands scatter seed — MCU, push to the arms on the scatter word', keys: [
    K(R.sow, 'youngwoman', 'MCU', 5, 8, 38, {push: 1.05}),
    K(T('sow', 'menaburnya'), 'arms:youngwoman', 'CU', 0, 10, 36, {push: 1.06}),
    K(T('sow', 'Ditanam'), 'youngwoman', 'MS', -12, 5, 40, {move: 'arc', dur: 0.8, push: 1.04})]},
  {name: 'laugh', why: 'the village laughs — wide on the three laughers, arc to her face on the insult', keys: [
    // v2 (2026-12-07): Rule 26 laugh was the worst shot (motion 4.7, still 31%) — the FS
    // lasted ~3.2 s with tiny far-away laughers. Now the FS pushes + arcs harder and the
    // CU on her starts at 'mengubur' (~1.3 s in) instead of 'gila'.
    K(R.laugh, ['shopper', 'shopper2', 'goldman'], 'FS', 0, 6, 44, {push: 1.08}),
    K(T('laugh', 'mengubur'), 'youngwoman', 'MCU', 0, 4, 38, {move: 'arc', dur: 0.8, push: 1.05})]},
  {name: 'wait', why: 'days pass, nothing grows — slow creep on her, sun sweeps (time-lapse)', keys: [
    // v2: Rule 26 wait was 5.9 — camera barely moved on a mostly-still subject. Stronger push + arc.
    K(R.wait, 'youngwoman', 'MS', -10, 8, 42, {move: 'arc', dur: 1.0, push: 1.08}),
    K(T('wait', 'Sebulan'), 'youngwoman', 'MCU', 10, 6, 38, {move: 'arc', dur: 1.0, push: 1.07})]},
  {name: 'sprout', why: 'one shoot, then ten, then the whole field — pull back to reveal the field', keys: [
    K(R.sprout, 'youngwoman', 'MS', 0, 10, 40, {push: 1.05}),
    K(T('sprout', 'sepuluh'), 'youngwoman', 'MCU', -8, 6, 38, {move: 'arc', dur: 0.8, push: 1.05}),
    K(T('sprout', 'ladang'), 'youngwoman', 'FS', 15, 10, 44, {move: 'pullpush', dur: 1.0, push: 0.95})]},
  {name: 'turn', why: 'the turn: green field, she stands in it — wide, then MS on her alone (a 3-person MS framed everyone tiny)', keys: [
    K(R.turn, 'youngwoman', 'FS', 0, 8, 44, {push: 1.08}),
    K(T('turn', 'menunggu'), 'youngwoman', 'MS', -12, 6, 40, {move: 'arc', dur: 0.9, push: 1.05})]},
  {name: 'harvest', why: 'cut, thresh, store — travel man -> sower -> baker at the pots', keys: [
    K(R.harvest, 'man', 'MS', 20, 6, 40, {push: 1.05}),
    K(T('harvest', 'ditumbuk'), 'youngwoman', 'MS', -18, 6, 40, {move: 'arc', dur: 0.8, push: 1.04}),
    K(T('harvest', 'gerabah'), 'baker', 'MCU', 10, 4, 38, {move: 'arc', dur: 0.8, push: 1.05})]},
  {name: 'herd', why: 'herding to the pen — follow the rancher, pan to the pen', keys: [
    K(R.herd, 'rancher', 'MS', 25, 6, 40, {push: 1.05}),
    K(T('herd', 'kandang'), ['rancher', 'kid'], 'FS', -10, 8, 44, {move: 'pan', dur: 1.0, push: 1.03})]},
  {name: 'yangtze', why: 'muddy Yangtze paddy — MS on the rice farmer, close on the planting hands', keys: [
    K(R.yangtze, 'baker', 'MS', 10, 8, 40, {push: 1.08}),
    K(T('yangtze', 'lumpur'), 'baker', 'MCU', -10, 6, 38, {move: 'arc', dur: 0.9, push: 1.06})]},
  {name: 'village', why: 'the village grows — three subjects, travel craftsman -> leader -> children', keys: [
    // v2: Rule 26 village was 5.9 (still 5%) — the FS lasted ~4.2 s. Now it arcs harder
    // and the MS on the preacher starts at 'membesar' (~3.1 s in) instead of 'pemimpin'.
    K(R.village, ['mechanic', 'preacher'], 'FS', 0, 8, 44, {move: 'arc', dur: 1.0, push: 1.08}),
    K(T('village', 'membesar'), 'preacher', 'MS', 12, 5, 40, {move: 'arc', dur: 0.9, push: 1.05}),
    K(T('village', 'dimulai'), ['teacher', 'kid', 'paperboy'], 'FS', -15, 8, 42, {move: 'pan', dur: 1.0, push: 1.04})]},
  {name: 'price', why: 'dawn to dark, bent over — low angle on the tired walk, sun sweeps', keys: [
    K(R.price, 'man', 'MS', 20, 4, 40, {push: 1.04}),
    K(T('price', 'gelap'), 'man', 'MCU', -15, 5, 38, {move: 'arc', dur: 1.0, push: 1.05})]},
  {name: 'close', why: 'a handful of grain — CU on the lead man alone (a 2-person CU framed both small), then a long pull-back to village + golden field', keys: [
    K(R.close, 'man', 'CU', 0, 6, 36, {push: 1.06}),
    K(T('close', 'berawal'), ['man', 'youngwoman'], 'FS', 0, 10, 44, {move: 'pullpush', dur: 1.2, push: 0.9})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
