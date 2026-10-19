"use client";

import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { DemoAmbience } from "./DemoAmbience";
import { InteractionPlane } from "./InteractionPlane";
import { ObjectsLayer } from "./ObjectsLayer";
import { Room } from "./Room";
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
      maxZoom={80}
      target={[0, 0.4, 0]}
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
      camera={{ position: [17, 17, 17], zoom: 26 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="touch-none"
    >
      <color attach="background" args={["#080b12"]} />
      <fog attach="fog" args={["#080b12", 40, 100]} />

      {/* luz de cena: ambiente + hemisfério (céu/solo) + sol principal */}
      <ambientLight intensity={0.5} />
      <hemisphereLight args={["#8fb3e8", "#1a1208", 0.4]} />
      <directionalLight
        position={[12, 18, 9]}
        intensity={1.25}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-far={55}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-10, 7, -12]} intensity={0.35} color="#38bdf8" />

      <CameraRig />

      <Suspense fallback={null}>
        <Room />
        <Stage />
        <ObjectsLayer />
        <DemoAmbience />
        <InteractionPlane />
      </Suspense>
    </Canvas>
  );
}
