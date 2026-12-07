// FARM KIT — Neolithic sets for Bertani (02_bertani), built in the kit style:
// flat toon materials (lookToon), procedural canvas textures (draw.ts), ink outlines
// come free from the InkPass post effect. Scale: 1 unit = 1 m, ground y = 0,
// camera looks from +z toward -z (same convention as the downtown kit).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawPlaque, drawWood, INK} from '../../look/draw';
import {shotAt, type V3} from '../../core/clock';

// ---------- deterministic pseudo-random (stable across frames) ----------
const rnd = (seed: number) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- materials ----------
export const useFarmMats = () => useMemo(() => {
  const t = (o: THREE.MeshToonMaterialParameters, gloss = 0) => lookToon(o, gloss);
  return {
    dirt: t({color: '#a87c4a'}),
    dirtDark: t({color: '#8a6238'}),
    grass: t({color: '#7a9a4a'}),
    grassDry: t({color: '#b39a4a'}),
    wheat: t({color: '#d8a93c'}),
    wheatHead: t({color: '#e8c25a'}),
    stalk: t({color: '#c8a24a'}),
    sprout: t({color: '#5a9a3a'}),
    water: t({color: '#5b8a7a'}, 0.6),
    mud: t({color: '#6b4a2a'}),
    thatch: t({color: '#c89a5a'}),
    thatchDark: t({color: '#a87c42'}),
    plaster: t({color: '#e8d8b8'}),
    wood: t({map: drawWood('#8a5a32', {planks: 2, seed: 5})}),
    woodDark: t({color: '#5a3a22'}),
    pot: t({color: '#b0552f'}),
    potDark: t({color: '#8a3f22'}),
    stone: t({color: '#9a938a'}),
    goatWhite: t({color: '#f2ead8'}),
    goatBrown: t({color: '#a87848'}),
    sheepWool: t({color: '#efe6d0'}),
    dark: t({color: '#3a2a22'}),
    leaf: t({color: '#4a7a3a'}),
    trunk: t({color: '#6b4a2a'}),
    plaque: (lines: [string, number, string?][]) => t({map: drawPlaque(lines, {w: 1024, h: 512, bg: '#e8d8b0', border: '#8a5a32', inner: INK}), emissive: '#3a2410'}),
  };
}, []);
export type FarmMats = ReturnType<typeof useFarmMats>;

