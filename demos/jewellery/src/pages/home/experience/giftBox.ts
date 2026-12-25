import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export interface ExplodablePart {
  obj: THREE.Object3D;
  restPos: THREE.Vector3;
  restRot: THREE.Euler;
  offPos: THREE.Vector3;
  offRot: THREE.Euler;
}

export interface GiftBox {
  root: THREE.Group;
  pulse: THREE.Group;
  base: THREE.Group;
  lid: THREE.Group;
  ribbon: THREE.Group;
  bow: THREE.Group;
  decor: THREE.Group;
  parts: ExplodablePart[];
  shadowMat: THREE.MeshBasicMaterial;
  gold: THREE.MeshPhysicalMaterial;
  dispose: () => void;
}

type V3 = [number, number, number];

const part = (obj: THREE.Object3D, offPos: V3, offRot: V3): ExplodablePart => ({
  obj,
  restPos: obj.position.clone(),
  restRot: obj.rotation.clone(),
  offPos: new THREE.Vector3(...offPos),
  offRot: new THREE.Euler(...offRot),
});

const makeNoiseTexture = (): THREE.CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 110 + Math.random() * 40;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
};

const makeShadowTexture = (): THREE.CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    g.addColorStop(0, 'rgba(10,2,4,0.9)');
    g.addColorStop(0.5, 'rgba(10,2,4,0.35)');
    g.addColorStop(1, 'rgba(10,2,4,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
};

/** Gold filigree strip: dashes, dots and diamonds on a dark-gold base (tiles horizontally). */
const makeFiligreeTexture = (): THREE.CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#7a5427';
    ctx.fillRect(0, 0, 256, 32);
    ctx.fillStyle = '#f4d9a6';
    ctx.fillRect(0, 15, 256, 2);
    for (let x = 0; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x + 16, 6); ctx.lineTo(x + 22, 16); ctx.lineTo(x + 16, 26); ctx.lineTo(x + 10, 16);
      ctx.fill();
      ctx.fillRect(x + 2, 9, 3, 3);
      ctx.fillRect(x + 2, 20, 3, 3);
      ctx.fillRect(x + 27, 9, 3, 3);
      ctx.fillRect(x + 27, 20, 3, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(6, 1);
  tex.anisotropy = 8;
  return tex;
};

/** Box proportions — tall rectangle (width : height : depth ≈ 1.2 : 1.74 : 0.95). */
export const BOX = {
  w: 1.2, d: 0.95, baseH: 1.5, baseY: -0.15, lidH: 0.34, lidY: 0.67, top: 0.84,
};

