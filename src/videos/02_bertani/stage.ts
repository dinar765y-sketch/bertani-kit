// STAGING — Bertani (02_bertani): who / what is where per frame.
// CAST (kit library, 20 characters — white ball heads, dark ink outlines):
//   sower (lead woman)  : youngwoman — wavy hair, teal dress, NO hat (hat-free close-up lead)
//   hunter (lead man)   : man — flat cap, overalls, big arms, mustache, square jaw (strong worker)
//   laughing villagers : shopper (orange cloche), shopper2 (grey fedora), goldman (fedora+glasses)
//   herder              : rancher — wide tan hat, vest, mustache (a herder's hat, for once correct)
//   rice farmer (Yangtze): baker — wavy hair, pink dress, apron (distinct face from the sower)
//   village workers    : mechanic (tukang), preacher (pemimpin, stern), teacher, oldman, grandma
//   kids                : kid, paperboy
// Actions are the rig's own vocabulary (idle/walk/talk/push/point/slump/cheer/present/tired/tiredWalk/...).
// No dig/pour/scatter exists in the rig — composed instead: sowing = present (open hands),
// digging/cutting = push (forward-down swing), planting = slump+push, carrying = walk + basket.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const extra: string[] = [];
  switch (s.name) {
    case 'hook':   // dusk: she buries food in the ground — on purpose
      P.push({who: 'youngwoman', p: [0, 0, 7.5], ...seq(lf, [[0, 'slump', 'worried'], [40, 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'hunt': { // hunters come home empty-handed (paths stay clear of the pen at x -8..-4, z 7.5..10.5)
      const [x1, z1] = pathAt([[0, -6, 11.5], [142, 1.5, 8.5]], lf);
      const [x2, z2] = pathAt([[0, -7.2, 12], [142, 0.2, 9.2]], lf);
      P.push({who: 'man', p: [x1, 0, z1], act: 'walk', expr: 'tired'});
      P.push({who: 'youngman', p: [x2, 0, z2], act: 'walk', expr: 'tired'});
      break; }
    case 'sow':    // close-up: hands scatter wild wheat seed
      P.push({who: 'youngwoman', p: [0, 0, 7.5], ...seq(lf, [[0, 'present', 'neutral'], [50, 'walk', 'happy'], [100, 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'laugh':  // the village laughs at her
      P.push({who: 'youngwoman', p: [0, 0, 7.5], ...seq(lf, [[0, 'slump', 'sad'], [60, 'think', 'sad']])});
      P.push({who: 'shopper', p: [-1.9, 0, 8.6], ...seq(lf, [[0, 'point', 'grin'], [40, 'cheer', 'grin']]), talk: true});
      P.push({who: 'shopper2', p: [2.2, 0, 8.6], ...seq(lf, [[0, 'talk', 'smug'], [50, 'cheer', 'grin']]), talk: true});
      P.push({who: 'goldman', p: [0, 0, 9.8], ...seq(lf, [[0, 'talk', 'smug'], [55, 'shrug', 'grin']]), talk: true});
      break;
    case 'wait':   // days pass, nothing grows — sun sweeps across (time-lapse)
      extra.push('sunsweep');
      P.push({who: 'youngwoman', p: [0, 0, 7.5], ...seq(lf, [[0, 'think', 'worried'], [70, 'idle', 'tired'], [120, 'slump', 'sad']])});
      break;
    case 'sprout': // one green shoot. then ten. then the whole field.
      P.push({who: 'youngwoman', p: [0, 0, 7.5], ...seq(lf, [[0, 'think', 'surprised'], [45, 'present', 'happy'], [100, 'cheer', 'grin']]), gaze: 'cam'});
      break;
    case 'turn':   // the field is green; she stands in the middle of it
      P.push({who: 'youngwoman', p: [0, 0, 7], ...seq(lf, [[0, 'present', 'proud'], [90, 'cheer', 'happy']]), gaze: 'cam'});
      P.push({who: 'man', p: [-1.3, 0, 8], ...seq(lf, [[0, 'think', 'surprised'], [70, 'present', 'happy']])});
      P.push({who: 'shopper', p: [1.3, 0, 8.2], ...seq(lf, [[0, 'think', 'surprised'], [80, 'cheer', 'happy']])});
      break;
    case 'harvest': // cut, thresh, store in pottery
      P.push({who: 'man', p: [-1.5, 0, 7], ...seq(lf, [[0, 'push', 'happy'], [45, 'push', 'proud'], [90, 'walk', 'happy']]), basket: true});
      P.push({who: 'youngwoman', p: [1.5, 0, 7], ...seq(lf, [[0, 'push', 'happy'], [50, 'present', 'proud']])});
      P.push({who: 'baker', p: [4.8, 0, 5.8], ...seq(lf, [[0, 'present', 'happy'], [60, 'push', 'proud']])});
      break;
    case 'herd': { // goats and sheep driven to the wooden pen
      const [hx, hz] = pathAt([[0, 2, 9], [129, -3, 9]], lf);
      P.push({who: 'rancher', p: [hx, 0, hz], ...seq(lf, [[0, 'walk', 'happy'], [60, 'point', 'proud']])});
      P.push({who: 'kid', p: [-3.2, 0, 10.2], ...seq(lf, [[0, 'wave', 'happy'], [60, 'cheer', 'grin']])});
      break; }
    case 'yangtze': // muddy paddy, planting rice
      P.push({who: 'baker', p: [0.5, 0, 7.5], ...seq(lf, [[0, 'slump', 'neutral'], [40, 'push', 'worried'], [90, 'present', 'happy']])});
      P.push({who: 'youngwoman', p: [-2, 0, 8], ...seq(lf, [[0, 'slump', 'neutral'], [50, 'push', 'neutral']])});
      break;
    case 'village': { // the village grows: craftsman, leader, workers, children
      const [tx, tz] = pathAt([[0, 5, 9.5], [170, 5.5, 6.5]], lf);
      const [kx, kz] = pathAt([[0, -1, 9.5], [170, -2.5, 8.8]], lf);
      const [bx, bz] = pathAt([[0, -3.5, 9.8], [170, -1, 9]], lf);
      P.push({who: 'mechanic', p: [-1.6, 0, 6], ...seq(lf, [[0, 'push', 'happy'], [80, 'present', 'proud']])});
      P.push({who: 'preacher', p: [1, 0, 7], ...seq(lf, [[0, 'talk', 'proud'], [70, 'point', 'proud']]), talk: true});
      P.push({who: 'teacher', p: [tx, 0, tz], ...seq(lf, [[0, 'walk', 'happy']]), basket: true});
      P.push({who: 'oldman', p: [-4, 0, 7], ...seq(lf, [[0, 'idle', 'happy'], [90, 'talk', 'happy']]), talk: true});
      P.push({who: 'grandma', p: [4.5, 0, 6], ...seq(lf, [[0, 'talk', 'happy'], [60, 'present', 'happy']]), talk: true});
      P.push({who: 'kid', p: [kx, 0, kz], ...seq(lf, [[0, 'walk', 'happy'], [80, 'bounce', 'grin']])});
      P.push({who: 'paperboy', p: [bx, 0, bz], ...seq(lf, [[0, 'walk', 'happy'], [90, 'wave', 'happy']])});
      break; }
      break;
    case 'price': { // dawn to dark, bent over — long shadows
      extra.push('sunsweep');
      const [px, pz] = pathAt([[0, -2, 7], [139, 2, 7]], lf);
      P.push({who: 'man', p: [px, 0, pz], act: 'tiredWalk', expr: 'tired'});
      P.push({who: 'youngwoman', p: [-2.8, 0, 8], ...seq(lf, [[0, 'slump', 'tired'], [70, 'push', 'tired']])});
      break; }
    case 'close':  // a handful of grain — pull back to the village and the golden field
      P.push({who: 'man', p: [-0.7, 0, 7.5], ...seq(lf, [[0, 'present', 'proud'], [70, 'cheer', 'happy']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.8, 0, 7.5], ...seq(lf, [[0, 'present', 'happy'], [70, 'cheer', 'grin']]), gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
