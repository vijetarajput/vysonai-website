import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  applyGiftBoxV3, createGiftBoxV3, smooth, DIM,
} from '@/pages/giftbox-lab/experience/giftBoxV3';
import type { MaterialQuality } from '@/pages/giftbox-lab/experience/materials';

export type LabView = 'three' | 'front' | 'ref';
export type LabLighting = 'legacy' | 'studio' | 'hero';

interface Props {
  progress: number;
  autoRotate: boolean;
  view: LabView;
  quality: MaterialQuality;
  lighting: LabLighting;
  interactive?: boolean;
}

export const VIEWS: Record<LabView, [number, number, number]> = {
  three: [2.1, 0.85, 4.3],
  front: [0, 0.2, 4.9],
  // Reference still: near-frontal, slightly high and right, tight crop
  ref: [0.45, 0.7, 4.6],
};

/** Studio HDR substitute: dark warm room with large emissive softboxes, prefiltered via PMREM. */
export const buildStudioEnv = (hero: boolean) => {
  const scene = new THREE.Scene();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const room = new THREE.BoxGeometry(20, 12, 20);
  const roomMat = new THREE.MeshBasicMaterial({ color: hero ? '#2a0c14' : '#141210', side: THREE.BackSide });
  geos.push(room);
  mats.push(roomMat);
  scene.add(new THREE.Mesh(room, roomMat));
  const panel = (w: number, h: number, color: string, k: number, pos: [number, number, number]) => {
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide });
    geos.push(g);
    mats.push(m);
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...pos);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  // Large key softbox upper-left front, neutral fill right, warm strip behind, soft top bounce
  panel(5, 4, '#fff4ea', 5.5, [-5, 4.5, 5]);
  panel(3, 4, hero ? '#ffdfe4' : '#f2f2f2', 1.4, [6, 1, 3]);
  panel(1.2, 6, '#ffe2bf', 3.2, [4, 2, -6]);
  panel(6, 6, hero ? '#ffd6dc' : '#ffffff', 0.6, [0, 5.9, 0]);
  return {
    scene,
    dispose: () => { geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); },
  };
};