// ---------- ground ----------
export const FarmGround: React.FC<{m: FarmMats; kind: 'field' | 'paddy' | 'village' | 'dusk'}> = ({m, kind}) => {
  const mat = kind === 'paddy' ? m.mud : kind === 'village' ? m.dirtDark : kind === 'dusk' ? m.dirt : m.grassDry;
  return (<>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 6]} material={mat} receiveShadow>
      <planeGeometry args={[90, 90]} />
    </mesh>
    {/* dirt path through the field (narrow + dull, so it does not read as a road) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 6]} material={m.dirtDark} receiveShadow>
      <planeGeometry args={[1.4, 26]} />
    </mesh>
  </>);
};

// ---------- wheat field (instanced stalks + heads, wind sway from frame f) ----------
const N_WHEAT = 480;
export const WheatField: React.FC<{m: FarmMats; f: number; green?: boolean; cut?: number; clear?: V3[]; clearR?: number}> = ({m, f, green, cut = 0, clear = [], clearR = 1.6}) => {
  const stalkGeo = useMemo(() => { const g = new THREE.CylinderGeometry(0.012, 0.02, 1, 6); g.translate(0, 0.5, 0); return g; }, []);
  const headGeo = useMemo(() => { const g = new THREE.BoxGeometry(0.07, 0.18, 0.04); g.translate(0, 1.05, 0); return g; }, []);
  // NOTE (fix 2026-12-07): wheat used to span z 0.5..13 — stalks right in front of the
  // camera (z 9..13) rendered as giant orange planks and hid the actors. The patch now
  // ends at z 8.0 (camera lane z 8..13 stays clear); actors stand at the field's front edge.
  const spots = useMemo(() => Array.from({length: N_WHEAT}, (_, i) => ({
    x: -9 + rnd(i * 3 + 1) * 18, z: 0.5 + rnd(i * 3 + 2) * 7.5,
    h: 0.75 + rnd(i * 3 + 3) * 0.4, ph: rnd(i * 7 + 5) * Math.PI * 2,
  })), []);
  const meshes = useMemo(() => {
    const mk = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const im = new THREE.InstancedMesh(geo, mat, N_WHEAT);
      const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
      spots.forEach((s, i) => {
        if (i < cut) { M.makeScale(0, 0, 0); im.setMatrixAt(i, M); return; }  // harvested rows vanish
        // keep stalks out of the actors' faces and off the plaque boards
        if (clear.some((c) => Math.hypot(s.x - c[0], s.z - c[2]) < clearR)) { M.makeScale(0, 0, 0); im.setMatrixAt(i, M); return; }
        const sway = 0.07 * Math.sin(f * 0.06 + s.ph);
        E.set(sway * 0.6, 0, sway); Q.setFromEuler(E);
        P.set(s.x, 0, s.z); S.set(1, s.h, 1);
        M.compose(P, Q, S); im.setMatrixAt(i, M);
      });
      im.instanceMatrix.needsUpdate = true; im.castShadow = true;
      return im;
    };
    return {stalks: mk(stalkGeo, green ? m.sprout : m.stalk), heads: mk(headGeo, green ? m.sprout : m.wheatHead)};
  }, [f, spots, stalkGeo, headGeo, m, green, cut, clear, clearR]);
  return (<><primitive object={meshes.stalks} /><primitive object={meshes.heads} /></>);
};

// ---------- sprouts (grow with shot progress t 0..1) ----------
const N_SPROUT = 220;
export const Sprouts: React.FC<{m: FarmMats; t: number}> = ({m, t}) => {
  // v2 (2026-12-07): the v1 cones (0.06 r, 0.35 h) read as tiny dark spikes on orange dirt —
  // the "whole field turns green" payoff was invisible. Now 0.09 r, 0.6 h, denser grid.
  const geo = useMemo(() => { const g = new THREE.ConeGeometry(0.09, 0.6, 5); g.translate(0, 0.3, 0); return g; }, []);
  const mesh = useMemo(() => {
    const im = new THREE.InstancedMesh(geo, m.sprout, N_SPROUT);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
    for (let i = 0; i < N_SPROUT; i++) {
      const row = Math.floor(i / 28), col = i % 28;
      const h = Math.max(0.12, Math.min(1, t * 2.2)) * (0.7 + rnd(i) * 0.6);
      P.set(-5 + col * 0.38 + (rnd(i * 3) - 0.5) * 0.2, 0, 4.5 + row * 0.45 + (rnd(i * 5) - 0.5) * 0.2);
      S.set(1, h, 1); M.compose(P, Q, S); im.setMatrixAt(i, M);
    }
    im.instanceMatrix.needsUpdate = true; im.castShadow = true;
    return im;
  }, [t, geo, m]);
  return <primitive object={mesh} />;
};

// ---------- rice paddy: water + mud strips + seedling rows ----------
export const Paddy: React.FC<{m: FarmMats; f: number}> = ({m, f}) => {
  const rows = useMemo(() => Array.from({length: 90}, (_, i) => ({
    x: -6 + (i % 15) * 0.85, z: 2.5 + Math.floor(i / 15) * 1.1, ph: rnd(i) * 6.28,
  })), []);
  return (<>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 6.5]} material={m.water} receiveShadow>
      <planeGeometry args={[16, 10]} />
    </mesh>
    {rows.map((r, i) => (
      <mesh key={i} position={[r.x, 0.12 + 0.02 * Math.sin(f * 0.05 + r.ph), r.z]} material={m.sprout} rotation={[0.06 * Math.sin(f * 0.05 + r.ph), 0, 0]}>
        <coneGeometry args={[0.09, 0.3, 5]} />
      </mesh>
    ))}
  </>);
};

// ---------- hut (plaster cylinder + thatch cone + dark door) ----------
export const Hut: React.FC<{m: FarmMats; p: V3; ry?: number; s?: number}> = ({m, p, ry = 0, s = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <mesh position={[0, 0.9, 0]} material={m.plaster} castShadow receiveShadow><cylinderGeometry args={[1.5, 1.6, 1.8, 10]} /></mesh>
    <mesh position={[0, 2.5, 0]} material={m.thatch} castShadow><coneGeometry args={[2.1, 1.5, 10]} /></mesh>
    <mesh position={[0, 2.5, 0]} material={m.thatchDark} scale={[1.01, 0.35, 1.01]}><coneGeometry args={[2.1, 1.5, 10]} /></mesh>
    <mesh position={[0, 0.65, 1.58]} material={m.dark}><boxGeometry args={[0.7, 1.3, 0.06]} /></mesh>
  </group>
);

// ---------- granary: hut on posts + ladder ----------
export const Granary: React.FC<{m: FarmMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => (
      <mesh key={i} position={[x * 0.9, 0.6, z * 0.9]} material={m.woodDark} castShadow><cylinderGeometry args={[0.09, 0.11, 1.2, 6]} /></mesh>
    ))}
    <mesh position={[0, 1.9, 0]} material={m.plaster} castShadow><cylinderGeometry args={[1.3, 1.4, 1.5, 10]} /></mesh>
    <mesh position={[0, 3.2, 0]} material={m.thatch} castShadow><coneGeometry args={[1.8, 1.2, 10]} /></mesh>
    <mesh position={[1.6, 0.9, 0.6]} rotation={[0, 0, 0.5]} material={m.wood}><boxGeometry args={[0.08, 2.2, 0.3]} /></mesh>
  </group>
);

// ---------- wooden pen (fence rectangle, open gate side) ----------
export const Pen: React.FC<{m: FarmMats; cx?: number; cz?: number}> = ({m, cx = -6, cz = 9}) => {
  const posts: V3[] = [];
  for (let x = -2; x <= 2; x += 1) { posts.push([cx + x, 0, cz - 1.5]); posts.push([cx + x, 0, cz + 1.5]); }
  for (let z = -1; z <= 1; z += 1) { posts.push([cx - 2, 0, cz + z]); posts.push([cx + 2, 0, cz + z]); }
  return (<group>
    {posts.map((p, i) => (
      <mesh key={i} position={[p[0], 0.55, p[2]]} material={m.woodDark} castShadow><cylinderGeometry args={[0.06, 0.07, 1.1, 6]} /></mesh>
    ))}
    {/* rails: front/back + left side (right side open = gate) */}
    {[[-1.5], [1.5]].map(([z], i) => (
      <mesh key={'r' + i} position={[cx, 0.75, cz + z]} rotation={[0, Math.PI / 2, 0]} material={m.wood}><boxGeometry args={[4, 0.09, 0.09]} /></mesh>
    ))}
    <mesh position={[cx - 2, 0.75, cz]} material={m.wood}><boxGeometry args={[0.09, 0.09, 3]} /></mesh>
  </group>);
};

