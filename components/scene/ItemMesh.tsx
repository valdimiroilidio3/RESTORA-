"use client";

import { createContext, useContext, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Representações 3D de cada item do catálogo, construídas com primitivas do
 * Three.js (sem assets externos). A paleta segue o design system.
 */

export const ItemVisualContext = createContext<{ ghost?: boolean; danger?: boolean }>(
  { ghost: false, danger: false }
);

const C = {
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

/* —————————————————— Mesas —————————————————— */

function TableRound() {
  return (
    <group>
      <mesh castShadow position={[0, 0.74, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.045, 28]} />
        <Mat c={C.woodLight} rough={0.45} />
      </mesh>
      <mesh position={[0, 0.712, 0]}>
        <cylinderGeometry args={[0.455, 0.455, 0.018, 28]} />
        <Mat c={C.wood} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.66, 14]} />
        <Mat c={C.steelDark} metal={0.5} rough={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.24, 0.28, 0.05, 24]} />
        <Mat c={C.steelDark} metal={0.5} rough={0.4} />
      </mesh>
    </group>
  );
}

function TableSquare() {
  return (
    <group>
      <mesh castShadow position={[0, 0.725, 0]}>
        <boxGeometry args={[0.88, 0.05, 0.88]} />
        <Mat c={C.wood} rough={0.45} />
      </mesh>
      <mesh position={[0, 0.695, 0]}>
        <boxGeometry args={[0.8, 0.02, 0.8]} />
        <Mat c={C.woodDark} rough={0.5} />
      </mesh>
      {[
        [-0.37, -0.37],
        [0.37, -0.37],
        [-0.37, 0.37],
        [0.37, 0.37],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.35, z]}>
          <boxGeometry args={[0.07, 0.7, 0.07]} />
          <Mat c={C.woodDark} rough={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function TableLong() {
  return (
    <group>
      <mesh castShadow position={[0, 0.725, 0]}>
        <boxGeometry args={[1.86, 0.05, 0.88]} />
        <Mat c={C.wood} rough={0.45} />
      </mesh>
      <mesh position={[0, 0.695, 0]}>
        <boxGeometry args={[1.76, 0.02, 0.78]} />
        <Mat c={C.woodDark} rough={0.5} />
      </mesh>
      {/* prateleira inferior */}
      <mesh position={[0, 0.16, 0]}>
        <boxGeometry args={[1.5, 0.03, 0.6]} />
        <Mat c={C.woodDark} rough={0.6} />
      </mesh>
      {[
        [-0.8, -0.37],
        [0.8, -0.37],
        [-0.8, 0.37],
        [0.8, 0.37],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.35, z]}>
          <boxGeometry args={[0.07, 0.7, 0.07]} />
          <Mat c={C.woodDark} rough={0.55} />
        </mesh>
      ))}
    </group>
  );
}

/* —————————————————— Assentos —————————————————— */

function Chair() {
  return (
    <group>
      <mesh castShadow position={[0, 0.455, 0]}>
        <boxGeometry args={[0.46, 0.05, 0.46]} />
        <Mat c={C.wood} rough={0.45} />
      </mesh>
      {[
        [-0.19, -0.19],
        [0.19, -0.19],
        [-0.19, 0.19],
        [0.19, 0.19],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, 0.21, z]}>
          <boxGeometry args={[0.05, 0.42, 0.05]} />
          <Mat c={C.woodDark} rough={0.55} />
        </mesh>
      ))}
      {/* encosto: travessas + travessa superior */}
      <mesh castShadow position={[-0.18, 0.72, -0.2]}>
        <boxGeometry args={[0.045, 0.5, 0.045]} />
        <Mat c={C.woodDark} rough={0.55} />
      </mesh>
      <mesh castShadow position={[0.18, 0.72, -0.2]}>
        <boxGeometry args={[0.045, 0.5, 0.045]} />
        <Mat c={C.woodDark} rough={0.55} />
      </mesh>
      <mesh castShadow position={[0, 0.9, -0.2]}>
        <boxGeometry args={[0.46, 0.14, 0.05]} />
        <Mat c={C.wood} rough={0.45} />
      </mesh>
      <mesh position={[0, 0.74, -0.2]}>
        <boxGeometry args={[0.4, 0.05, 0.04]} />
        <Mat c={C.wood} rough={0.45} />
      </mesh>
    </group>
  );
}

