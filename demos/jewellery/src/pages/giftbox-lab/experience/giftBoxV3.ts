import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildStrip, roundedRect } from './strip';
import { createMaterials, type MaterialQuality } from './materials';

/** Slim upright shoulder box: lid and base are flush, a cream neck sits inside. */
export const DIM = {
  w: 0.92, h: 1.5, d: 0.34, seam: 0.48, r: 0.014,
};

export const STAGES = [
  { key: 'closed', label: '1 · Closed', p: 0 },
  { key: 'loosen', label: '2 · Ribbon loosens', p: 0.3 },
  { key: 'open', label: '3 · Gentle opening', p: 0.8 },
  { key: 'exit', label: '4 · Transition out', p: 1 },
] as const;

const RIB = {
  width: 0.042, xV: 0.26, yH: 0.18, offH: 0.003, offV: 0.0068,
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (a: number, b: number, x: number): number => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);
const LOOP_WIDTH_DIR = new THREE.Vector3(0, 0.45, 0.89).normalize();

export interface GiftBoxV3 {
  root: THREE.Group;
  lidPivot: THREE.Group;
  bandV: THREE.Mesh;
  bandH: THREE.Mesh;
  vGroup: THREE.Group;
  hGroup: THREE.Group;
  bow: THREE.Group;
  loops: THREE.Mesh[];
  tails: THREE.Mesh[];
  tag: THREE.Group;
  glow: THREE.PointLight;
  mats: ReturnType<typeof createMaterials>;
  dispose: () => void;
}

const curvePts = (pts: [number, number, number][], n: number) => new THREE.CatmullRomCurve3(
  pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
).getPoints(n);

