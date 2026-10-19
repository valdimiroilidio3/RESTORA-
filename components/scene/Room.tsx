"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FIELD_CELLS, HALF } from "@/lib/catalog";
import { makeFloorTexture, makeWallTexture } from "@/lib/textures";

/**
 * Sala do restaurante: pavimento texturizado e quatro paredes com janelas,
 * porta e janela de serviço. As paredes que ficam entre a câmara e a cena
 * desvanecem automaticamente (estilo corte isométrico).
 */

interface WallDef {
  key: string;
  normal: [number, number];
  position: [number, number, number];
  rotY: number;
}

const WALLS: WallDef[] = [
  { key: "north", normal: [0, -1], position: [0, 1.5, -HALF], rotY: 0 },
  { key: "south", normal: [0, 1], position: [0, 1.5, HALF], rotY: Math.PI },
  { key: "west", normal: [-1, 0], position: [-HALF, 1.5, 0], rotY: Math.PI / 2 },
  { key: "east", normal: [1, 0], position: [HALF, 1.5, 0], rotY: -Math.PI / 2 },
];

export function Room() {
  const floorTex = useMemo(() => makeFloorTexture(), []);
  const wallTex = useMemo(
    () => ({
      north: makeWallTexture({ windows: 3, seed: 1 }),
      south: makeWallTexture({ passThrough: true, seed: 2 }),
      west: makeWallTexture({ windows: 2, seed: 3 }),
      east: makeWallTexture({ windows: 1, door: true, seed: 4 }),
    }),
    []
  );

  const mats = useRef<Record<string, THREE.MeshStandardMaterial | null>>({});

  useFrame((state) => {
    const cam = state.camera.position;
    const len = Math.hypot(cam.x, cam.z);
    if (len < 0.001) return;
    for (const w of WALLS) {
      const mat = mats.current[w.key];
      if (!mat) continue;
      const dot = (cam.x * w.normal[0] + cam.z * w.normal[1]) / len;
      // 0 → câmara do lado interior (parede visível), 1 → câmara atrás da parede
      const t = THREE.MathUtils.clamp((dot - 0.15) / 0.45, 0, 1);
      const target = 1 - t * 0.94;
      mat.opacity += (target - mat.opacity) * 0.12;
    }
  });

  return (
    <group>
      {/* pavimento texturizado */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
        <planeGeometry args={[FIELD_CELLS, FIELD_CELLS]} />
        <meshStandardMaterial
          color="#ffffff"
          map={floorTex ?? undefined}
          roughness={0.88}
          metalness={0.04}
        />
      </mesh>

      {WALLS.map((w) => (
        <mesh key={w.key} position={w.position} rotation={[0, w.rotY, 0]}>
          <planeGeometry args={[FIELD_CELLS + 0.4, 3]} />
          <meshStandardMaterial
            ref={(m) => {
              mats.current[w.key] = m;
            }}
            map={wallTex[w.key as keyof typeof wallTex] ?? undefined}
            color="#ffffff"
            transparent
            roughness={0.95}
            metalness={0}
          />
        </mesh>
      ))}

      {/* platibanda superior das paredes (dá contorno ao corte isométrico) */}
      {WALLS.map((w) => (
        <mesh key={`${w.key}-cap`} position={[w.position[0], 3.06, w.position[2]]}>
          <boxGeometry
            args={
              w.normal[0] !== 0
                ? [0.24, 0.12, FIELD_CELLS + 0.4]
                : [FIELD_CELLS + 0.4, 0.12, 0.24]
            }
          />
          <meshStandardMaterial color="#22304a" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
