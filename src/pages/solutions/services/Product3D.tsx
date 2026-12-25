import { useEffect, useMemo, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { ProductKind } from './websiteContent';

type ModelProps = { color: string };
type Vec3 = [number, number, number];

/** The product sways around its front view, so the visitor mostly sees its best side. */
const SWAY_ANGLE = 0.85;
const SWAY_SPEED = 0.8;
const TURN_PER_PIXEL = 0.012;

const hasWebGL = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
};

/** Soft studio light with something for metal and glass to reflect. */
function StudioLight() {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const generator = new THREE.PMREMGenerator(gl);
    const target = generator.fromScene(new RoomEnvironment(), 0.03);
    scene.environment = target.texture;
    invalidate();
    return () => {
      scene.environment = null;
      target.dispose();
      generator.dispose();
    };
  }, [gl, scene, invalidate]);
  return <directionalLight position={[3, 5, 4]} intensity={1.6} />;
}

function Ring({ color }: ModelProps) {
  // A brilliant cut seen from the side: flat table, crown, then a point.
  const gem = useMemo(
    () =>
      new THREE.LatheGeometry(
        [[0, -0.42], [0.46, 0.06], [0.27, 0.24], [0, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)),
        8,
      ).toNonIndexed(),
    [],
  );
  useMemo(() => gem.computeVertexNormals(), [gem]);
  return (
    <group position={[0, -0.42, 0]} scale={0.82}>
      <mesh>
        <torusGeometry args={[0.95, 0.1, 32, 96]} />
        <meshStandardMaterial color={color} metalness={1} roughness={0.14} />
      </mesh>
      <mesh position={[0, 1.36, 0]} geometry={gem}>
        <meshPhysicalMaterial color="#dff0ff" metalness={0.25} roughness={0.02} clearcoat={1} flatShading envMapIntensity={1.8} />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const angle = (i * Math.PI) / 2 + Math.PI / 4;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.27, 1.21, Math.sin(angle) * 0.27]}
            rotation={[Math.sin(angle) * 0.62, 0, -Math.cos(angle) * 0.62]}
          >
            <capsuleGeometry args={[0.035, 0.46, 6, 12]} />
            <meshStandardMaterial color={color} metalness={1} roughness={0.14} />
          </mesh>
        );
      })}
    </group>
  );
}

function Cushion({ size, position, color }: { size: Vec3; position: Vec3; color: string }) {
  const [width, height, depth] = size;
  const geometry = useMemo(() => new RoundedBoxGeometry(width, height, depth, 5, 0.1), [width, height, depth]);
  return (
    <mesh position={position} geometry={geometry}>
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}

function Sofa({ color }: ModelProps) {
  return (
    <group position={[0, -0.15, 0]} scale={0.95}>
      <Cushion color={color} size={[2.5, 0.34, 1.05]} position={[0, -0.32, 0]} />
      <Cushion color={color} size={[2.5, 1.0, 0.32]} position={[0, 0.16, -0.42]} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Cushion color={color} size={[0.3, 0.72, 1.05]} position={[side * 1.24, -0.12, 0]} />
          <Cushion color={color} size={[1.06, 0.26, 0.84]} position={[side * 0.54, -0.04, 0.12]} />
          <Cushion color="#f3e3cb" size={[0.46, 0.46, 0.18]} position={[side * 0.78, 0.3, -0.12]} />
          {[-0.38, 0.38].map((z) => (
            <mesh key={z} position={[side * 1.1, -0.62, z]}>
              <cylinderGeometry args={[0.045, 0.03, 0.28, 16]} />
              <meshStandardMaterial color="#4a2f1c" roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Mug({ color }: ModelProps) {
  const body = useMemo(
    () =>
      new THREE.LatheGeometry(
        [
          [0, -0.8], [0.6, -0.8], [0.7, -0.72], [0.76, 0.72], [0.73, 0.78], [0.68, 0.72], [0.63, -0.64], [0, -0.68],
        ].map(([x, y]) => new THREE.Vector2(x, y)),
        64,
      ),
    [],
  );
  return (
    <group>
      <mesh geometry={body}>
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.67, 48]} />
        <meshStandardMaterial color="#b9743f" roughness={0.35} />
      </mesh>
      <mesh position={[0.72, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.42, 0.085, 20, 48, Math.PI]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.15} />
      </mesh>
    </group>
  );
}

function Dumbbell({ color }: ModelProps) {
  return (
    <group rotation={[0, 0, 0.3]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 2.5, 32]} />
        <meshStandardMaterial color="#d7dce2" metalness={1} roughness={0.25} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          {[
            { x: 0.62, radius: 0.66, tint: '#23272d' },
            { x: 0.84, radius: 0.56, tint: color },
            { x: 1.04, radius: 0.44, tint: '#23272d' },
          ].map((plate) => (
            <mesh key={plate.x} position={[side * plate.x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[plate.radius, plate.radius, 0.18, 48]} />
              <meshStandardMaterial color={plate.tint} metalness={0.3} roughness={0.42} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

const models = { ring: Ring, sofa: Sofa, mug: Mug, dumbbell: Dumbbell };

type TurntableProps = { kind: ProductKind; color: string; spinning: boolean; drag: RefObject<{ active: boolean; turn: number }> };

function Turntable({ kind, color, spinning, drag }: TurntableProps) {
  const group = useRef<THREE.Group>(null);
  const swayTime = useRef(0.6);
  const Model = models[kind];

  useFrame((_, delta) => {
    if (!group.current) return;
    // A long gap means the tab was hidden, so the model should not jump.
    if (spinning && !drag.current.active) swayTime.current += Math.min(delta, 0.1);
    group.current.rotation.y = drag.current.turn + Math.sin(swayTime.current * SWAY_SPEED) * SWAY_ANGLE;
  });

  return (
    <group rotation={[0.28, 0, 0]}>
      <group ref={group}>
        <Model color={color} />
      </group>
    </group>
  );
}

type Props = { kind: ProductKind; color: string; spinning: boolean };

/** A product standing in 3D. It turns by itself, and the visitor can drag it round. */
export default function Product3D({ kind, color, spinning }: Props) {
  const [supported] = useState(hasWebGL);
  const [inView, setInView] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, turn: 0 });

  useEffect(() => {
    if (!box.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const start = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current.active = true;
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current.active) drag.current.turn += event.movementX * TURN_PER_PIXEL;
  };
  const stop = () => {
    drag.current.active = false;
  };

  if (!supported) return null;

  return (
    <div
      ref={box}
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 36 }}
        dpr={[1, 2]}
        frameloop={inView ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true }}
        resize={{ offsetSize: true }}
      >
        <StudioLight />
        <Turntable kind={kind} color={color} spinning={spinning} drag={drag} />
      </Canvas>
    </div>
  );
}