function Sofa() {
  return (
    <group>
      <mesh castShadow position={[0, 0.24, 0]}>
        <boxGeometry args={[1.84, 0.32, 0.84]} />
        <Mat c={C.sofa} rough={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.58, -0.31]}>
        <boxGeometry args={[1.84, 0.5, 0.22]} />
        <Mat c={C.sofa} rough={0.9} />
      </mesh>
      <mesh castShadow position={[-0.82, 0.5, 0]}>
        <boxGeometry args={[0.2, 0.34, 0.84]} />
        <Mat c={C.sofa} rough={0.9} />
      </mesh>
      <mesh castShadow position={[0.82, 0.5, 0]}>
        <boxGeometry args={[0.2, 0.34, 0.84]} />
        <Mat c={C.sofa} rough={0.9} />
      </mesh>
      <mesh castShadow position={[-0.37, 0.45, 0.06]}>
        <boxGeometry args={[0.68, 0.11, 0.66]} />
        <Mat c={C.sofaLight} rough={0.95} />
      </mesh>
      <mesh castShadow position={[0.37, 0.45, 0.06]}>
        <boxGeometry args={[0.68, 0.11, 0.66]} />
        <Mat c={C.sofaLight} rough={0.95} />
      </mesh>
      {/* almofadas decorativas */}
      <mesh castShadow position={[-0.62, 0.62, -0.18]} rotation={[0.15, 0, 0.08]}>
        <boxGeometry args={[0.26, 0.26, 0.1]} />
        <Mat c={C.amber} rough={0.95} />
      </mesh>
      <mesh castShadow position={[0.62, 0.62, -0.18]} rotation={[0.15, 0, -0.08]}>
        <boxGeometry args={[0.26, 0.26, 0.1]} />
        <Mat c={C.neonGlow} rough={0.95} />
      </mesh>
    </group>
  );
}

/* —————————————————— Balcões —————————————————— */

function Counter() {
  return (
    <group>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[1.84, 0.9, 0.62]} />
        <Mat c={C.counter} rough={0.6} />
      </mesh>
      <mesh position={[0, 0.05, 0.31]}>
        <boxGeometry args={[1.7, 0.1, 0.02]} />
        <Mat c={C.black} rough={0.7} />
      </mesh>
      {/* linha decorativa */}
      <mesh position={[0, 0.62, 0.315]}>
        <boxGeometry args={[1.84, 0.03, 0.01]} />
        <Mat c={C.steel} metal={0.5} rough={0.3} />
      </mesh>
      <mesh castShadow position={[0, 0.93, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.7]} />
        <Mat c={C.counterTop} rough={0.3} metal={0.4} />
      </mesh>
    </group>
  );
}