export function createGiftBoxV3(quality: MaterialQuality = 'studio'): GiftBoxV3 {
  const {
    w, h, d, seam, r,
  } = DIM;
  const mats = createMaterials(quality);
  const root = new THREE.Group();
  root.name = 'GiftBoxV3';

  // Base
  const baseH = seam + h / 2;
  const base = new THREE.Mesh(new RoundedBoxGeometry(w, baseH, d, 4, r), mats.base);
  base.name = 'Base';
  base.position.y = -h / 2 + baseH / 2;
  const baseFoil = new THREE.Mesh(new THREE.PlaneGeometry(w, baseH), mats.baseFoil);
  baseFoil.position.z = d / 2 + 0.0008;
  base.add(baseFoil);
  root.add(base);

  // Neck + tissue (hidden inside the lid when closed)
  const neck = new THREE.Mesh(new RoundedBoxGeometry(w - 0.024, 0.22, d - 0.024, 2, 0.006), mats.neck);
  neck.position.y = seam + 0.03;
  root.add(neck);
  const tissueGeo = new THREE.PlaneGeometry(w - 0.05, d - 0.05, 32, 10);
  const tp = tissueGeo.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < tp.count; i += 1) {
    const x = tp.getX(i);
    const y = tp.getY(i);
    tp.setZ(i, 0.004 + 0.004 * Math.sin(x * 38 + y * 9) * Math.cos(y * 30) + Math.random() * 0.002);
  }
  tissueGeo.computeVertexNormals();
  const tissue = new THREE.Mesh(tissueGeo, mats.tissue);
  tissue.rotation.x = -Math.PI / 2;
  tissue.position.y = seam + 0.141;
  root.add(tissue);
  const glow = new THREE.PointLight('#ffd6a4', 0, 1.4, 2);
  glow.position.set(0, seam + 0.32, 0.06);
  root.add(glow);

  // Lid — pivots on its back-bottom edge
  const lidH = h / 2 - seam;
  const lidPivot = new THREE.Group();
  lidPivot.name = 'LidPivot';
  lidPivot.position.set(0, seam, -d / 2);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(w, lidH, d, 4, r), mats.lid);
  lid.name = 'Lid';
  lid.position.set(0, lidH / 2, d / 2);
  const lidFoil = new THREE.Mesh(new THREE.PlaneGeometry(w, lidH), mats.lidFoil);
  lidFoil.position.z = d / 2 + 0.0008;
  lid.add(lidFoil);
  lidPivot.add(lid);
  root.add(lidPivot);

  // Horizontal band (inner layer)
  const hGroup = new THREE.Group();
  hGroup.name = 'Ribbon_Horizontal';
  hGroup.position.y = RIB.yH;
  const hPts = roundedRect(w / 2 + RIB.offH, d / 2 + RIB.offH, r + RIB.offH, 8, 48)
    .map((p) => new THREE.Vector3(p.x, 0, p.y));
  const bandH = new THREE.Mesh(buildStrip(hPts, () => Y, { width: RIB.width, closed: true, widthSegs: 2 }), mats.satinH);
  hGroup.add(bandH);
  root.add(hGroup);

  // Vertical band (outer layer) + bow + tag travel together
  const vGroup = new THREE.Group();
  vGroup.name = 'Ribbon_Vertical';
  vGroup.position.x = RIB.xV;
  const vPts = roundedRect(d / 2 + RIB.offV, h / 2 + RIB.offV, r + RIB.offV, 8, 64)
    .map((p) => new THREE.Vector3(0, p.y, p.x));
  const bandV = new THREE.Mesh(buildStrip(vPts, () => X, { width: RIB.width, closed: true, widthSegs: 2 }), mats.satinV);
  vGroup.add(bandV);

  const bow = new THREE.Group();
  bow.name = 'Bow';
  bow.position.set(0, RIB.yH, d / 2 + RIB.offV);
  const knotPts = roundedRect(0.014, 0.019, 0.008, 6, 6).map((p) => new THREE.Vector3(0, p.y, p.x + 0.044));
  bow.add(new THREE.Mesh(buildStrip(knotPts, () => X, { width: 0.03, closed: true, widthSegs: 3 }), mats.satinV));

  const loopTaper = (t: number) => 0.55 + 0.45 * Math.sin(Math.PI * t);
  const loops = [-1, 1].map((s) => {
    const pts = curvePts([
      [0, 0.004, 0.044], [s * 0.06, 0.032, 0.056], [s * 0.13, 0.046, 0.058], [s * 0.168, 0.01, 0.052],
      [s * 0.13, -0.03, 0.048], [s * 0.06, -0.02, 0.046], [s * 0.01, -0.004, 0.044],
    ], 72);
    const m = new THREE.Mesh(buildStrip(pts, () => LOOP_WIDTH_DIR, {
      width: RIB.width, widthSegs: 6, cup: 0.08, taper: loopTaper,
    }), mats.satinV);
    m.name = s < 0 ? 'BowLoop_L' : 'BowLoop_R';
    bow.add(m);
    return m;
  });

  const tailDir = (t: THREE.Vector3) => new THREE.Vector3().crossVectors(t, Z);
  const tails = [
    [[-0.004, -0.01, 0.024], [-0.025, -0.07, 0.02], [-0.042, -0.15, 0.014], [-0.07, -0.24, 0.009]],
    [[0.004, -0.01, 0.024], [0.03, -0.08, 0.02], [0.05, -0.16, 0.015], [0.062, -0.215, 0.011]],
  ].map((pts, i) => {
    const m = new THREE.Mesh(buildStrip(curvePts(pts as [number, number, number][], 48), tailDir, {
      width: RIB.width * 0.95, widthSegs: 4, cup: 0.04, notch: 0.018,
    }), mats.satinV);
    m.name = i === 0 ? 'BowTail_L' : 'BowTail_R';
    bow.add(m);
    return m;
  });

  // Gift tag on a fine cord, pivoting at the knot
  const tag = new THREE.Group();
  tag.name = 'GiftTag';
  tag.position.set(0, -0.006, 0.03);
  const cordEnd = new THREE.Vector3(-0.075, -0.18, 0.006);
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.022, -0.06, 0.006), new THREE.Vector3(-0.052, -0.13, 0.007), cordEnd,
  ]);
  tag.add(new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 40, 0.0014, 6), mats.cord));
  const a = 0.043;
  const b = 0.066;
  const c = 0.016;
  const shape = new THREE.Shape();
  shape.moveTo(-a, -b);
  shape.lineTo(a, -b);
  shape.lineTo(a, b - c);
  shape.lineTo(a - c, b);
  shape.lineTo(-a + c, b);
  shape.lineTo(-a, b - c);
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, b - 0.014, 0.0042, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const cardGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.003, bevelEnabled: false, curveSegments: 16 });
  mats.tagFace.repeat.set(1 / (2 * a), 1 / (2 * b));
  mats.tagFace.offset.set(0.5, 0.5);
  const card = new THREE.Mesh(cardGeo, [mats.tagFaceMat, mats.tagEdge]);
  card.position.set(0, -(b - 0.014), 0);
  const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.0054, 0.0012, 8, 28), mats.eyelet);
  eyelet.position.z = 0.0032;
  const cardGroup = new THREE.Group();
  cardGroup.position.copy(cordEnd);
  cardGroup.rotation.z = -0.18;
  cardGroup.add(card, eyelet);
  tag.add(cardGroup);
  bow.add(tag);
  vGroup.add(bow);
  root.add(vGroup);

  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && m !== tissue) {
      m.castShadow = true;
      m.receiveShadow = m === base || m === lid;
    }
  });

  const dispose = () => {
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.geometry.dispose();
    });
    mats.dispose();
  };

  return {
    root, lidPivot, bandV, bandH, vGroup, hGroup, bow, loops, tails, tag, glow, mats, dispose,
  };
}

