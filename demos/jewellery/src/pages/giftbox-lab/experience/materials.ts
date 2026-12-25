import * as THREE from 'three';

export type MaterialQuality = 'v3' | 'studio';

const makeCanvas = (w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) draw(ctx);
  return c;
};

const tex = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
};

const canvasTex = (w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) => tex(makeCanvas(w, h, draw));

const repeatTex = (t: THREE.Texture, x: number, y: number) => {
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(x, y);
  return t;
};

/** Converts a grayscale height canvas into a tangent-space normal map (Sobel). */
const heightToNormal = (src: HTMLCanvasElement, strength: number, blurPx = 0) => {
  const { width: w, height: h } = src;
  const tmp = makeCanvas(w, h, (ctx) => {
    if (blurPx > 0) ctx.filter = `blur(${blurPx}px)`;
    ctx.drawImage(src, 0, 0);
  });
  const sctx = tmp.getContext('2d');
  const out = makeCanvas(w, h, () => undefined);
  const octx = out.getContext('2d');
  if (!sctx || !octx) return tex(out);
  const d = sctx.getImageData(0, 0, w, h).data;
  const o = octx.createImageData(w, h);
  const H = (x: number, y: number) => d[((((y + h) % h) * w) + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * w + x) * 4;
      o.data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      o.data[i + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      o.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      o.data[i + 3] = 255;
    }
  }
  octx.putImageData(o, 0, 0);
  return tex(out);
};

/* ---------- Legacy V3 maps (kept for side-by-side comparison) ---------- */