function Bar() {
  return (
    <group>
      <mesh castShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.84, 0.84, 0.6]} />
        <Mat c={C.woodDark} rough={0.6} />
      </mesh>
      <mesh position={[0, 0.2, 0.305]}>
        <boxGeometry args={[1.84, 0.05, 0.01]} />
        <Mat c={C.steel} metal={0.5} rough={0.3} />
      </mesh>
      <mesh castShadow position={[0, 0.87, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.68]} />
        <Mat c={C.woodLight} rough={0.35} />
      </mesh>
      {/* prateleiras traseiras */}
      <mesh castShadow position={[0, 1.16, -0.25]}>
        <boxGeometry args={[1.84, 0.05, 0.1]} />
        <Mat c={C.woodDark} rough={0.6} />
      </mesh>
      <mesh castShadow position={[0, 1.52, -0.25]}>
        <boxGeometry args={[1.84, 0.05, 0.1]} />
        <Mat c={C.woodDark} rough={0.6} />
      </mesh>
      <mesh castShadow position={[-0.85, 1.34, -0.27]}>
        <boxGeometry args={[0.06, 0.72, 0.06]} />
        <Mat c={C.woodDark} rough={0.6} />
      </mesh>
      <mesh castShadow position={[0.85, 1.34, -0.27]}>
        <boxGeometry args={[0.06, 0.72, 0.06]} />
        <Mat c={C.woodDark} rough={0.6} />
      </mesh>
      {/* garrafas */}
      <mesh castShadow position={[-0.5, 1.32, -0.25]}>
        <cylinderGeometry args={[0.045, 0.045, 0.3, 10]} />
        <Mat c={C.amber} op={0.9} rough={0.15} />
      </mesh>
      <mesh castShadow position={[-0.28, 1.35, -0.25]}>
        <cylinderGeometry args={[0.045, 0.045, 0.36, 10]} />
        <Mat c={C.green} op={0.9} rough={0.15} />
      </mesh>
      <mesh castShadow position={[-0.08, 1.3, -0.25]}>
        <cylinderGeometry args={[0.045, 0.045, 0.26, 10]} />
        <Mat c={C.pink} op={0.9} rough={0.15} />
      </mesh>
      <mesh castShadow position={[0.3, 1.33, -0.25]}>
        <cylinderGeometry args={[0.05, 0.05, 0.32, 10]} />
        <Mat c={C.neonGlow} op={0.85} rough={0.15} />
      </mesh>
      <mesh castShadow position={[0.55, 1.3, -0.25]}>
        <cylinderGeometry args={[0.045, 0.045, 0.28, 10]} />
        <Mat c={C.amber} op={0.9} rough={0.15} />
      </mesh>
      {/* cálice na bancada */}
      <mesh castShadow position={[0.6, 0.95, 0.1]}>
        <cylinderGeometry args={[0.03, 0.02, 0.09, 10]} />
        <Mat c={C.white} op={0.55} rough={0.1} />
      </mesh>
    </group>
  );
}

function Register() {
  return (
    <group>
      <mesh castShadow position={[0, 0.5, 0]}>
        <boxGeometry args={[0.86, 1.0, 0.6]} />
        <Mat c={C.counter} rough={0.6} />
      </mesh>
      <mesh position={[0, 0.06, 0.305]}>
        <boxGeometry args={[0.7, 0.12, 0.02]} />
        <Mat c={C.black} rough={0.7} />
      </mesh>
      <mesh castShadow position={[0, 1.03, 0]}>
        <boxGeometry args={[0.9, 0.06, 0.64]} />
        <Mat c={C.counterTop} rough={0.3} metal={0.4} />
      </mesh>
      {/* caixa registadora */}
      <mesh castShadow position={[-0.12, 1.13, -0.05]}>
        <boxGeometry args={[0.34, 0.14, 0.3]} />
        <Mat c={C.steelDark} metal={0.5} rough={0.35} />
      </mesh>
      <mesh castShadow position={[0.18, 1.24, -0.08]} rotation={[-0.45, 0, 0]}>
        <boxGeometry args={[0.42, 0.3, 0.04]} />
        <Mat c={C.black} e="#38bdf8" ei={0.5} rough={0.2} />
      </mesh>
    </group>
  );
}

/* —————————————————— Equipamento —————————————————— */

function Stove() {
  return (
    <group>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[0.88, 0.8, 0.88]} />
        <Mat c={C.steel} rough={0.35} metal={0.5} />
      </mesh>
      <mesh position={[0, 0.815, 0]}>
        <boxGeometry args={[0.88, 0.03, 0.88]} />
        <Mat c={C.steelDark} rough={0.4} metal={0.5} />
      </mesh>
      {[
        [-0.22, -0.22],
        [0.22, -0.22],
        [-0.22, 0.22],
        [0.22, 0.22],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.84, z]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.015, 16]} />
            <Mat c={C.black} rough={0.6} />
          </mesh>
          <mesh position={[0, 0.012, 0]}>
            <torusGeometry args={[0.07, 0.012, 6, 16]} />
            <Mat c={C.steelDark} metal={0.6} rough={0.3} />
          </mesh>
        </group>
      ))}
      {/* toalha na frente */}
      <mesh position={[-0.25, 0.55, 0.445]}>
        <boxGeometry args={[0.16, 0.22, 0.02]} />
        <Mat c={C.white} rough={0.9} />
      </mesh>
      {/* alças de portas */}
      <mesh position={[-0.2, 0.72, 0.45]}>
        <boxGeometry args={[0.24, 0.03, 0.03]} />
        <Mat c={C.steelDark} metal={0.6} rough={0.3} />
      </mesh>
      <mesh position={[0.2, 0.72, 0.45]}>
        <boxGeometry args={[0.24, 0.03, 0.03]} />
        <Mat c={C.steelDark} metal={0.6} rough={0.3} />
      </mesh>
    </group>
  );
}

