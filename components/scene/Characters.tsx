"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { DemoCharacter } from "@/lib/demo";

/**
 * Personagens low-poly procedurais (clientes e staff) para a ambiação da
 * demonstração. Sem física: seguem waypoints em ciclo ping-pong ou ficam
 * sentados a "respirar".
 */

function S({ c, rough = 0.85 }: { c: string; rough?: number }) {
  return <meshStandardMaterial color={c} roughness={rough} metalness={0} />;
}

function angleDiff(from: number, to: number): number {
  return ((to - from + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
}

export function Person({ c }: { c: DemoCharacter }) {
  const group = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const t = useRef(Math.random() * 100);

  const seated = c.mode === "seated";

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    t.current += dt;
    const time = t.current;

    if (!seated && c.path && c.path.length >= 2) {
      const path = c.path;
      const speed = c.speed ?? 0.9;
      // comprimentos dos segmentos
      let total = 0;
      const segs: number[] = [];
      for (let i = 0; i < path.length - 1; i++) {
        const l = Math.hypot(path[i + 1].x - path[i].x, path[i + 1].z - path[i].z);
        segs.push(l);
        total += l;
      }
      const cycle = total * 2;
      let d = (time * speed) % cycle;
      const dist = d <= total ? d : cycle - d; // ping-pong
      let x = path[0].x;
      let z = path[0].z;
      let ang = 0;
      let acc = 0;
      for (let i = 0; i < segs.length; i++) {
        if (dist <= acc + segs[i] || i === segs.length - 1) {
          const f = segs[i] > 0 ? Math.min(1, Math.max(0, (dist - acc) / segs[i])) : 0;
          x = path[i].x + (path[i + 1].x - path[i].x) * f;
          z = path[i].z + (path[i + 1].z - path[i].z) * f;
          ang = Math.atan2(path[i + 1].x - path[i].x, path[i + 1].z - path[i].z);
          break;
        }
        acc += segs[i];
      }
      g.position.set(x, Math.abs(Math.sin(time * 7)) * 0.03, z);
      g.rotation.y += angleDiff(g.rotation.y, ang) * Math.min(1, dt * 5);
      const swing = Math.sin(time * 7) * 0.55;
      if (legL.current) legL.current.rotation.x = swing;
      if (legR.current) legR.current.rotation.x = -swing;
      if (armL.current) armL.current.rotation.x = -swing * 0.65;
      if (armR.current) armR.current.rotation.x = swing * 0.65;
      if (head.current) head.current.rotation.y = Math.sin(time * 0.5) * 0.2;
    } else if (seated && c.seat) {
      g.position.set(c.seat.x, Math.sin(time * 1.7) * 0.008, c.seat.z);
      g.rotation.y = c.seat.rotation;
      if (head.current) head.current.rotation.y = Math.sin(time * 0.35) * 0.3;
      if (armL.current) armL.current.rotation.x = -0.6;
      if (armR.current) armR.current.rotation.x = -0.6;
    }
  });

  return (
    <group
      ref={group}
      position={
        seated && c.seat
          ? [c.seat.x, 0, c.seat.z]
          : c.path
            ? [c.path[0].x, 0, c.path[0].z]
            : [0, 0, 0]
      }
      rotation={[0, seated && c.seat ? c.seat.rotation : 0, 0]}
    >
      {/* pernas */}
      {seated ? (
        <group>
          <mesh castShadow position={[-0.08, 0.5, 0.08]}>
            <boxGeometry args={[0.09, 0.1, 0.3]} />
            <S c={c.pants} />
          </mesh>
          <mesh castShadow position={[0.08, 0.5, 0.08]}>
            <boxGeometry args={[0.09, 0.1, 0.3]} />
            <S c={c.pants} />
          </mesh>
          <mesh castShadow position={[-0.08, 0.26, 0.24]}>
            <boxGeometry args={[0.08, 0.42, 0.09]} />
            <S c={c.pants} />
          </mesh>
          <mesh castShadow position={[0.08, 0.26, 0.24]}>
            <boxGeometry args={[0.08, 0.42, 0.09]} />
            <S c={c.pants} />
          </mesh>
          <mesh castShadow position={[-0.08, 0.03, 0.3]}>
            <boxGeometry args={[0.08, 0.06, 0.18]} />
            <S c="#20242c" />
          </mesh>
          <mesh castShadow position={[0.08, 0.03, 0.3]}>
            <boxGeometry args={[0.08, 0.06, 0.18]} />
            <S c="#20242c" />
          </mesh>
          <mesh castShadow position={[0, 0.56, 0]}>
            <boxGeometry args={[0.28, 0.12, 0.18]} />
            <S c={c.pants} />
          </mesh>
        </group>
      ) : (
        <group>
          <group ref={legL} position={[-0.08, 0.46, 0]}>
            <mesh castShadow position={[0, -0.22, 0]}>
              <boxGeometry args={[0.09, 0.44, 0.11]} />
              <S c={c.pants} />
            </mesh>
            <mesh castShadow position={[0, -0.44, 0.03]}>
              <boxGeometry args={[0.09, 0.06, 0.17]} />
              <S c="#20242c" />
            </mesh>
          </group>
          <group ref={legR} position={[0.08, 0.46, 0]}>
            <mesh castShadow position={[0, -0.22, 0]}>
              <boxGeometry args={[0.09, 0.44, 0.11]} />
              <S c={c.pants} />
            </mesh>
            <mesh castShadow position={[0, -0.44, 0.03]}>
              <boxGeometry args={[0.09, 0.06, 0.17]} />
              <S c="#20242c" />
            </mesh>
          </group>
        </group>
      )}

      {/* tronco */}
      <mesh castShadow position={[0, seated ? 0.78 : 0.68, 0]}>
        <boxGeometry args={[0.3, seated ? 0.34 : 0.4, 0.18]} />
        <S c={c.shirt} />
      </mesh>
      {c.apron ? (
        <mesh castShadow position={[0, seated ? 0.72 : 0.62, 0.1]}>
          <boxGeometry args={[0.26, 0.32, 0.02]} />
          <S c={c.apron} rough={0.7} />
        </mesh>
      ) : null}

      {/* braços */}
      <group ref={armL} position={[-0.19, seated ? 0.9 : 0.86, 0]}>
        <mesh castShadow position={[0, -0.16, 0]}>
          <boxGeometry args={[0.07, 0.34, 0.09]} />
          <S c={c.shirt} />
        </mesh>
        <mesh castShadow position={[0, -0.35, 0]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <S c={c.skin} />
        </mesh>
      </group>
      <group ref={armR} position={[0.19, seated ? 0.9 : 0.86, 0]}>
        <mesh castShadow position={[0, -0.16, 0]}>
          <boxGeometry args={[0.07, 0.34, 0.09]} />
          <S c={c.shirt} />
        </mesh>
        <mesh castShadow position={[0, -0.35, 0]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <S c={c.skin} />
        </mesh>
      </group>

      {/* cabeça */}
      <group ref={head} position={[0, seated ? 1.04 : 1.08, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.13, 16, 16]} />
          <S c={c.skin} rough={0.7} />
        </mesh>
        <mesh position={[0, 0.045, -0.02]} scale={[1.05, 0.8, 1.05]}>
          <sphereGeometry args={[0.127, 16, 16]} />
          <S c={c.hair} rough={0.95} />
        </mesh>
      </group>

      {/* gorro de empregado */}
      {c.hat ? (
        <mesh castShadow position={[0, seated ? 1.17 : 1.21, 0]}>
          <cylinderGeometry args={[0.085, 0.1, 0.1, 14]} />
          <S c="#f2f5f9" />
        </mesh>
      ) : null}
    </group>
  );
}
