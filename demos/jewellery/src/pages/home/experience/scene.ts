import * as THREE from 'three';
import {
  createGiftBoxV3, applyGiftBoxV3, DIM, type GiftBoxV3,
} from '@/pages/giftbox-lab/experience/giftBoxV3';
import { buildStudioEnv } from '@/pages/giftbox-lab/components/LabViewport';
import { T, lerp, range, pulseCurve, getEase } from './timeline';
import { CurvedGallery, GALLERY_Z, type PanelState } from './curvedGallery';

export interface BoxScreen {
  x: number;
  y: number;
  half: number;
}

const TAU = Math.PI * 2;
const splitEase = getEase('power2.inOut');
const explodeEase = getEase('power2.out');
const settleEase = getEase('sine.inOut');

const makeContactTexture = (): THREE.CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
    // Tight dark occlusion core + soft wide falloff → the box sits on the surface.
    g.addColorStop(0, 'rgba(32,6,12,0.72)');
    g.addColorStop(0.2, 'rgba(32,6,12,0.46)');
    g.addColorStop(0.55, 'rgba(32,6,12,0.16)');
    g.addColorStop(1, 'rgba(22,3,9,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
};

/** Warm, soft light pool behind the box — ties it to the paper set's stage lighting. */
const makeHaloTexture = (): THREE.CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,220,185,0.32)');
    g.addColorStop(0.45, 'rgba(255,180,145,0.08)');
    g.addColorStop(1, 'rgba(255,150,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

/** Confetti burst (party-popper flakes) released when the lid opens. */
const CONFETTI = 160;
const CONFETTI_COLORS = ['#e9d1a2', '#f6e7c4', '#d4a85a', '#c83a58', '#ffffff', '#b8862f'];

export class GiftScene {
  private confetti: THREE.InstancedMesh;

  private confettiMat: THREE.MeshBasicMaterial;

  /** Per flake: dirX, dirY, dirZ, speed, delay, spinX, spinY, spinZ, size, aspect. */
  private confettiSeed: number[][] = [];

  private dummy = new THREE.Object3D();

  private renderer: THREE.WebGLRenderer;

  private scene = new THREE.Scene();

  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

  private root = new THREE.Group();

  private pulse = new THREE.Group();

  private box: GiftBoxV3;

  private contactMat: THREE.MeshBasicMaterial;

  private contactTex: THREE.CanvasTexture;

  private contact: THREE.Mesh;

  private glow: THREE.PointLight;

  readonly gallery: CurvedGallery;

  private halo: THREE.Mesh;

  private haloMat: THREE.MeshBasicMaterial;

  private pmrem: THREE.PMREMGenerator;

  private envTex: THREE.Texture;

  private envDispose: () => void;

  private autoAngle = 0;

  /** Time-driven feedback: scroll only triggers it, so fast scrolling can't make it stutter or flash. */
  private lastP = -1;

  private energy = 0;

  private level = 0;

  private glowLevel = 0;

  private frontTarget = TAU;

  private w = 0;

  private h = 0;

  private a = new THREE.Vector3();

  private b = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement, gallerySrcs: string[] = []) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor(0x000000, 0);

    this.camera.position.set(0, 0, 8);
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    const studio = buildStudioEnv(true);
    this.envTex = this.pmrem.fromScene(studio.scene, 0.02).texture;
    this.envDispose = studio.dispose;
    this.scene.environment = this.envTex;
    this.scene.environmentIntensity = 0.7;

    // Box-local lighting (photos are unlit, so this never over-exposes the gallery).
    // Key: large soft light from upper-left front — lights the top most, the front strongly.
    // Key: large soft window-display light, upper-left front.
    const key = new THREE.DirectionalLight('#fff1e4', 3.0);
    key.position.set(-3.6, 4.6, 5.6);
    // Soft area-like spread of the key so the front face gets a gentle gradient, not a flat fill.
    const keySoft = new THREE.DirectionalLight('#ffeedd', 1.05);
    keySoft.position.set(-1.4, 3.2, 6.4);
    // Fill: weak, front-right.
    const fill = new THREE.DirectionalLight('#fff8f2', 0.55);
    fill.position.set(3.8, 0.8, 4.8);
    this.scene.add(keySoft);
    // Red bounce from the paper set below/around.
    const hemi = new THREE.HemisphereLight('#fff6ee', '#5a1420', 0.45);
    this.scene.add(hemi);
    // Restrained warm rims separate the silhouette from the red backdrop.
    // Back-top rim: outlines lid edge, bow and silhouette against the backdrop.
    // Back-top-right rim: lid edge, right silhouette, corners, ribbon folds — restrained, no glow outline.
    const rim = new THREE.DirectionalLight('#f2c194', 2.2);
    rim.position.set(2.4, 4.8, -3.8);
    const kick = new THREE.DirectionalLight('#ffe2c4', 0.9);
    kick.position.set(-3.0, 1.8, -3.0);
    this.scene.add(key, fill, rim, kick);

    this.box = createGiftBoxV3('studio');
    // Hero-only finish: brighter lacquered leather + mirror-like gold foil, like a luxury jewelry case.
    const tuned = new Set<THREE.Material>();
    this.box.root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => {
        if (tuned.has(m) || !(m instanceof THREE.MeshPhysicalMaterial)) return;
        tuned.add(m);
        if (m.metalness >= 0.9) {
          // Champagne satin ribbon: fine directional (anisotropic) sheen, not a mirror.
          m.envMapIntensity = 1.55;
          m.color.set('#e4c998');
          m.roughness = 0.36;
          m.anisotropy = 0.75;
          m.anisotropyRotation = Math.PI / 2;
          m.sheen = 0.5;
          m.sheenColor.set('#fff1d6');
          m.sheenRoughness = 0.35;
          m.clearcoat = 0;
        } else if (m.metalness === 0 && m.clearcoat > 0 && !m.map) {
          // Fine coated paper: matte body with a soft, broad, low reflection (no plastic gloss).
          // Litchi (pebble-grain) leather: an even, waxy overall sheen that is broken up by
          // the grain itself — the coat follows the pebbles, so there's no smooth plastic sheet.
          m.color.set('#961736');
          m.normalScale.set(0.75, 0.75);
          m.roughness = 0.7; // multiplies the grain roughness map: pebble tops polish, creases stay matte
          m.clearcoat = 0.32;
          m.clearcoatRoughness = 0.42;
          if (m.normalMap) {
            m.clearcoatNormalMap = m.normalMap;
            m.clearcoatNormalScale = new THREE.Vector2(0.6, 0.6);
          }
          m.specularIntensity = 0.32;
          m.specularColor.set('#f1d6cf');
          m.sheen = 0.5;
          m.sheenRoughness = 0.5;
          m.sheenColor.set('#d17b8e');
          m.envMapIntensity = 0.8;
          m.needsUpdate = true;
        } else if (m.metalness > 0 && m.metalness < 0.9) {
          m.envMapIntensity = 0.9;
        }
      });
    });
    this.pulse.add(this.box.root);
    this.root.add(this.pulse);

    this.contactTex = makeContactTexture();
    this.contactMat = new THREE.MeshBasicMaterial({ map: this.contactTex, transparent: true, depthWrite: false });
    this.contact = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.7), this.contactMat);
    this.contact.rotation.x = -Math.PI / 2;
    this.contact.position.y = -DIM.h / 2 - 0.01;
    this.root.add(this.contact);
    this.scene.add(this.root);

    this.haloMat = new THREE.MeshBasicMaterial({
      map: makeHaloTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    });
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.haloMat);
    this.halo.position.set(-0.2, 0.3, -1.4);
    this.halo.renderOrder = 0;
    this.scene.add(this.halo);

    // Confetti: upward cone burst, each flake with its own spin, size and colour.
    this.confettiMat = new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide, transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    });
    this.confetti = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.confettiMat, CONFETTI);
    const col = new THREE.Color();
    for (let i = 0; i < CONFETTI; i += 1) {
      const a = THREE.MathUtils.lerp(0.18, Math.PI - 0.18, Math.random());
      this.confettiSeed.push([
        Math.cos(a) * 1.1, 0.9 + Math.sin(a) * 1.3, (Math.random() - 0.2) * 0.9,
        0.7 + Math.random() * 1.1, Math.random() * 0.25,
        (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 10,
        0.5 + Math.random() * 0.8, Math.random() < 0.3 ? 1 : 0.35 + Math.random() * 0.3,
      ]);
      col.set(CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
      this.confetti.setColorAt(i, col);
    }
    if (this.confetti.instanceColor) this.confetti.instanceColor.needsUpdate = true;
    this.confetti.visible = false;
    this.confetti.frustumCulled = false;
    this.scene.add(this.confetti);

    this.gallery = new CurvedGallery(gallerySrcs);
    this.scene.add(this.gallery.group);

    this.glow = new THREE.PointLight(0xffc98a, 0, 6, 2);
    this.glow.position.set(0, 0.2, 1.6);
    this.scene.add(this.glow);
  }

  resize(w: number, h: number): void {
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** World units per screen pixel on the gallery's centre plane. */
  galleryPxToWorld(): number {
    const d = 8 - GALLERY_Z;
    return (2 * d * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))) / Math.max(1, this.h);
  }

  update(
    p: number,
    dt: number,
    time: number,
    mobile: boolean,
    panels: PanelState[] = [],
    imgH = 0,
    galleryOpacity = 1,
  ): BoxScreen {
    this.gallery.update(panels, this.w, this.galleryPxToWorld(), imgH, galleryOpacity, mobile);
    const { camera, root } = this;

    const k = settleEase(range(p, 0, T.introEnd * 0.85));
    if (k <= 0) this.frontTarget = Math.ceil((this.autoAngle + 0.6) / TAU) * TAU;
    this.autoAngle = Math.min(this.autoAngle + dt * 0.42 * (1 - k), this.frontTarget - 0.02);
    const rotY = lerp(this.autoAngle, this.frontTarget, k);

    const step = Math.min(Math.max(dt, 0), 0.05);
    if (this.lastP >= 0) {
      const lo = Math.min(this.lastP, p);
      const hi = Math.max(this.lastP, p);
      if (hi > lo && p > this.lastP) {
        T.collect.forEach((c) => { if (c.absorb > lo && c.absorb <= hi) this.energy += 1; });
        if (T.finalPulse.start > lo && T.finalPulse.start <= hi) this.energy += 0.5;
      }
    }
    this.lastP = p;
    // Several collections in one fast flick merge into one longer swell instead of flickering.
    this.energy = Math.min(this.energy, 1.3);
    // Smooth attack toward the energy, energy drains slowly → soft rise, long gentle fall.
    this.level += (this.energy - this.level) * (1 - Math.exp(-step * 16));
    this.energy *= Math.exp(-step * 3.2);
    const lvl = Math.min(this.level, 1.2);
    const pulse = lvl * 0.12;
    const glow = lvl;

    const s = splitEase(range(p, T.split[0], T.split[1]));
    const e = explodeEase(range(p, T.explode[0], T.explode[1]));

    const vh = 2 * 8 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const vw = vh * camera.aspect;
    const bob = Math.sin(time * 0.9) * 0.05 * (1 - s);
    // Desktop: centre of the right half, box centre on the bottom edge → only the upper half shows.
    const split = mobile ? [0, vh * 0.2] : [vw * 0.25, -vh * 0.5];

    root.position.set(lerp(0, split[0], s), lerp(bob, split[1], s), 0);
    // V3 is 1.5 units tall → scaled so it fills ~56% of the hero height like before.
    const vanish = 1 - range(e, 0.85, 1);
    // Starts small, grows to full size through the collection, then the split shrinks it as before.
    const grow = settleEase(range(p, 0, T.split[0]));
    const full = mobile ? 1.05 : 2.05;
    // Starts taller than the screens behind it (~40% of the viewport height).
    const scale = full * lerp(0.62, 1, grow) * lerp(1, mobile ? 0.62 : 0.85, s) * vanish;
    root.scale.setScalar(Math.max(scale, 0.0001));
    this.pulse.scale.setScalar(1 + pulse);
    root.rotation.set(
      lerp(lerp(0.12, 0.05, k), mobile ? 0.2 : 0, s),
      // One full turn while travelling, landing square to the camera (front view).
      rotY + (mobile ? lerp(0, -0.6, s) : s * TAU),
      0,
    );

    // The "explosion" phase now plays V3's own unwrap: ribbons slip, lid opens, box exits.
    applyGiftBoxV3(this.box, e);
    root.visible = e < 0.999;
    this.contactMat.opacity = Math.max(0, (1 + pulse * 1.6) * (1 - e));
    this.box.glow.intensity += glow * 2;
    const glowTarget = glow * 9 + pulseCurve(p, T.explode[0], 0.05) * 12;
    this.glowLevel += (glowTarget - this.glowLevel) * (1 - Math.exp(-step * 14));
    this.glow.intensity = this.glowLevel;
    const hs = scale * 2.6 * (1 + pulse * 0.8);
    this.halo.scale.set(hs * 1.3, hs, 1);
    this.halo.position.x = root.position.x - 0.2 * scale;
    this.halo.position.y = root.position.y + 0.15 * scale;
    // Party-popper confetti bursting out of the opening lid (scroll-driven, reversible).
    const base = scale / Math.max(vanish, 0.0001);
    const st = range(e, 0.2, 1);
    const env = Math.min(1, st * 10) * (1 - range(st, 0.72, 1));
    this.confetti.visible = env > 0.001;
    if (this.confetti.visible) {
      const ox = root.position.x;
      const oy = root.position.y + (DIM.h / 2) * base * 0.9;
      const spread = base * 1.6;
      const d = this.dummy;
      this.confettiSeed.forEach((sd, i) => {
        const t = range(st, sd[4], 1);
        // Fast pop that decelerates, then gravity pulls the flakes down with a gentle flutter.
        const burst = (1 - (1 - t) ** 3) * sd[3] * spread;
        const fall = t * t * base * 1.4;
        d.position.set(
          ox + sd[0] * burst + Math.sin(time * 2 + i) * 0.03 * base * t,
          oy + sd[1] * burst - fall,
          sd[2] * burst,
        );
        const spin = t * 3 + time * 0.6;
        d.rotation.set(sd[5] * spin * 0.3, sd[6] * spin * 0.3, sd[7] * spin * 0.3);
        const sz = 0.045 * base * sd[8] * (t > 0 ? 1 : 0);
        d.scale.set(sz, sz * sd[9], 1);
        d.updateMatrix();
        this.confetti.setMatrixAt(i, d.matrix);
      });
      this.confetti.instanceMatrix.needsUpdate = true;
      this.confettiMat.opacity = env;
    }
    this.haloMat.opacity = (0.35 + glow * 0.7) * (1 - e) * (1 - s * 0.6);

    // Hero framing nudge: shifts the whole middle area down slightly, fading out as the split begins.
    const heroShift = this.h * 0.04 * (1 - s);
    if (mobile || s <= 0) {
      camera.setViewOffset(this.w, this.h, 0, -heroShift, this.w, this.h);
      camera.position.set(mobile ? lerp(0, 0.3, s) : 0, 0, 8);
      camera.lookAt(0, 0, 0);
    } else {
      // Aim the camera straight at the box (front view, gentle top-down), then shift the
      // frame so it still lands bottom-right — no off-axis perspective skew.
      const tx = root.position.x * s;
      const ty = root.position.y * s;
      camera.position.set(tx, ty + 1.1 * s, 8);
      camera.lookAt(tx, ty, 0);
      camera.setViewOffset(this.w, this.h, -this.w * 0.25 * s, -this.h * 0.5 * s - heroShift, this.w, this.h);
    }
    this.renderer.render(this.scene, camera);

    this.pulse.getWorldPosition(this.a);
    this.b.copy(this.a);
    this.b.x += (DIM.w / 2) * scale * (1 + pulse);
    this.a.project(camera);
    this.b.project(camera);
    return {
      x: (this.a.x * 0.5 + 0.5) * this.w,
      y: (-this.a.y * 0.5 + 0.5) * this.h,
      half: Math.abs(this.b.x - this.a.x) * 0.5 * this.w,
    };
  }

  dispose(): void {
    this.box.dispose();
    this.gallery.dispose();
    this.confetti.geometry.dispose();
    this.confettiMat.dispose();
    this.confetti.dispose();
    this.halo.geometry.dispose();
    this.haloMat.map?.dispose();
    this.haloMat.dispose();
    this.contact.geometry.dispose();
    this.contactMat.dispose();
    this.contactTex.dispose();
    this.envTex.dispose();
    this.envDispose();
    this.pmrem.dispose();
    this.renderer.dispose();
  }
}