// ---------- livestock from toon primitives (old module did the same) ----------
export const Goat: React.FC<{m: FarmMats; p: V3; ry?: number; f: number; ph?: number; kind?: 'goat' | 'sheep'}> = ({m, p, ry = 0, f, ph = 0, kind = 'goat'}) => {
  const bob = 0.02 * Math.sin(f * 0.12 + ph);
  const body = kind === 'sheep' ? m.sheepWool : m.goatWhite;
  return (
    <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, ry, 0]}>
      {/* v2 (2026-12-07): body was a giant featureless white mass and the head had no eyes —
          the animals read as white blobs. Body smaller, ears droop down the head sides
          (v1 ears stuck up like horns), eyes added, muzzle kept. */}
      <mesh position={[0, 0.6, 0]} material={body} castShadow><sphereGeometry args={[0.3, 12, 10]} /></mesh>
      <mesh position={[0, 0.6, 0]} material={body} scale={[1, 0.85, 1.4]} castShadow><sphereGeometry args={[0.3, 12, 10]} /></mesh>
      {/* head */}
      <mesh position={[0, 0.86, 0.5]} material={body} castShadow><sphereGeometry args={[0.17, 10, 8]} /></mesh>
      <mesh position={[0, 0.8, 0.66]} material={kind === 'sheep' ? m.dark : m.goatBrown}><boxGeometry args={[0.14, 0.1, 0.16]} /></mesh>
      {/* eyes — the v1 head was a blank white ball */}
      <mesh position={[-0.06, 0.92, 0.64]} material={m.dark}><sphereGeometry args={[0.025, 6, 6]} /></mesh>
      <mesh position={[0.06, 0.92, 0.64]} material={m.dark}><sphereGeometry args={[0.025, 6, 6]} /></mesh>
      {/* floppy ears hanging down the sides of the head */}
      <mesh position={[-0.17, 0.82, 0.5]} rotation={[0, 0, 0.35]} material={body}><boxGeometry args={[0.07, 0.18, 0.05]} /></mesh>
      <mesh position={[0.17, 0.82, 0.5]} rotation={[0, 0, -0.35]} material={body}><boxGeometry args={[0.07, 0.18, 0.05]} /></mesh>
      {kind === 'goat' && (<>
        <mesh position={[-0.09, 1.0, 0.48]} rotation={[-0.5, 0, 0.2]} material={m.woodDark}><coneGeometry args={[0.035, 0.22, 6]} /></mesh>
        <mesh position={[0.09, 1.0, 0.48]} rotation={[-0.5, 0, -0.2]} material={m.woodDark}><coneGeometry args={[0.035, 0.22, 6]} /></mesh>
      </>)}
      {/* legs */}
      {[[-0.16, 0.28], [0.16, 0.28], [-0.16, -0.28], [0.16, -0.28]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]} material={m.dark}><cylinderGeometry args={[0.045, 0.04, 0.6, 6]} /></mesh>
      ))}
      <mesh position={[0, 0.66, -0.55]} rotation={[0.7, 0, 0]} material={body}><coneGeometry args={[0.05, 0.18, 6]} /></mesh>
    </group>
  );
};

