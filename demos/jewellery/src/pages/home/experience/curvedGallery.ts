import * as THREE from 'three';

/** Panel layout in screen pixels (computed by the Stage scroll logic). */
export interface PanelState {
  x: number;
  w: number;
  clip: number;
  visible: boolean;
  alpha?: number;
}

/** Cylinder: axis sits in front of the box, so the screen wraps gently around it. */
const R = 9.5;
const Z_CENTER = -3.2;
const Y_CENTER = 0.12;
const SEG_X = 96;
const SEG_Y = 4;

interface Panel {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  clip: { value: number };
  shade: { value: number };
  tex: THREE.Texture;
}

/**
 * Wide photographic screens bent on a large-radius cylinder (concave toward the viewer).
 * One shared, finely segmented geometry; each panel slides along the arc by rotating
 * around the cylinder axis, so the texture is never stretched. Collection is a fragment
 * discard along the arc (uv.x), hidden behind the box body.
 */
export class CurvedGallery {
  readonly group = new THREE.Group();

  private panels: Panel[] = [];

  private geo: THREE.BufferGeometry | null = null;

  private key = '';

  constructor(srcs: string[]) {
    this.group.position.set(0, Y_CENTER, Z_CENTER + R);
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    srcs.forEach((src) => {
      const tex = loader.load(src);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      const clip = { value: 0 };
      const shade = { value: 1 };
      const mat = new THREE.MeshBasicMaterial({
        map: tex, toneMapped: false, transparent: true, side: THREE.DoubleSide,
      });
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uClip = clip;
        sh.uniforms.uShade = shade;
        sh.fragmentShader = `uniform float uClip;\nuniform float uShade;\n${sh.fragmentShader}`
          .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n  if (vMapUv.x < uClip) discard;')
          .replace(
            '#include <opaque_fragment>',
            // Soft vignette toward the top/bottom edges reads as light falloff on a real screen.
            'float edgeV = smoothstep(0.0, 0.18, vMapUv.y) * smoothstep(1.0, 0.82, vMapUv.y);\n  outgoingLight *= uShade * mix(0.82, 1.0, edgeV);\n#include <opaque_fragment>',
          );
      };
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
      mesh.visible = false;
      mesh.renderOrder = -1;
      this.group.add(mesh);
      this.panels.push({ mesh, mat, clip, shade, tex });
    });
  }

  /** Rebuild the bent geometry when the panel size changes (resize only). */
  private ensureGeo(arcW: number, h: number): void {
    const k = `${arcW.toFixed(4)}:${h.toFixed(4)}`;
    if (k === this.key && this.geo) return;
    this.key = k;
    this.geo?.dispose();
    const g = new THREE.PlaneGeometry(1, 1, SEG_X, SEG_Y);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const u = pos.getX(i) + 0.5; // 0..1 along the arc
      const v = pos.getY(i);
      const th = (u * arcW) / R;
      pos.setXYZ(i, R * Math.sin(th), v * h, -R * Math.cos(th));
    }
    g.computeVertexNormals();
    this.geo = g;
    this.panels.forEach((p) => { p.mesh.geometry = g; });
  }

  /**
   * @param states pixel layout per panel
   * @param W viewport width (px)
   * @param pxToWorld world units per pixel on the screen centre plane
   * @param imgH panel height in px
   */
  update(states: PanelState[], W: number, pxToWorld: number, imgH: number, opacity: number, mobile: boolean): void {
    if (!states.length) return;
    this.ensureGeo(states[0].w * pxToWorld, imgH * pxToWorld);
    const limit = R * 1.05;
    this.panels.forEach((p, i) => {
      const s = states[i];
      if (!s || !s.visible || opacity < 0.005) {
        p.mesh.visible = false;
        return;
      }
      const sLeft = (s.x - W / 2) * pxToWorld;
      const arcW = s.w * pxToWorld;
      if (sLeft > limit || sLeft + arcW < -limit) {
        p.mesh.visible = false;
        return;
      }
      p.mesh.visible = true;
      p.mesh.rotation.y = -sLeft / R;
      p.clip.value = Math.min(1, s.clip / s.w);
      // Screens further round the curve sit slightly in shadow, keeping the box the brightest object.
      const mid = (sLeft + arcW / 2) / (R * 0.75);
      p.shade.value = mobile ? 0.96 : 1 - 0.16 * Math.min(1, mid * mid);
      p.mat.opacity = opacity * (s.alpha ?? 1);
    });
  }

  dispose(): void {
    this.geo?.dispose();
    this.panels.forEach((p) => { p.mat.dispose(); p.tex.dispose(); });
  }
}

export const GALLERY_Z = Z_CENTER;