/**
 * Pure function of progress p ∈ [0,1] — any value can be set directly and reversed.
 * Ribbons only ever move along their own width axis, where the box cross-section is
 * constant, so they cannot pass through the box.
 */
export function applyGiftBoxV3(box: GiftBoxV3, p: number): void {
  const { h, d, seam } = DIM;
  const loosen = smooth(0.04, 0.3, p);
  const slideV = smooth(0.3, 0.46, p);
  const slideH = smooth(0.4, 0.56, p);
  const lift = smooth(0.5, 0.68, p);
  const tilt = smooth(0.66, 0.8, p);
  const glow = smooth(0.55, 0.78, p);
  const ex = smooth(0.82, 1, p);
  const settle = loosen * (1 - slideV);

  // Ribbons ease outward a few millimetres, then slip off sideways / downward
  const g = 0.005 * loosen;
  const hzV = d / 2 + RIB.offV;
  const hyV = h / 2 + RIB.offV;
  box.bandV.scale.set(1, (hyV + g) / hyV, (hzV + g) / hzV);
  box.bow.position.z = hzV + g;
  box.vGroup.position.x = RIB.xV + slideV * 0.9;
  const fadeV = 1 - smooth(0.5, 1, slideV);
  box.mats.fadeV.forEach((m) => { m.opacity = fadeV; });
  box.vGroup.visible = fadeV > 0.001;

  const hxH = DIM.w / 2 + RIB.offH;
  const hzH = d / 2 + RIB.offH;
  box.bandH.scale.set((hxH + g * 0.6) / hxH, 1, (hzH + g * 0.6) / hzH);
  box.hGroup.position.y = RIB.yH - slideH * 1.05;
  box.mats.satinH.opacity = 1 - smooth(0.55, 1, slideH);
  box.hGroup.visible = box.mats.satinH.opacity > 0.001;

  // Bow relaxes, tails and tag sway gently (deterministic in p)
  box.loops.forEach((m, i) => {
    const s = i === 0 ? -1 : 1;
    m.scale.setScalar(1 - 0.1 * loosen);
    m.rotation.z = -s * 0.14 * loosen;
  });
  box.tails.forEach((m, i) => {
    const s = i === 0 ? -1 : 1;
    m.rotation.z = s * 0.08 * loosen + Math.sin(p * 38 + i) * 0.04 * settle;
  });
  box.tag.rotation.z = 0.06 * loosen + Math.sin(p * 26) * 0.09 * settle;

  // Lid lifts clear of the neck first, then tilts back slightly
  box.lidPivot.position.y = seam + lift * 0.2;
  box.lidPivot.rotation.x = -tilt * 0.2;
  box.mats.tissue.emissiveIntensity = glow * 0.35;
  box.glow.intensity = glow * 1.4;

  // Exit: the whole object sinks, scales down and turns slightly
  box.root.position.y = -ex * 0.55;
  box.root.scale.setScalar(1 - ex * 0.14);
  box.root.rotation.y = ex * 0.22;
}