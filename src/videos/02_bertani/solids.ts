// SOLIDS for the checkers — Bertani farm.
// Box format (kit): [x0, x1, y0, y1, z0, z1, label]. People are staged clear of these.
type Box = [number, number, number, number, number, number, string];
const HUTS: Box[] = [
  [-7.6, -4.4, 0, 3.2, -0.6, 2.6, 'hut1'],
  [-5.3, -1.7, 0, 3.7, -3.3, 0.3, 'hut2'],
  [1.9, 5.1, 0, 3.2, -1.6, 1.6, 'hut3'],
  [4.6, 7.4, 0, 2.9, 1.6, 4.4, 'hut4'],
  [0.1, 2.9, 0, 3.8, -3.9, -1.1, 'granary'],
  [-8, -4, 0, 1.1, 7.5, 10.5, 'pen'],
  [2.7, 3.3, 0, 0.5, 7.7, 8.3, 'mortar'],
  [3.5, 4.1, 0, 0.7, 8.1, 8.7, 'pot1'],
  [-3.3, -1.1, 0, 1.6, 5.05, 5.35, 'plaqueHook'],
  [2.1, 4.3, 0, 1.6, 4.05, 4.35, 'plaqueYangtze'],
];
export const SOLIDS: Box[] = [...HUTS];
export const LOGIC_SOLIDS: Box[] = [...HUTS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