const makeFibreCanvas = () => makeCanvas(512, 512, (ctx) => {
  const img = ctx.createImageData(512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 185 + (Math.random() - 0.5) * 22;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  for (let i = 0; i < 1400; i += 1) {
    const v = Math.random() > 0.5 ? 215 : 160;
    ctx.strokeStyle = `rgba(${v},${v},${v},0.18)`;
    ctx.lineWidth = 0.6 + Math.random() * 0.8;
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const a = Math.random() * Math.PI;
    const l = 3 + Math.random() * 10;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
});

const makeRibsCanvas = () => makeCanvas(512, 64, (ctx) => {
  ctx.fillStyle = 'rgb(128,128,128)';
  ctx.fillRect(0, 0, 512, 64);
  for (let x = 0; x < 512; x += 16) {
    const g = ctx.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0, 'rgb(118,118,118)');
    g.addColorStop(0.5, 'rgb(150,150,150)');
    g.addColorStop(1, 'rgb(118,118,118)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 16, 64);
  }
});

/* ---------- Studio maps ---------- */

/** Dyed-paper height: fine tooth + soft fibre strokes + very gentle cloudiness (no large noise). */
const makePaperHeight = () => makeCanvas(512, 512, (ctx) => {
  const img = ctx.createImageData(512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 30;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  ctx.filter = 'blur(0.6px)';
  ctx.drawImage(ctx.canvas, 0, 0);
  ctx.filter = 'none';
  for (let i = 0; i < 2600; i += 1) {
    const v = Math.random() > 0.5 ? 170 : 95;
    ctx.strokeStyle = `rgba(${v},${v},${v},0.16)`;
    ctx.lineWidth = 0.5 + Math.random() * 0.7;
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const a = Math.random() * Math.PI;
    const l = 4 + Math.random() * 14;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a + 0.3) * l * 0.5, y + Math.sin(a + 0.3) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
});

/** Roughness 0.78–0.92 with gentle mottling, mapped onto material.roughness = 1. */
const makePaperRough = () => makeCanvas(256, 256, (ctx) => {
  ctx.fillStyle = 'rgb(220,220,220)';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i += 1) {
    const v = 199 + Math.random() * 36;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${v},${v},${v},0.35)`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 6 + Math.random() * 22;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(r, r);
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  const img = ctx.getImageData(0, 0, 256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.min(235, Math.max(199, img.data[i] + (Math.random() - 0.5) * 10));
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
  }
  ctx.putImageData(img, 0, 0);
});

/**
 * Litchi / pebble-grain leather height (tileable): dark creases with densely packed,
 * irregular rounded pebbles of varied size, plus a faint micro-pore layer.
 */
const makeLeatherHeight = () => makeCanvas(512, 512, (ctx) => {
  const S = 512;
  ctx.fillStyle = 'rgb(70,70,70)';
  ctx.fillRect(0, 0, S, S);
  const pebble = (x: number, y: number, r: number, v: number, rot: number, sq: number) => {
    [-S, 0, S].forEach((ox) => [-S, 0, S].forEach((oy) => {
      const cx = x + ox;
      const cy = y + oy;
      if (cx < -r * 2 || cx > S + r * 2 || cy < -r * 2 || cy > S + r * 2) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(1, sq);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, `rgb(${v},${v},${v})`);
      g.addColorStop(0.6, `rgb(${v - 18},${v - 18},${v - 18})`);
      g.addColorStop(1, 'rgba(70,70,70,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }));
  };
  // Larger pebbles first, then smaller ones fill the gaps
  for (let i = 0; i < 520; i += 1) {
    pebble(Math.random() * S, Math.random() * S, 9 + Math.random() * 7, 175 + Math.random() * 40, Math.random() * Math.PI, 0.7 + Math.random() * 0.3);
  }
  for (let i = 0; i < 900; i += 1) {
    pebble(Math.random() * S, Math.random() * S, 4 + Math.random() * 4, 150 + Math.random() * 40, Math.random() * Math.PI, 0.75 + Math.random() * 0.25);
  }
  // Micro pores
  const img = ctx.getImageData(0, 0, S, S);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.max(0, Math.min(255, img.data[i] + (Math.random() - 0.5) * 14));
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
  }
  ctx.putImageData(img, 0, 0);
});

/** Leather roughness from the grain: pebble tops slightly polished, creases more matte. */
const makeLeatherRough = (height: HTMLCanvasElement) => makeCanvas(512, 512, (ctx) => {
  ctx.drawImage(height, 0, 0);
  const img = ctx.getImageData(0, 0, 512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const h = img.data[i] / 255;
    // ~0.82 in creases → ~0.58 on pebble tops (material.roughness = 1)
    const v = Math.round((0.86 - h * 0.3) * 255);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
  }
  ctx.putImageData(img, 0, 0);
});

/** Pressed vertical ribs, softened, for the base (height). */
const makeRibHeight = () => makeCanvas(512, 64, (ctx) => {
  ctx.fillStyle = 'rgb(128,128,128)';
  ctx.fillRect(0, 0, 512, 64);
  for (let x = 0; x < 512; x += 16) {
    const g = ctx.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0, 'rgb(112,112,112)');
    g.addColorStop(0.5, 'rgb(150,150,150)');
    g.addColorStop(1, 'rgb(112,112,112)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 16, 64);
  }
});

/** Satin weave: fine warp threads along the length with slight irregularity. */
const makeWeaveHeight = () => makeCanvas(128, 128, (ctx) => {
  ctx.fillStyle = 'rgb(128,128,128)';
  ctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 2) {
    const v = 140 + Math.random() * 40;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, 0, 1, 128);
  }
  for (let y = 0; y < 128; y += 16) {
    ctx.fillStyle = 'rgba(90,90,90,0.18)';
    ctx.fillRect(0, y, 128, 1);
  }
});

/** Satin roughness: warp threads catch light (lower), weft gaps scatter (higher). */
const makeWeaveRough = () => makeCanvas(64, 64, (ctx) => {
  ctx.fillStyle = 'rgb(150,150,150)';
  ctx.fillRect(0, 0, 64, 64);
  for (let x = 0; x < 64; x += 2) {
    ctx.fillStyle = `rgb(${105 + Math.random() * 25},${105 + Math.random() * 25},${105 + Math.random() * 25})`;
    ctx.fillRect(x, 0, 1, 64);
  }
});

const spaced = (s: string) => s.split('').join(' ');

/** Foil artwork for the lid front (white = foil). Plane is w × lidH. */
const makeLidFoilCanvas = () => makeCanvas(2048, 600, (ctx) => {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 2048, 600);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '400 100px Georgia, "Times New Roman", serif';
  ctx.fillText(spaced('AURÉLE'), 600, 268);
  ctx.fillRect(500, 344, 200, 3);
  ctx.font = '400 30px Georgia, serif';
  ctx.fillText(spaced('ÉDITION DES FÊTES · 2026'), 600, 400);
});

const makeBaseFoilCanvas = () => makeCanvas(920, 1230, (ctx) => {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 920, 1230);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, 840, 1150);
  ctx.lineWidth = 1.4;
  ctx.strokeRect(52, 52, 816, 1126);
  ctx.fillStyle = '#fff';
  ctx.font = '400 20px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(spaced('N° 01 — HOLIDAY'), 84, 1140);
});

/** Foil foil-sheen variation: soft streaks so the metal never reads as a flat yellow fill. */
const makeFoilRough = () => makeCanvas(256, 64, (ctx) => {
  for (let x = 0; x < 256; x += 1) {
    const v = 70 + Math.sin(x * 0.07) * 18 + Math.random() * 14;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, 0, 1, 64);
  }
});

const makeTagFace = () => {
  const t = canvasTex(768, 1176, (ctx) => {
    ctx.scale(2, 2);
    ctx.fillStyle = '#f4ebde';
    ctx.fillRect(0, 0, 384, 588);
    ctx.strokeStyle = '#b8955a';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(22, 70, 340, 496);
    ctx.fillStyle = '#7a1c3a';
    ctx.textAlign = 'center';
    ctx.font = '400 18px Georgia, serif';
    ctx.fillText(spaced('AURÉLE'), 192, 150);
    ctx.fillStyle = '#b8955a';
    ctx.fillRect(172, 176, 40, 1.2);
    ctx.fillStyle = '#5a1430';
    ctx.font = 'italic 46px Georgia, serif';
    ctx.fillText('For you', 192, 330);
    ctx.font = '400 14px Georgia, serif';
    ctx.fillStyle = '#8a6a4a';
    ctx.fillText(spaced('WITH LOVE, THIS SEASON'), 192, 470);
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

export function createMaterials(quality: MaterialQuality = 'studio') {
  const textures: THREE.Texture[] = [];
  const keep = <T extends THREE.Texture>(t: T) => { textures.push(t); return t; };
  const tagFace = keep(makeTagFace());
  const lidFoilCanvas = makeLidFoilCanvas();
  const baseFoilCanvas = makeBaseFoilCanvas();
  const lidFoilTex = keep(tex(lidFoilCanvas));
  const baseFoilTex = keep(tex(baseFoilCanvas));
  const studio = quality === 'studio';

  let lid: THREE.MeshPhysicalMaterial;
  let base: THREE.MeshPhysicalMaterial;
  let neck: THREE.MeshStandardMaterial;
  let lidFoil: THREE.MeshStandardMaterial;
  let baseFoil: THREE.MeshStandardMaterial;
  let satin: () => THREE.MeshPhysicalMaterial;
  let tagFaceMat: THREE.MeshStandardMaterial;
  let tagEdge: THREE.MeshStandardMaterial;
  let cord: THREE.MeshStandardMaterial;
  let eyelet: THREE.MeshStandardMaterial;

  if (!studio) {
    const fibre = keep(repeatTex(tex(makeFibreCanvas()), 3, 3));
    const ribs = keep(repeatTex(tex(makeRibsCanvas()), 3, 1));
    const weave = keep(repeatTex(canvasTex(64, 64, (ctx) => {
      ctx.fillStyle = 'rgb(128,128,128)';
      ctx.fillRect(0, 0, 64, 64);
      for (let x = 0; x < 64; x += 4) {
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(x, 0, 1, 64);
      }
    }), 1, 1));
    const paper = (bump: THREE.Texture, bumpScale: number) => new THREE.MeshPhysicalMaterial({
      color: '#8a1d3d',
      roughness: 1,
      roughnessMap: fibre,
      bumpMap: bump,
      bumpScale,
      sheen: 0.55,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color('#e9a4b4'),
      clearcoat: 0.05,
      clearcoatRoughness: 0.6,
    });
    lid = paper(fibre, 0.35);
    base = paper(ribs, 0.25);
    neck = new THREE.MeshStandardMaterial({ color: '#f2e6d8', roughness: 1, roughnessMap: fibre, bumpMap: fibre, bumpScale: 0.2 });
    const foil = (map: THREE.Texture) => new THREE.MeshStandardMaterial({
      color: '#d9b878', metalness: 1, roughness: 0.3, alphaMap: map, alphaTest: 0.5,
    });
    lidFoil = foil(lidFoilTex);
    baseFoil = foil(baseFoilTex);
    satin = () => new THREE.MeshPhysicalMaterial({
      color: '#d8ba82',
      metalness: 0.35,
      roughness: 0.34,
      bumpMap: weave,
      bumpScale: 0.12,
      sheen: 1,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color('#fff1d6'),
      anisotropy: 0.6,
      anisotropyRotation: Math.PI / 2,
      side: THREE.DoubleSide,
      transparent: true,
    });
    tagFaceMat = new THREE.MeshStandardMaterial({ map: tagFace, roughness: 0.9, transparent: true });
    tagEdge = new THREE.MeshStandardMaterial({ color: '#e9dccb', roughness: 0.95, transparent: true });
    cord = new THREE.MeshStandardMaterial({ color: '#c9a86c', metalness: 0.6, roughness: 0.45, transparent: true });
    eyelet = new THREE.MeshStandardMaterial({ color: '#d9b878', metalness: 1, roughness: 0.3, transparent: true });
  } else {
    const paperH = makePaperHeight();
    const paperN = keep(repeatTex(heightToNormal(paperH, 0.9, 0.4), 3, 3));
    const paperR = keep(repeatTex(tex(makePaperRough()), 2, 2));
    const ribN = keep(repeatTex(heightToNormal(makeRibHeight(), 1.4, 1.2), 3, 1));
    const weaveN = keep(repeatTex(heightToNormal(makeWeaveHeight(), 1.1), 1, 6));
    const weaveR = keep(repeatTex(tex(makeWeaveRough()), 1, 6));
    const foilR = keep(repeatTex(tex(makeFoilRough()), 2, 1));
    // Blurred foil artwork → bevelled normals: reads as pressed foil with a slight raised edge
    const lidFoilN = keep(heightToNormal(lidFoilCanvas, 2.2, 1.6));
    const baseFoilN = keep(heightToNormal(baseFoilCanvas, 1.8, 1.2));

    const paper = (normal: THREE.Texture, ns: number) => new THREE.MeshPhysicalMaterial({
      color: '#86183a',
      roughness: 1,
      roughnessMap: paperR,
      normalMap: normal,
      normalScale: new THREE.Vector2(ns, ns),
      // Dyed fibres scatter a faint lighter tone at grazing angles
      sheen: 0.35,
      sheenRoughness: 0.75,
      sheenColor: new THREE.Color('#c96a82'),
      specularIntensity: 0.35,
      specularColor: new THREE.Color('#ffe9ee'),
      envMapIntensity: 0.6,
    });
    void paper;
    void ribN;
    // Litchi-grain leather wrap for lid and base
    const leatherH = makeLeatherHeight();
    const leatherN = keep(repeatTex(heightToNormal(leatherH, 2.4, 0.5), 4, 4));
    const leatherR = keep(repeatTex(tex(makeLeatherRough(leatherH)), 4, 4));
    const leather = () => new THREE.MeshPhysicalMaterial({
      color: '#7e1535',
      roughness: 1,
      roughnessMap: leatherR,
      normalMap: leatherN,
      normalScale: new THREE.Vector2(0.55, 0.55),
      // Soft waxy finish of dyed leather, light rose sheen at grazing angles
      sheen: 0.45,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color('#d47a93'),
      specularIntensity: 0.55,
      specularColor: new THREE.Color('#ffe4ea'),
      clearcoat: 0.12,
      clearcoatRoughness: 0.55,
      envMapIntensity: 0.75,
    });
    lid = leather();
    base = leather();
    neck = new THREE.MeshStandardMaterial({
      color: '#efe2d2', roughness: 0.92, normalMap: paperN, normalScale: new THREE.Vector2(0.15, 0.15), envMapIntensity: 0.5,
    });
    const foil = (map: THREE.Texture, n: THREE.Texture) => new THREE.MeshPhysicalMaterial({
      color: '#d6b47a',
      metalness: 0.92,
      roughness: 1,
      roughnessMap: foilR,
      normalMap: n,
      normalScale: new THREE.Vector2(0.55, 0.55),
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
      alphaMap: map,
      alphaTest: 0.45,
      envMapIntensity: 1.1,
    });
    lidFoil = foil(lidFoilTex, lidFoilN);
    baseFoil = foil(baseFoilTex, baseFoilN);
    satin = () => new THREE.MeshPhysicalMaterial({
      color: '#d4b47e',
      metalness: 0.25,
      roughness: 1,
      roughnessMap: weaveR,
      normalMap: weaveN,
      normalScale: new THREE.Vector2(0.18, 0.18),
      // Directional satin highlight stretched along the ribbon length
      anisotropy: 0.85,
      anisotropyRotation: Math.PI / 2,
      sheen: 0.8,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color('#f3e2bf'),
      specularIntensity: 0.7,
      specularColor: new THREE.Color('#fff4dc'),
      envMapIntensity: 0.85,
      side: THREE.DoubleSide,
      transparent: true,
    });
    tagFaceMat = new THREE.MeshPhysicalMaterial({
      map: tagFace,
      roughness: 0.94,
      normalMap: paperN,
      normalScale: new THREE.Vector2(0.12, 0.12),
      sheen: 0.2,
      sheenRoughness: 0.9,
      sheenColor: new THREE.Color('#ffffff'),
      envMapIntensity: 0.5,
      transparent: true,
    });
    tagEdge = new THREE.MeshStandardMaterial({ color: '#e4d6c3', roughness: 0.97, transparent: true });
    cord = new THREE.MeshPhysicalMaterial({
      color: '#c4a46c', metalness: 0.3, roughness: 0.55, sheen: 0.6, sheenColor: new THREE.Color('#f1deb8'), transparent: true,
    });
    eyelet = new THREE.MeshStandardMaterial({ color: '#d6b47a', metalness: 0.95, roughness: 0.32, transparent: true });
  }

  const tissue = new THREE.MeshStandardMaterial({
    color: '#f7efe6', roughness: 0.95, emissive: new THREE.Color('#ffcf98'), emissiveIntensity: 0, side: THREE.DoubleSide,
  });
  const satinV = satin();
  const satinH = satin();

  const all = [lid, base, neck, tissue, lidFoil, baseFoil, satinV, satinH, cord, tagFaceMat, tagEdge, eyelet];

  return {
    lid,
    base,
    neck,
    tissue,
    lidFoil,
    baseFoil,
    satinV,
    satinH,
    cord,
    tagFaceMat,
    tagEdge,
    eyelet,
    tagFace,
    /** Materials that fade with the vertical ribbon group (bow + tag). */
    fadeV: [satinV, cord, tagFaceMat, tagEdge, eyelet],
    dispose: () => {
      all.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}