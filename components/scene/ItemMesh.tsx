"use client";

import { createContext, useContext } from "react";

/**
 * Representações 3D low-poly de cada item do catálogo, construídas com
 * primitivas do Three.js (sem assets externos).
 */

export const ItemVisualContext = createContext<{ ghost?: boolean; danger?: boolean }>(
  { ghost: false, danger: false }
);

const COLORS = {
  wood: "#9c6b3f",
  woodLight: "#c89b6d",
  woodDark: "#6f4a2a",
  steel: "#8fa3bd",
  steelDark: "#47566e",
  black: "#1f2937",
  white: "#e5e9f0",
  counter: "#2c3a52",
  counterTop: "#aab8cf",
  green: "#3f9e5f",
  greenDark: "#2f7a48",
  warm: "#f5c97b",
  amber: "#d99a3d",
  pink: "#e07aa8",
  sofa: "#55637f",
  sofaLight: "#67789a",
  terracotta: "#a1553a",
  neonGlow: "#38bdf8",
};

function useColor(base: string): string {
  const { ghost, danger } = useContext(ItemVisualContext);
  if (ghost) return danger ? "#ef4444" : "#22c55e";
  if (danger) return "#ef4444";
  return base;
}

interface MatProps {
  c: string;
  e?: string;
  ei?: number;
  rough?: number;
  metal?: number;
  op?: number;
}

function Mat({ c, e, ei, rough = 0.55, metal = 0.12, op }: MatProps) {
  const { ghost } = useContext(ItemVisualContext);
  const color = useColor(c);
  return (
    <meshStandardMaterial
      color={color}
      emissive={ghost ? (color === "#ef4444" ? "#ef4444" : "#22c55e") : (e ?? "#000000")}
      emissiveIntensity={ghost ? 0.55 : (ei ?? 0)}
      roughness={rough}
      metalness={metal}
      transparent={ghost || op !== undefined}
      opacity={ghost ? 0.5 : (op ?? 1)}
      depthWrite={!ghost}
    />
  );
}

function TableRound() {
  return (
    <group>
      <mesh castShadow position={[0, 0.73, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.05, 24]} />
        <Mat c={COLORS.woodLight} />
      </mesh>
      <mesh castShadow position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.7, 12]} />
        <Mat c={COLORS.steelDark} />
      </mesh>
      <mesh castShadow position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.26, 0.3, 0.06, 24]} />
        <Mat c={COLORS.steelDark} />
      </mesh>
    </group>
  );
}

function TableSquare() {
  return (
    <group>
      <mesh castShadow position={[0, 0.72, 0]}>
        <boxGeometry args={[0.88, 0.05, 0.88]} />
        <Mat c={COLORS.wood} />
      </mesh>
      {[
        [-0.37, -0.37],
        [0.37, -0.37],
        [-0.37, 0.37],
        [0.37, 0.37],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.35, z]}>
          <boxGeometry args={[0.07, 0.7, 0.07]} />
          <Mat c={COLORS.woodDark} />
        </mesh>
      ))}
    </group>
  );
}

function TableLong() {
  return (
    <group>
      <mesh castShadow position={[0, 0.72, 0]}>
        <boxGeometry args={[1.86, 0.05, 0.88]} />
        <Mat c={COLORS.wood} />
      </mesh>
      {[
        [-0.8, -0.37],
        [0.8, -0.37],
        [-0.8, 0.37],
        [0.8, 0.37],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.35, z]}>
          <boxGeometry args={[0.07, 0.7, 0.07]} />
          <Mat c={COLORS.woodDark} />
        </mesh>
      ))}
    </group>
  );
}

function Chair() {
  return (
    <group>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.46, 0.05, 0.46]} />
        <Mat c={COLORS.wood} />
      </mesh>
      {[
        [-0.19, -0.19],
        [0.19, -0.19],
        [-0.19, 0.19],
        [0.19, 0.19],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.21, z]}>
          <boxGeometry args={[0.05, 0.42, 0.05]} />
          <Mat c={COLORS.woodDark} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0.72, -0.2]}>
        <boxGeometry args={[0.46, 0.55, 0.05]} />
        <Mat c={COLORS.wood} />
      </mesh>
    </group>
  );
}

