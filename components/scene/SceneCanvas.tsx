"use client";

import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { InteractionPlane } from "./InteractionPlane";
import { ObjectsLayer } from "./ObjectsLayer";
import { Stage } from "./Stage";

/** Câmara isométrica (ortográfica) com zoom, rotação e pan. */
function CameraRig() {
  const draggingId = useRestaurantStore((s) => s.draggingId);
  const controls = useThree((s) => s.controls) as { enabled: boolean } | null;

  useEffect(() => {
    if (controls) controls.enabled = !draggingId;
  }, [controls, draggingId]);

  return (
    <OrbitControls
      makeDefault
      enableDamping
      dampingFactor={0.09}
      minPolarAngle={0.15}
      maxPolarAngle={Math.PI / 2 - 0.06}
      minZoom={9}
      maxZoom={70}
      target={[0, 0, 0]}
      enabled={!draggingId}
    />
  );
}

export function SceneCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      orthographic
      camera={{ position: [15, 15, 15], zoom: 26 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="touch-none"
    >
      <color attach="background" args={["#080b12"]} />
      <fog attach="fog" args={["#080b12", 36, 75]} />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[10, 16, 8]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-far={45}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-8, 6, -10]} intensity={0.3} color="#38bdf8" />

      <CameraRig />

      <Suspense fallback={null}>
        <Stage />
        <ObjectsLayer />
        <InteractionPlane />
      </Suspense>
    </Canvas>
  );
}
