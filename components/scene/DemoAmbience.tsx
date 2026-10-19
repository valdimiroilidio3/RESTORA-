"use client";

import { DEMO_CHARACTERS, DEMO_PENDANTS, DEMO_PROPS } from "@/lib/demo";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { Person } from "./Characters";

/**
 * Ambiência exclusiva do layout de demonstração: lustres pendentes,
 * tachos/taças nas mesas, tapete e personagens. Desaparece assim que o
 * utilizador altera o layout (isDemo → false).
 */

function Pendant({ x, z, light }: { x: number; z: number; light?: boolean }) {
  return (
    <group position={[x, 0, z]}>
      {/* fixação ao teto (corte isométrico) */}
      <mesh position={[0, 2.92, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.04, 12]} />
        <meshStandardMaterial color="#22304a" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, 2.44, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.96, 6]} />
        <meshStandardMaterial color="#20242c" roughness={0.5} />
      </mesh>
      {/* cúpula */}
      <mesh castShadow position={[0, 1.95, 0]}>
        <cylinderGeometry args={[0.1, 0.28, 0.24, 20, 1, true]} />
        <meshStandardMaterial
          color="#2c3a52"
          roughness={0.35}
          metalness={0.6}
          side={2}
        />
      </mesh>
      <mesh position={[0, 1.86, 0]}>
        <sphereGeometry args={[0.055, 14, 14]} />
        <meshStandardMaterial
          color="#ffd9a0"
          emissive="#ffbe6b"
          emissiveIntensity={1.4}
          roughness={0.3}
        />
      </mesh>
      {light ? (
        <pointLight position={[0, 1.75, 0]} intensity={2.4} distance={4.6} color="#ffcf9e" decay={2} />
      ) : null}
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
    </group>
  );
}
