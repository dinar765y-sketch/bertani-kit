// LIGHT story — Bertani (02_bertani): dusk hook, bright day for the growing,
// golden again for the price of farming (dawn to dark) and the closing.
// TOD changes happen on cuts only (kit rule).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden'], [3.03, 'day'], [52.02, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
