"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DEMO_CHARACTERS, DEMO_PENDANTS, DEMO_PROPS } from "@/lib/demo";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Person } from "./Characters";

/**
 * Ambiência exclusiva do layout de demonstração: lustres pendentes,
 * tachos/taças nas mesas, tapete e personagens. Desaparece assim que o
 * utilizador altera o layout (isDemo → false).
 */

function Pendant({ x, z, light }: { x: number; z: number; light?: boolean }) {
  const sway = useRef<THREE.Group>(null);
  const phase = useMemo(() => Math.random() * 10, []);

  // balanço quase imperceptível, pivotado na fixação ao teto
  useFrame(({ clock }) => {
    if (!sway.current) return;
    const t = clock.elapsedTime + phase;
    sway.current.rotation.x = Math.sin(t * 0.55) * 0.02;
    sway.current.rotation.z = Math.cos(t * 0.42) * 0.02;
  });

  return (
    <group position={[x, 0, z]}>
      <group ref={sway} position={[0, 2.92, 0]}>
        {/* fixação ao teto (corte isométrico) */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 0.04, 12]} />
          <meshStandardMaterial color="#22304a" roughness={0.6} metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.48, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.96, 6]} />
          <meshStandardMaterial color="#20242c" roughness={0.5} />
        </mesh>
        {/* cúpula */}
        <mesh castShadow position={[0, -0.97, 0]}>
          <cylinderGeometry args={[0.1, 0.28, 0.24, 20, 1, true]} />
          <meshStandardMaterial
            color="#2c3a52"
            roughness={0.35}
            metalness={0.6}
            side={2}
          />
        </mesh>
        <mesh position={[0, -1.06, 0]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshStandardMaterial
            color="#ffd9a0"
            emissive="#ffbe6b"
            emissiveIntensity={1.4}
            roughness={0.3}
          />
        </mesh>
        {light ? (
          <pointLight position={[0, -1.17, 0]} intensity={2.4} distance={4.6} color="#ffcf9e" decay={2} />
        ) : null}
      </group>
    </group>
  );
}

/** Vapor ascendente em loop (xícaras quentes e fogão). */
function Steam({ x, z, y = 0.84, count = 5, spread = 0.05 }: { x: number; z: number; y?: number; count?: number; spread?: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const seeds = useMemo(
    () => Array.from({ length: count }, () => ({
      ox: (Math.random() - 0.5) * spread * 2,
      oz: (Math.random() - 0.5) * spread * 2,
      phase: Math.random(),
      spin: 1.5 + Math.random() * 2,
    })),
    [count, spread]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const m = refs.current[i];
      const s = seeds[i];
      if (!m || !s) continue;
      const p = (t * 0.22 + s.phase) % 1; // 0 → baixo, 1 → alto/desvanecido
      const rise = p * 0.42;
      m.position.set(
        x + s.ox + Math.sin((p * 3 + s.phase) * s.spin) * 0.05 * p,
        y + rise,
        z + s.oz + Math.cos(p * 2.6 + s.phase) * 0.05 * p
      );
      m.scale.setScalar(0.45 + p * 1.1);
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.14 * (1 - p) * Math.min(1, p * 7);
    }
  });

  return (
    <group>
      {seeds.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <icosahedronGeometry args={[0.045, 1]} />
          <meshBasicMaterial color="#cfd8e3" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function TableProp({ type, x, z }: { type: string; x: number; z: number }) {
  const y = 0.755;
  switch (type) {
    case "coffee":
      return (
        <group position={[x, y, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.035, 0.028, 0.06, 12]} />
            <meshStandardMaterial color="#f2f5f9" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.005, 0]}>
            <torusGeometry args={[0.022, 0.007, 8, 12, Math.PI]} />
            <meshStandardMaterial color="#f2f5f9" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.031, 0]}>
            <cylinderGeometry args={[0.028, 0.028, 0.004, 12]} />
            <meshStandardMaterial color="#3a2a1c" roughness={0.2} />
          </mesh>
        </group>
      );
    case "plate":
      return (
        <group position={[x, y, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.095, 0.075, 0.018, 18]} />
            <meshStandardMaterial color="#f2f5f9" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.011, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.004, 18]} />
            <meshStandardMaterial color="#d8dee8" roughness={0.4} />
          </mesh>
        </group>
      );
    case "wine":
      return (
        <group position={[x, y, z]}>
          <mesh castShadow position={[0, 0.055, 0]}>
            <sphereGeometry args={[0.045, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial color="#7a2434" roughness={0.15} transparent opacity={0.9} side={2} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.05, 8]} />
            <meshStandardMaterial color="#c8d0dc" roughness={0.1} transparent opacity={0.7} />
          </mesh>
          <mesh position={[0, 0.004, 0]}>
            <cylinderGeometry args={[0.035, 0.04, 0.008, 12]} />
            <meshStandardMaterial color="#c8d0dc" roughness={0.1} transparent opacity={0.7} />
          </mesh>
        </group>
      );
    case "bread":
      return (
        <group position={[x, y + 0.02, z]}>
          <mesh castShadow scale={[1, 0.6, 1.4]}>
            <sphereGeometry args={[0.06, 12, 10]} />
            <meshStandardMaterial color="#c89b5d" roughness={0.9} />
          </mesh>
        </group>
      );
    default:
      return null;
  }
}

function Rug({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <circleGeometry args={[2.3, 40]} />
        <meshStandardMaterial color="#4a2c33" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[1.9, 40]} />
        <meshStandardMaterial color="#5a3640" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0]}>
        <circleGeometry args={[1.15, 40]} />
        <meshStandardMaterial color="#4a2c33" roughness={1} />
      </mesh>
    </group>
  );
}

export function DemoAmbience() {
  const isDemo = useRestaurantStore((s) => s.isDemo);
  if (!isDemo) return null;

  return (
    <group>
      <Rug x={-5.6} z={-4.9} />
      {DEMO_PENDANTS.map((p) => (
        <Pendant key={p.id} x={p.x} z={p.z} light={p.light} />
      ))}
      {DEMO_PROPS.map((p) => (
        <TableProp key={p.id} type={p.type} x={p.x} z={p.z} />
      ))}
      {DEMO_CHARACTERS.map((c) => (
        <Person key={c.id} c={c} />
      ))}
      {/* vapor: cafés quentes e fogão */}
      <Steam x={-5.8} z={2.25} y={0.86} count={5} spread={0.03} />
      <Steam x={4.5} z={1.5} y={0.86} count={5} spread={0.03} />
      <Steam x={-7.5} z={6.5} y={0.9} count={6} spread={0.14} />
    </group>
  );
}