function Oven() {
  return (
    <group>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.88, 0.9, 0.88]} />
        <Mat c={C.steel} rough={0.35} metal={0.5} />
      </mesh>
      <mesh position={[0, 0.42, 0.445]}>
        <boxGeometry args={[0.6, 0.32, 0.02]} />
        <Mat c={C.black} e="#f59e0b" ei={0.4} rough={0.15} />
      </mesh>
      <mesh position={[0, 0.42, 0.452]}>
        <boxGeometry args={[0.52, 0.24, 0.005]} />
        <Mat c="#3a2410" e="#ff9d3d" ei={0.9} rough={0.3} />
      </mesh>
      <mesh position={[0, 0.72, 0.45]}>
        <boxGeometry args={[0.62, 0.04, 0.04]} />
        <Mat c={C.steelDark} metal={0.6} rough={0.3} />
      </mesh>
      {/* botões */}
      {[-0.25, -0.08, 0.08, 0.25].map((x, i) => (
        <mesh key={i} position={[x, 0.86, 0.45]}>
          <cylinderGeometry args={[0.022, 0.022, 0.02, 10]} />
          <Mat c={C.black} rough={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function Fridge() {
  return (
    <group>
      <mesh castShadow position={[0, 0.9, 0]}>
        <boxGeometry args={[0.8, 1.8, 0.8]} />
        <Mat c={C.white} rough={0.3} metal={0.3} />
      </mesh>
      <mesh position={[0, 0.85, 0.405]}>
        <boxGeometry args={[0.8, 0.02, 0.01]} />
        <Mat c={C.steelDark} />
      </mesh>
      <mesh position={[0, 1.15, 0.41]}>
        <boxGeometry args={[0.04, 0.5, 0.03]} />
        <Mat c={C.steelDark} metal={0.6} rough={0.3} />
      </mesh>
      <mesh position={[0, 0.55, 0.41]}>
        <boxGeometry args={[0.04, 0.4, 0.03]} />
        <Mat c={C.steelDark} metal={0.6} rough={0.3} />
      </mesh>
      {/* ventilação superior */}
      <mesh position={[0, 1.72, 0.405]}>
        <boxGeometry args={[0.6, 0.06, 0.01]} />
        <Mat c={C.steelDark} metal={0.4} rough={0.5} />
      </mesh>
    </group>
  );
}

function KitchenStation() {
  return (
    <group>
      <mesh castShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.84, 0.84, 0.7]} />
        <Mat c={C.steelDark} rough={0.4} metal={0.5} />
      </mesh>
      <mesh position={[0, 0.08, 0.355]}>
        <boxGeometry args={[1.7, 0.14, 0.02]} />
        <Mat c={C.black} rough={0.7} />
      </mesh>
      <mesh castShadow position={[0, 0.87, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.76]} />
        <Mat c={C.steel} rough={0.25} metal={0.6} />
      </mesh>
      {/* tigela metálica */}
      <mesh castShadow position={[-0.5, 0.96, 0]}>
        <cylinderGeometry args={[0.17, 0.12, 0.14, 18]} />
        <Mat c={C.counterTop} metal={0.6} rough={0.25} />
      </mesh>
      {/* tábua de cortar */}
      <mesh castShadow position={[0.1, 0.915, 0.05]}>
        <boxGeometry args={[0.34, 0.03, 0.24]} />
        <Mat c={C.woodLight} rough={0.7} />
      </mesh>
      {/* panela */}
      <mesh castShadow position={[0.55, 0.95, -0.08]}>
        <cylinderGeometry args={[0.13, 0.11, 0.12, 16]} />
        <Mat c={C.black} rough={0.35} metal={0.4} />
      </mesh>
    </group>
  );
}

/* —————————————————— Decoração —————————————————— */

function Plant() {
  return (
    <group>
      <mesh castShadow position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.16, 0.12, 0.28, 16]} />
        <Mat c={C.terracotta} rough={0.8} />
      </mesh>
      <mesh position={[0, 0.285, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.035, 16]} />
        <Mat c="#8a4630" rough={0.8} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.14, 8]} />
        <Mat c="#5a3d24" rough={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.52, 0]}>
        <icosahedronGeometry args={[0.25, 0]} />
        <Mat c={C.green} rough={0.9} />
      </mesh>
      <mesh castShadow position={[0.11, 0.72, 0.06]}>
        <icosahedronGeometry args={[0.16, 0]} />
        <Mat c={C.greenDark} rough={0.9} />
      </mesh>
      <mesh castShadow position={[-0.1, 0.68, -0.06]}>
        <icosahedronGeometry args={[0.13, 0]} />
        <Mat c={C.green} rough={0.9} />
      </mesh>
    </group>
  );
}

