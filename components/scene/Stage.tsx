"use client";

import { Grid } from "@react-three/drei";
import { FIELD_CELLS } from "@/lib/catalog";

/** Piso, grelha de construção e limite do campo. */
export function Stage() {
  const H = FIELD_CELLS / 2;
  return (
    <group>
      {/* base elevada */}
      <mesh position={[0, -0.075, 0]} receiveShadow>
        <boxGeometry args={[FIELD_CELLS + 0.7, 0.15, FIELD_CELLS + 0.7]} />
        <meshStandardMaterial color="#0d1420" roughness={0.95} metalness={0} />
      </mesh>

      {/* superfície do piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
        <planeGeometry args={[FIELD_CELLS, FIELD_CELLS]} />
        <meshStandardMaterial color="#101a2c" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* grelha de construção */}
      <Grid
        position={[0, 0.008, 0]}
        args={[FIELD_CELLS, FIELD_CELLS]}
        cellSize={1}
        cellThickness={0.7}
        cellColor="#1d2b45"
        sectionSize={4}
        sectionThickness={1.1}
        sectionColor="#2c466e"
        fadeDistance={70}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid={false}
      />

      {/* limite do campo */}
      <mesh position={[0, 0.015, -H - 0.035]}>
        <boxGeometry args={[FIELD_CELLS + 0.16, 0.03, 0.07]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </mesh>
      <mesh position={[0, 0.015, H + 0.035]}>
        <boxGeometry args={[FIELD_CELLS + 0.16, 0.03, 0.07]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </mesh>
      <mesh position={[-H - 0.035, 0.015, 0]}>
        <boxGeometry args={[0.07, 0.03, FIELD_CELLS + 0.16]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </mesh>
      <mesh position={[H + 0.035, 0.015, 0]}>
        <boxGeometry args={[0.07, 0.03, FIELD_CELLS + 0.16]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}