export default function LabViewport({
  progress, autoRotate, view, quality, lighting, interactive = true,
}: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const live = useRef({ progress, autoRotate });
  live.current = { progress, autoRotate };
  const camRef = useRef<{ camera: THREE.PerspectiveCamera; controls: OrbitControls } | null>(null);
  const viewRef = useRef(view);
  viewRef.current = view;

  useEffect(() => {
    const el = mount.current;
    if (!el) return undefined;
    const legacy = lighting === 'legacy';
    const hero = lighting === 'hero';
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    // ACES compresses saturated reds; studio uses slightly lower exposure with stronger, softer key
    renderer.toneMappingExposure = legacy ? 0.95 : 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = legacy ? THREE.PCFSoftShadowMap : THREE.VSMShadowMap;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    let envDispose = () => undefined as void;
    let env: THREE.Texture;
    if (legacy) {
      env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.5;
    } else {
      const s = buildStudioEnv(hero);
      env = pmrem.fromScene(s.scene, 0.02).texture;
      envDispose = s.dispose;
      scene.environmentIntensity = hero ? 0.55 : 0.5;
    }
    scene.environment = env;

    const lights: THREE.Light[] = [];
    const floorY = -DIM.h / 2 - 0.0105;
    let key: THREE.DirectionalLight;
    if (legacy) {
      key = new THREE.DirectionalLight('#fff1e2', 1.7);
      key.position.set(2.4, 3.6, 3.2);
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.radius = 8;
      key.shadow.bias = -0.0004;
      key.shadow.normalBias = 0.02;
      const fill = new THREE.DirectionalLight('#ffd9df', 0.45);
      fill.position.set(-3, 1, 2);
      const rim = new THREE.DirectionalLight('#ffe6c8', 0.9);
      rim.position.set(-2, 2.5, -3);
      lights.push(key, fill, rim, new THREE.HemisphereLight('#fff6f0', '#d9b3bb', 0.25));
    } else {
      // Key: large soft source upper-left front (the only shadow caster)
      key = new THREE.DirectionalLight('#fff3e6', hero ? 2.3 : 2.1);
      key.position.set(-2.6, 3.4, 3.0);
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.radius = 14;
      key.shadow.blurSamples = 16;
      key.shadow.bias = -0.0006;
      key.shadow.normalBias = 0.015;
      // Fill: neutral, opposite side, low — holds detail in the dark red without flattening
      const fill = new THREE.DirectionalLight(hero ? '#ffe4e8' : '#f4f2f0', 0.32);
      fill.position.set(3.2, 0.8, 2.2);
      // Rim: warm edge separation from behind right
      const rim = new THREE.DirectionalLight('#ffd9b0', hero ? 1.3 : 1.1);
      rim.position.set(2.4, 2.6, -3.4);
      // Kicker from low-left behind for the left silhouette edge
      const kick = new THREE.DirectionalLight('#fff0e0', 0.35);
      kick.position.set(-2.8, 0.4, -2.6);
      lights.push(key, fill, rim, kick);
    }
    key.castShadow = true;
    const sc = key.shadow.camera;
    sc.left = -1.4; sc.right = 1.4; sc.top = 1.4; sc.bottom = -1.4; sc.near = 0.5; sc.far = 10;
    scene.add(...lights);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: legacy ? 0.16 : 0.22, color: hero ? '#3a0816' : '#2a1018' }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = floorY;
    ground.receiveShadow = true;
    scene.add(ground);

    // Contact shadow: tight dark core + wide soft falloff (ambient-occlusion substitute)
    const cc = document.createElement('canvas');
    cc.width = 256;
    cc.height = 256;
    const cctx = cc.getContext('2d');
    if (cctx) {
      const gr = cctx.createRadialGradient(128, 128, 4, 128, 128, 128);
      gr.addColorStop(0, legacy ? 'rgba(60,10,25,0.5)' : 'rgba(40,6,18,0.62)');
      gr.addColorStop(legacy ? 1 : 0.35, legacy ? 'rgba(60,10,25,0)' : 'rgba(40,6,18,0.28)');
      gr.addColorStop(1, 'rgba(40,6,18,0)');
      cctx.fillStyle = gr;
      cctx.fillRect(0, 0, 256, 256);
    }
    const contactTex = new THREE.CanvasTexture(cc);
    const contactMat = new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false });
    const contact = new THREE.Mesh(new THREE.PlaneGeometry(legacy ? 1.5 : 1.3, legacy ? 0.7 : 0.55), contactMat);
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = floorY + 0.001;
    scene.add(contact);

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(...VIEWS[viewRef.current]);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enabled = interactive;
    controls.target.set(0, 0.02, 0);
    controls.minDistance = 2.5;
    controls.maxDistance = 9;
    camRef.current = { camera, controls };

    const box = createGiftBoxV3(quality);
    scene.add(box.root);

    const resize = () => {
      const { clientWidth: cw, clientHeight: ch } = el;
      renderer.setSize(cw, ch);
      camera.aspect = cw / Math.max(ch, 1);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0;
    const loop = () => {
      const s = live.current;
      controls.autoRotate = s.autoRotate && interactive;
      controls.autoRotateSpeed = 0.8;
      controls.update();
      applyGiftBoxV3(box, s.progress);
      const ex = smooth(0.82, 1, s.progress);
      contactMat.opacity = 1 - ex;
      renderer.domElement.style.opacity = String(1 - smooth(0.88, 1, s.progress));
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      box.dispose();
      ground.geometry.dispose();
      (ground.material as THREE.Material).dispose();
      contact.geometry.dispose();
      contactMat.dispose();
      contactTex.dispose();
      env.dispose();
      envDispose();
      pmrem.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
      camRef.current = null;
    };
  }, [quality, lighting, interactive]);

  useEffect(() => {
    const c = camRef.current;
    if (!c) return;
    c.camera.position.set(...VIEWS[view]);
    c.controls.target.set(0, 0.02, 0);
    c.controls.update();
  }, [view]);

  return <div ref={mount} className={`absolute inset-0 ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`} />;
}