function Lamp() {
  return (
    <group>
      <mesh castShadow position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.05, 20]} />
        <Mat c={C.black} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0, 1, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 2, 10]} />
        <Mat c={C.steelDark} metal={0.5} rough={0.4} />
      </mesh>
      <mesh castShadow position={[0, 2.05, 0]}>
        <cylinderGeometry args={[0.1, 0.2, 0.16, 20, 1, true]} />
        <Mat c={C.counter} rough={0.35} metal={0.6} />
      </mesh>
      <mesh position={[0, 1.98, 0]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <Mat c={C.warm} e={C.warm} ei={0.8} rough={0.3} />
      </mesh>
      <pointLight position={[0, 1.95, 0]} intensity={3} distance={5.5} color="#ffd9a0" decay={2} />
    </group>
  );
}

function NeonSign() {
  const group = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);

  // flicker de néon: oscilação fina + quedas raras de intensidade
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!group.current) return;
    const base = 1.55 + Math.sin(t * 9) * 0.07 + Math.sin(t * 2.3) * 0.05;
    const dip = Math.sin(t * 29.3) > 0.985 ? 0.4 : 1;
    const v = base * dip;
    group.current.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (m && m.isMeshStandardMaterial && m.emissiveIntensity > 1) {
        m.emissiveIntensity = v;
      }
    });
    if (light.current) light.current.intensity = 2.5 * dip;
  });

  return (
    <group ref={group}>
      <mesh castShadow position={[-0.8, 0.5, 0]}>
        <boxGeometry args={[0.07, 1, 0.07]} />
        <Mat c={C.black} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0.8, 0.5, 0]}>
        <boxGeometry args={[0.07, 1, 0.07]} />
        <Mat c={C.black} rough={0.5} />
      </mesh>
      <mesh castShadow position={[0, 1.12, 0]}>
        <boxGeometry args={[1.72, 0.58, 0.06]} />
        <Mat c={C.black} rough={0.5} />
      </mesh>
      <mesh position={[0, 1.12, 0.035]}>
        <boxGeometry args={[1.5, 0.07, 0.03]} />
        <Mat c="#0b2735" e={C.neonGlow} ei={1.6} rough={0.3} />
      </mesh>
      <mesh position={[-0.3, 0.98, 0.035]}>
        <boxGeometry args={[0.66, 0.07, 0.03]} />
        <Mat c="#0b2735" e={C.neonGlow} ei={1.6} rough={0.3} />
      </mesh>
      <mesh position={[0.28, 0.98, 0.035]}>
        <boxGeometry args={[0.5, 0.07, 0.03]} />
        <Mat c="#0b2735" e="#f472b6" ei={1.5} rough={0.3} />
      </mesh>
      <pointLight
        ref={light}
        position={[0, 1.1, 0.5]}
        intensity={2.5}
        distance={4.5}
        color="#38bdf8"
        decay={2}
      />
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