export function createGiftBox(): GiftBox {
  const root = new THREE.Group();
  root.name = 'GiftRoot';
  const pulse = new THREE.Group();
  pulse.name = 'GiftPulse';
  root.add(pulse);

  const noise = makeNoiseTexture();
  const shadowTex = makeShadowTexture();

  // Lacquered leather-grain red (Cartier-style box red, vivid under the key light).
  const paper = new THREE.MeshPhysicalMaterial({
    color: '#c4141f',
    roughness: 0.42,
    metalness: 0.0,
    clearcoat: 0.85,
    clearcoatRoughness: 0.22,
    sheen: 0.4,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color('#ff8a7a'),
    bumpMap: noise,
    bumpScale: 0.45,
  });
  const lidPaper = paper.clone();
  lidPaper.color.set('#d01a24');
  const filigreeTex = makeFiligreeTexture();
  const filigree = new THREE.MeshPhysicalMaterial({
    map: filigreeTex, metalness: 0.9, roughness: 0.28, color: '#ffffff',
  });
  const gold = new THREE.MeshPhysicalMaterial({
    color: '#d6ad79', metalness: 1, roughness: 0.2, clearcoat: 0.4, emissive: new THREE.Color('#d6ad79'), emissiveIntensity: 0,
  });
  const satin = new THREE.MeshPhysicalMaterial({
    color: '#cfa36c', metalness: 0.75, roughness: 0.3, sheen: 1, sheenColor: new THREE.Color('#fff0d6'),
  });
  const tissue = new THREE.MeshStandardMaterial({ color: '#f3e8dc', roughness: 0.95 });
  const ivory = new THREE.MeshStandardMaterial({ color: '#f3e8dc', roughness: 0.55 });
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 });

  const {
    w, d, baseH, baseY, lidH, lidY, top,
  } = BOX;

  // BoxBase
  const base = new THREE.Group();
  base.name = 'BoxBase';
  base.position.set(0, baseY, 0);
  base.add(new THREE.Mesh(new RoundedBoxGeometry(w, baseH, d, 4, 0.045), paper));
  const tissueMesh = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, d - 0.1), tissue);
  tissueMesh.rotation.x = -Math.PI / 2;
  tissueMesh.position.y = baseH / 2 + 0.001;
  base.add(tissueMesh);
  // Gold filigree bands near the bottom edge and at the lid seam (move with the base).
  [-baseH / 2 + 0.07, -baseH / 2 + 0.16, baseH / 2 - 0.06].forEach((y) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.006, 0.035, d + 0.006), filigree);
    strip.position.y = y;
    base.add(strip);
  });
  const clasp = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 16), gold);
  clasp.scale.set(1, 1, 0.5);
  clasp.position.set(-w * 0.32, baseH / 2 - 0.13, d / 2 + 0.01);
  base.add(clasp);
  pulse.add(base);

  // BoxLid
  const lid = new THREE.Group();
  lid.name = 'BoxLid';
  lid.position.set(0, lidY, 0);
  lid.add(new THREE.Mesh(new RoundedBoxGeometry(w + 0.08, lidH, d + 0.08, 4, 0.04), lidPaper));
  const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.092, 0.018, d + 0.092), gold);
  trim.position.y = -lidH / 2 + 0.015;
  lid.add(trim);
  const lidBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.086, 0.035, d + 0.086), filigree);
  lidBand.position.y = lidH / 2 - 0.07;
  lid.add(lidBand);
  pulse.add(lid);

  // Ribbon
  const ribbon = new THREE.Group();
  ribbon.name = 'Ribbon';
  const band = (bw: number, bh: number, bd: number, y: number): THREE.Mesh => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), satin);
    m.position.y = y;
    ribbon.add(m);
    return m;
  };
  const bandBaseX = band(0.2, baseH + 0.012, d + 0.012, baseY);
  const bandBaseZ = band(w + 0.012, baseH + 0.014, 0.2, baseY);
  const bandLidX = band(0.2, lidH + 0.012, d + 0.092, lidY);
  const bandLidZ = band(w + 0.094, lidH + 0.016, 0.2, lidY);
  pulse.add(ribbon);

  // DecorativeBow
  const bow = new THREE.Group();
  bow.name = 'DecorativeBow';
  bow.position.set(0, top + 0.02, 0);
  const loopGeo = new THREE.TorusGeometry(0.2, 0.055, 20, 64);
  const loopL = new THREE.Mesh(loopGeo, satin);
  loopL.position.set(-0.19, 0.1, 0);
  loopL.rotation.set(0, 0.3, 0.45);
  loopL.scale.set(1, 0.62, 0.55);
  const loopR = new THREE.Mesh(loopGeo, satin);
  loopR.position.set(0.19, 0.1, 0);
  loopR.rotation.set(0, -0.3, -0.45);
  loopR.scale.set(1, 0.62, 0.55);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 32, 16), gold);
  knot.position.set(0, 0.05, 0);
  knot.scale.set(1.1, 0.8, 1);
  const tailGeo = new THREE.BoxGeometry(0.13, 0.015, 0.45);
  const tailL = new THREE.Mesh(tailGeo, satin);
  tailL.position.set(-0.1, 0, 0.26);
  tailL.rotation.set(0, 0.35, -0.1);
  const tailR = new THREE.Mesh(tailGeo, satin);
  tailR.position.set(0.1, 0, 0.26);
  tailR.rotation.set(0, -0.35, 0.1);
  bow.add(loopL, loopR, knot, tailL, tailR);
  pulse.add(bow);

  // Decorative packaging parts
  const decor = new THREE.Group();
  decor.name = 'DecorParts';
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.025, 48), gold);
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, baseY, d / 2 + 0.02);
  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.19, 0.008), ivory);
  tag.position.set(0.38, 0.25, d / 2 + 0.008);
  tag.rotation.set(0, 0, -0.18);
  decor.add(seal, tag);
  pulse.add(decor);

  // Contact shadow (not part of the explosion; follows the box only while assembled)
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = baseY - baseH / 2 - 0.08;
  root.add(shadow);

  // Explosion offsets are long enough (8–11 local units) that every part fully leaves the viewport.
  const parts: ExplodablePart[] = [
    part(lid, [1.6, 9.5, 1.2], [-2.2, 1.4, 0.9]),
    part(base, [2.5, -9, 2], [0.9, -1.2, 0.4]),
    part(bandBaseX, [-14, -1.5, 3], [0.6, 1.2, 2.4]),
    part(bandBaseZ, [10.5, -3, -1], [1.4, -0.8, -1.8]),
    part(bandLidX, [-8.5, 6.5, 1], [1.8, 0.4, 2.6]),
    part(bandLidZ, [8, 7.5, 0.5], [-1.2, 1.1, -2.2]),
    part(bow, [-1.5, 11, 2.5], [1.2, 4.2, 0.8]),
    part(seal, [-6, -7.5, 4], [3.2, 0.6, 0]),
    part(tag, [9, 2, 4.5], [0.8, 3, 1.6]),
  ];

  const dispose = () => {
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) mesh.geometry.dispose();
    });
    [paper, lidPaper, gold, satin, tissue, ivory, shadowMat, filigree].forEach((m) => m.dispose());
    filigreeTex.dispose();
    noise.dispose();
    shadowTex.dispose();
  };

  return { root, pulse, base, lid, ribbon, bow, decor, parts, shadowMat, gold, dispose };
}

/** Deterministic explosion: e = 0 restores the exact assembled box; e = 1 = every part off-screen. */
export function applyExplosion(box: GiftBox, e: number, time: number): void {
  box.parts.forEach((pt, idx) => {
    pt.obj.position.copy(pt.restPos).addScaledVector(pt.offPos, e);
    const drift = Math.sin(time * 0.6 + idx) * 0.06 * e;
    pt.obj.rotation.set(
      pt.restRot.x + pt.offRot.x * e + drift,
      pt.restRot.y + pt.offRot.y * e,
      pt.restRot.z + pt.offRot.z * e - drift,
    );
  });
}