"use client";

import { Grid } from "@react-three/drei";
import { FIELD_CELLS } from "@/lib/catalog";
import { useRestaurantStore } from "@/store/useRestaurantStore";

/** Base elevada, grelha de construção (só em modo Construir) e limite do campo.
 *  (O pavimento texturizado e as paredes vivem em <Room />.) */
export function Stage() {
  const H = FIELD_CELLS / 2;
  const mode = useRestaurantStore((s) => s.mode);
  return (
    <group>
      {/* base elevada sob o pavimento */}
      <mesh position={[0, -0.075, 0]} receiveShadow>
        <boxGeometry args={[FIELD_CELLS + 0.8, 0.15, FIELD_CELLS + 0.8]} />
        <meshStandardMaterial color="#0d1420" roughness={0.95} metalness={0} />
      </mesh>

      {/* grelha de construção — oculta no modo Visualizar */}
      {mode === "edit" ? (
        <Grid
          position={[0, 0.009, 0]}
          args={[FIELD_CELLS, FIELD_CELLS]}
          cellSize={1}
          cellThickness={0.7}
          cellColor="#1f2f4a"
          sectionSize={4}
          sectionThickness={1.1}
          sectionColor="#2e4a75"
          fadeDistance={80}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={false}
        />
      ) : null}

      {/* limite do campo */}
      <mesh position={[0, 0.015, -H - 0.045]}>
        <boxGeometry args={[FIELD_CELLS + 0.18, 0.03, 0.07]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
      <mesh position={[0, 0.015, H + 0.045]}>
        <boxGeometry args={[FIELD_CELLS + 0.18, 0.03, 0.07]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
      <mesh position={[-H - 0.045, 0.015, 0]}>
        <boxGeometry args={[0.07, 0.03, FIELD_CELLS + 0.18]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
      <mesh position={[H + 0.045, 0.015, 0]}>
        <boxGeometry args={[0.07, 0.03, FIELD_CELLS + 0.18]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}