function Sofa() {
  return (
    <group>
      <mesh castShadow position={[0, 0.24, 0]}>
        <boxGeometry args={[1.84, 0.32, 0.84]} />
        <Mat c={COLORS.sofa} rough={0.85} />
      </mesh>
      <mesh castShadow position={[0, 0.56, -0.31]}>
        <boxGeometry args={[1.84, 0.44, 0.22]} />
        <Mat c={COLORS.sofa} rough={0.85} />
      </mesh>
      <mesh castShadow position={[-0.82, 0.5, 0]}>
        <boxGeometry args={[0.2, 0.32, 0.84]} />
        <Mat c={COLORS.sofa} rough={0.85} />
      </mesh>
      <mesh castShadow position={[0.82, 0.5, 0]}>
        <boxGeometry args={[0.2, 0.32, 0.84]} />
        <Mat c={COLORS.sofa} rough={0.85} />
      </mesh>
      <mesh castShadow position={[-0.37, 0.44, 0.06]}>
        <boxGeometry args={[0.68, 0.1, 0.66]} />
        <Mat c={COLORS.sofaLight} rough={0.9} />
      </mesh>
      <mesh castShadow position={[0.37, 0.44, 0.06]}>
        <boxGeometry args={[0.68, 0.1, 0.66]} />
        <Mat c={COLORS.sofaLight} rough={0.9} />
      </mesh>
    </group>
  );
}

function Counter() {
  return (
    <group>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[1.84, 0.9, 0.62]} />
        <Mat c={COLORS.counter} rough={0.6} />
      </mesh>
      <mesh castShadow position={[0, 0.93, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.7]} />
        <Mat c={COLORS.counterTop} rough={0.3} metal={0.4} />
      </mesh>
    </group>
  );
}

function Bar() {
  return (
    <group>
      <mesh castShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.84, 0.84, 0.6]} />
        <Mat c={COLORS.woodDark} rough={0.6} />
      </mesh>
      <mesh castShadow position={[0, 0.87, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.68]} />
        <Mat c={COLORS.woodLight} rough={0.35} />
      </mesh>
      <mesh castShadow position={[0, 1.16, -0.25]}>
        <boxGeometry args={[1.84, 0.5, 0.08]} />
        <Mat c={COLORS.woodDark} rough={0.6} />
      </mesh>
      <mesh castShadow position={[-0.5, 1.5, -0.25]}>
        <cylinderGeometry args={[0.05, 0.05, 0.18, 10]} />
        <Mat c={COLORS.amber} op={0.9} />
      </mesh>
      <mesh castShadow position={[0, 1.5, -0.25]}>
        <cylinderGeometry args={[0.05, 0.05, 0.18, 10]} />
        <Mat c={COLORS.green} op={0.9} />
      </mesh>
      <mesh castShadow position={[0.5, 1.5, -0.25]}>
        <cylinderGeometry args={[0.05, 0.05, 0.18, 10]} />
        <Mat c={COLORS.pink} op={0.9} />
      </mesh>
    </group>
  );
}

function Register() {
  return (
    <group>
      <mesh castShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[0.86, 1.0, 0.6]} />
        <Mat c={COLORS.counter} rough={0.6} />
      </mesh>
      <mesh castShadow position={[0, 1.03, 0]}>
        <boxGeometry args={[0.9, 0.06, 0.64]} />
        <Mat c={COLORS.counterTop} rough={0.3} metal={0.4} />
      </mesh>
      <mesh castShadow position={[0, 1.24, -0.06]} rotation={[-0.45, 0, 0]}>
        <boxGeometry args={[0.42, 0.3, 0.04]} />
        <Mat c={COLORS.black} e="#38bdf8" ei={0.5} rough={0.2} />
      </mesh>
    </group>
  );
}

function Stove() {
  return (
    <group>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[0.88, 0.8, 0.88]} />
        <Mat c={COLORS.steel} rough={0.35} metal={0.5} />
      </mesh>
      <mesh position={[0, 0.815, 0]}>
        <boxGeometry args={[0.88, 0.03, 0.88]} />
        <Mat c={COLORS.steelDark} rough={0.4} metal={0.5} />
      </mesh>
      {[
        [-0.22, -0.22],
        [0.22, -0.22],
        [-0.22, 0.22],
        [0.22, 0.22],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.84, z]}>
          <cylinderGeometry args={[0.11, 0.11, 0.02, 16]} />
          <Mat c={COLORS.black} rough={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Oven() {
  return (
    <group>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.88, 0.9, 0.88]} />
        <Mat c={COLORS.steel} rough={0.35} metal={0.5} />
      </mesh>
      <mesh position={[0, 0.42, 0.445]}>
        <boxGeometry args={[0.6, 0.32, 0.02]} />
        <Mat c={COLORS.black} e="#f59e0b" ei={0.35} rough={0.15} />
      </mesh>
      <mesh position={[0, 0.72, 0.45]}>
        <boxGeometry args={[0.62, 0.04, 0.04]} />
        <Mat c={COLORS.steelDark} metal={0.6} rough={0.3} />
      </mesh>
    </group>
  );
}