// ---------- pottery, mortar, sheaf, tree ----------
export const Pot: React.FC<{m: FarmMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <mesh position={[0, 0.32, 0]} material={m.pot} castShadow><sphereGeometry args={[0.32, 12, 10]} /></mesh>
    <mesh position={[0, 0.32, 0]} material={m.pot} scale={[1, 0.82, 1]}><sphereGeometry args={[0.32, 12, 10]} /></mesh>
    <mesh position={[0, 0.62, 0]} material={m.potDark} castShadow><cylinderGeometry args={[0.16, 0.2, 0.18, 10]} /></mesh>
  </group>
);
export const Mortar: React.FC<{m: FarmMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh position={[0, 0.18, 0]} material={m.stone} castShadow><cylinderGeometry args={[0.3, 0.22, 0.36, 10]} /></mesh>
    <mesh position={[0.25, 0.45, 0.1]} rotation={[0, 0, -0.6]} material={m.woodDark}><cylinderGeometry args={[0.05, 0.05, 0.6, 6]} /></mesh>
  </group>
);
export const Sheaf: React.FC<{m: FarmMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.5, 0]} rotation={[0, 0, 0.12]} material={m.wheat} castShadow><coneGeometry args={[0.28, 1, 8]} /></mesh>
    <mesh position={[0, 0.35, 0]} material={m.woodDark}><torusGeometry args={[0.24, 0.03, 6, 12]} /></mesh>
  </group>
);
export const Tree: React.FC<{m: FarmMats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <mesh position={[0, 1.1, 0]} material={m.trunk} castShadow><cylinderGeometry args={[0.14, 0.22, 2.2, 7]} /></mesh>
    <mesh position={[0, 2.6, 0]} material={m.leaf} castShadow><sphereGeometry args={[1.1, 10, 8]} /></mesh>
    <mesh position={[0.7, 2.1, 0.3]} material={m.leaf} castShadow><sphereGeometry args={[0.7, 10, 8]} /></mesh>
    <mesh position={[-0.6, 2.2, -0.2]} material={m.leaf} castShadow><sphereGeometry args={[0.65, 10, 8]} /></mesh>
  </group>
);

// ---------- in-world plaque board (kit rule: text lives INSIDE the world) ----------
export const PlaqueBoard: React.FC<{m: FarmMats; p: V3; lines: [string, number, string?][]; ry?: number}> = ({m, p, lines, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[-0.9, 0.7, 0]} material={m.woodDark} castShadow><cylinderGeometry args={[0.07, 0.08, 1.4, 6]} /></mesh>
    <mesh position={[0.9, 0.7, 0]} material={m.woodDark} castShadow><cylinderGeometry args={[0.07, 0.08, 1.4, 6]} /></mesh>
    <mesh position={[0, 1.15, 0]} material={m.plaque(lines)} castShadow><boxGeometry args={[2.2, 1.0, 0.08]} /></mesh>
  </group>
);

