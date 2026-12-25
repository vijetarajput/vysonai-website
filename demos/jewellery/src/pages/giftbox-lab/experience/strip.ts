import * as THREE from 'three';

export interface StripOptions {
  width: number;
  widthSegs?: number;
  closed?: boolean;
  /** Edge lift as a fraction of width — gives satin a soft cupped profile. */
  cup?: number;
  /** V-cut depth at the end of an open strip. */
  notch?: number;
  taper?: (t: number) => number;
}

/**
 * Builds a ribbon surface along a polyline. widthDir returns the desired width direction
 * for each sample; it is orthogonalised against the tangent so the strip never twists.
 */
export function buildStrip(
  points: THREE.Vector3[],
  widthDir: (tangent: THREE.Vector3) => THREE.Vector3,
  o: StripOptions,
): THREE.BufferGeometry {
  const ws = o.widthSegs ?? 4;
  const n = points.length;
  const rows = o.closed ? n + 1 : n;
  const pos = new Float32Array(rows * (ws + 1) * 3);
  const uv = new Float32Array(rows * (ws + 1) * 2);
  const T = new THREE.Vector3();
  const W = new THREE.Vector3();
  const N = new THREE.Vector3();
  const p = new THREE.Vector3();
  let len = 0;

  for (let r = 0; r < rows; r += 1) {
    const i = r % n;
    const prev = points[o.closed ? (i - 1 + n) % n : Math.max(i - 1, 0)];
    const next = points[o.closed ? (i + 1) % n : Math.min(i + 1, n - 1)];
    T.subVectors(next, prev).normalize();
    W.copy(widthDir(T));
    W.addScaledVector(T, -W.dot(T)).normalize();
    N.crossVectors(T, W).normalize();
    if (r > 0) len += points[i].distanceTo(points[(r - 1) % n]);
    const t = r / (rows - 1);
    const w = o.width * (o.taper ? o.taper(t) : 1);
    for (let j = 0; j <= ws; j += 1) {
      const u = j / ws - 0.5;
      p.copy(points[i]).addScaledVector(W, u * w).addScaledVector(N, (o.cup ?? 0) * 4 * u * u * w);
      if (!o.closed && r === rows - 1 && o.notch) p.addScaledVector(T, -o.notch * (1 - Math.abs(2 * u)));
      const k = r * (ws + 1) + j;
      pos[k * 3] = p.x;
      pos[k * 3 + 1] = p.y;
      pos[k * 3 + 2] = p.z;
      uv[k * 2] = j / ws;
      uv[k * 2 + 1] = len / o.width;
    }
  }

  const idx: number[] = [];
  for (let r = 0; r < rows - 1; r += 1) {
    for (let j = 0; j < ws; j += 1) {
      const a = r * (ws + 1) + j;
      const b = a + ws + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Closed rounded-rectangle outline (no duplicated end point). */
export function roundedRect(ha: number, hb: number, r: number, arcSeg = 8, sideSeg = 32): THREE.Vector2[] {
  const out: THREE.Vector2[] = [];
  const cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  cs.forEach(([sx, sy], i) => {
    const cx = sx * (ha - r);
    const cy = sy * (hb - r);
    const a0 = (i * Math.PI) / 2;
    for (let k = 0; k <= arcSeg; k += 1) {
      const a = a0 + (k / arcSeg) * (Math.PI / 2);
      out.push(new THREE.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
    }
    const [nx, ny] = cs[(i + 1) % 4];
    const na = ((i + 1) * Math.PI) / 2;
    const end = new THREE.Vector2(cx + Math.cos(na) * r, cy + Math.sin(na) * r);
    const nStart = new THREE.Vector2(nx * (ha - r) + Math.cos(na) * r, ny * (hb - r) + Math.sin(na) * r);
    for (let k = 1; k < sideSeg; k += 1) out.push(end.clone().lerp(nStart, k / sideSeg));
  });
  return out;
}