function Fridge() {
  return (
    <group>
      <mesh castShadow position={[0, 0.9, 0]}>
        <boxGeometry args={[0.8, 1.8, 0.8]} />
        <Mat c={COLORS.white} rough={0.3} metal={0.3} />
      </mesh>
      <mesh position={[0, 0.85, 0.405]}>
        <boxGeometry args={[0.8, 0.02, 0.01]} />
        <Mat c={COLORS.steelDark} />
      </mesh>
      <mesh position={[0, 1.15, 0.41]}>
        <boxGeometry args={[0.04, 0.5, 0.03]} />
        <Mat c={COLORS.steelDark} metal={0.6} rough={0.3} />
      </mesh>
    </group>
  );
}

function KitchenStation() {
  return (
    <group>
      <mesh castShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.84, 0.84, 0.7]} />
        <Mat c={COLORS.steelDark} rough={0.4} metal={0.5} />
      </mesh>
      <mesh castShadow position={[0, 0.87, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.76]} />
        <Mat c={COLORS.steel} rough={0.25} metal={0.6} />
      </mesh>
      <mesh castShadow position={[-0.5, 0.96, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.12, 18]} />
        <Mat c={COLORS.counterTop} metal={0.5} rough={0.3} />
      </mesh>
      <mesh castShadow position={[0.1, 0.92, 0.05]}>
        <boxGeometry args={[0.34, 0.03, 0.24]} />
        <Mat c={COLORS.woodLight} rough={0.7} />
      </mesh>
    </group>
  );
}

function Plant() {
  return (
    <group>
      <mesh castShadow position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.16, 0.13, 0.28, 16]} />
        <Mat c={COLORS.terracotta} rough={0.8} />
      </mesh>
      <mesh castShadow position={[0, 0.5, 0]}>
        <icosahedronGeometry args={[0.26, 0]} />
        <Mat c={COLORS.green} rough={0.9} />
      </mesh>
      <mesh castShadow position={[0.1, 0.72, 0.05]}>
        <icosahedronGeometry args={[0.16, 0]} />
        <Mat c={COLORS.greenDark} rough={0.9} />
      </mesh>
    </group>
  );
}

function Lamp() {
  return (
    <group>
      <mesh castShadow position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.05, 20]} />
        <Mat c={COLORS.black} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0, 1, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 2, 10]} />
        <Mat c={COLORS.steelDark} metal={0.5} rough={0.4} />
      </mesh>
      <mesh castShadow position={[0, 2.02, 0]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <Mat c={COLORS.warm} e={COLORS.warm} ei={0.8} rough={0.3} />
      </mesh>
      <pointLight position={[0, 2, 0]} intensity={3} distance={5.5} color="#ffd9a0" decay={2} />
    </group>
  );
}

function NeonSign() {
  return (
    <group>
      <mesh castShadow position={[-0.8, 0.5, 0]}>
        <boxGeometry args={[0.07, 1, 0.07]} />
        <Mat c={COLORS.black} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0.8, 0.5, 0]}>
        <boxGeometry args={[0.07, 1, 0.07]} />
        <Mat c={COLORS.black} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0, 1.12, 0]}>
        <boxGeometry args={[1.72, 0.58, 0.06]} />
        <Mat c={COLORS.black} rough={0.5} />
      </mesh>
      <mesh position={[0, 1.12, 0.035]}>
        <boxGeometry args={[1.5, 0.07, 0.03]} />
        <Mat c="#0b2735" e={COLORS.neonGlow} ei={1.6} rough={0.3} />
      </mesh>
      <mesh position={[-0.28, 0.98, 0.035]}>
        <boxGeometry args={[0.62, 0.07, 0.03]} />
        <Mat c="#0b2735" e={COLORS.neonGlow} ei={1.6} rough={0.3} />
      </mesh>
      <pointLight position={[0, 1.1, 0.5]} intensity={2.5} distance={4.5} color="#38bdf8" decay={2} />
    </group>
  );
}

export function ItemMesh({ type }: { type: string }) {
  switch (type) {
    case "mesa-redonda":
      return <TableRound />;
    case "mesa-quadrada":
      return <TableSquare />;
    case "mesa-alongada":
      return <TableLong />;
    case "cadeira":
      return <Chair />;
    case "sofa":
      return <Sofa />;
    case "balcao":
      return <Counter />;
    case "bar":
      return <Bar />;
    case "caixa":
      return <Register />;
    case "fogao":
      return <Stove />;
    case "forno":
      return <Oven />;
    case "frigorifico":
      return <Fridge />;
    case "estacao-cozinha":
      return <KitchenStation />;
    case "planta":
      return <Plant />;
    case "lampada":
      return <Lamp />;
    case "neon":
      return <NeonSign />;
    default:
      return (
        <mesh castShadow position={[0, 0.5, 0]}>
          <boxGeometry args={[0.8, 1, 0.8]} />
          <Mat c="#64748b" />
        </mesh>
      );
  }
}