// ---------- the whole farm, switched per shot ----------
export const FarmSet: React.FC<{m: FarmMats; f: number; st?: {people: {p: V3}[]}}> = ({m, f, st}) => {
  const sh = shotAt(f), t = sh.t, lf = sh.lf;
  // wheat exclusion zones: around every actor in this shot + around the plaque boards,
  // so no stalk ever crosses a face or covers plaque text (fix 2026-12-07, f900 still)
  const clear: V3[] = [...(st?.people ?? []).map((p) => p.p), [-2.2, 0, 5.2], [3.2, 0, 4.2], [0, 0, 2.5]];
  const herdT = sh.name === 'herd' ? t : 0;   // herder + goats walk across during the herd shot
  const goats: {x: number; z: number; ry: number; kind: 'goat' | 'sheep'; ph: number}[] = [
    {x: -6 + herdT * 3.2, z: 9.2, ry: Math.PI / 2 + 0.3, kind: 'goat', ph: 0},
    {x: -6.4 + herdT * 3.0, z: 8.4, ry: Math.PI / 2, kind: 'sheep', ph: 1.4},
    {x: -5.6 + herdT * 3.4, z: 9.9, ry: Math.PI / 2 - 0.2, kind: 'goat', ph: 2.6},
    {x: -6.8 + herdT * 2.8, z: 9.6, ry: Math.PI / 2, kind: 'sheep', ph: 3.8},
  ];
  return (<>
    <FarmGround m={m} kind={sh.name === 'yangtze' ? 'paddy' : sh.name === 'village' || sh.name === 'herd' ? 'village' : sh.name === 'hook' ? 'dusk' : 'field'} />
    {/* wheat: golden in most shots, green in turn, cut rows after harvest */}
    {(sh.name === 'hook' || sh.name === 'sow' || sh.name === 'laugh' || sh.name === 'wait' || sh.name === 'harvest' || sh.name === 'close') && (
      <WheatField m={m} f={f} clear={clear} cut={sh.name === 'harvest' ? Math.floor(t * 240) : sh.name === 'close' ? 240 : 0} />
    )}
    {sh.name === 'turn' && <WheatField m={m} f={f} green clear={clear} />}
    {sh.name === 'sprout' && <Sprouts m={m} t={t} />}
    {sh.name === 'yangtze' && <Paddy m={m} f={f} />}
    {/* village (village + herd + close pull-back) */}
    {(sh.name === 'village' || sh.name === 'herd' || sh.name === 'close' || sh.name === 'price') && (<>
      <Hut m={m} p={[-6, 0, 1]} ry={0.4} />
      <Hut m={m} p={[-3.5, 0, -1.5]} ry={-0.3} s={1.15} />
      <Hut m={m} p={[3.5, 0, 0]} ry={0.9} />
      <Hut m={m} p={[6, 0, 3]} ry={-0.7} s={0.9} />
      <Granary m={m} p={[1.5, 0, -2.5]} />
      <Pen m={m} cx={-6} cz={9} />
      <Tree m={m} p={[-8.5, 0, 5]} s={1.2} />
      <Tree m={m} p={[8.5, 0, -0.5]} s={1} />
    </>)}
    {/* pen + goats also in the herd shot (village block above already covers it) */}
    {sh.name === 'herd' && goats.map((g, i) => (
      <Goat key={i} m={m} p={[g.x, 0, g.z]} ry={g.ry} f={f} ph={g.ph} kind={g.kind} />
    ))}
    {/* harvest props */}
    {sh.name === 'harvest' && (<>
      <Mortar m={m} p={[3, 0, 8]} />
      <Pot m={m} p={[3.8, 0, 8.4]} />
      <Pot m={m} p={[3.4, 0, 7.2]} s={0.8} />
      <Sheaf m={m} p={[-2.6, 0, 8.2]} ry={0.4} />
      <Sheaf m={m} p={[2.8, 0, 6.2]} ry={-0.5} />
    </>)}
    {/* plaques: in-world boards */}
    {sh.name === 'hook' && <PlaqueBoard m={m} p={[-2.2, 0, 5.2]} lines={[['12.000 TAHUN LALU', 1, '#241726']]} />}
    {sh.name === 'yangtze' && <PlaqueBoard m={m} p={[3.2, 0, 4.2]} lines={[['YANGTZE', 1, '#241726'], ['9.000 TAHUN LALU', 0.7, '#241726']]} />}
    {sh.name === 'close' && t > 0.6 && <PlaqueBoard m={m} p={[0, 0, 2.5]} lines={[['PETANI PERTAMA', 1, '#241726']]} />}
    {/* field edge trees for the open shots */}
    {(sh.name === 'hook' || sh.name === 'sow' || sh.name === 'turn') && (<>
      <Tree m={m} p={[-8.5, 0, 5]} s={1.2} />
      <Tree m={m} p={[8.5, 0, -0.5]} s={1} />
    </>)}
    {/* keep lf referenced (walk/pose timing lives in stage) */}
    {lf === -1 && null}
  </>);
};
