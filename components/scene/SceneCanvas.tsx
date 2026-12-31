"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { DemoAmbience } from "./DemoAmbience";
import { InteractionPlane } from "./InteractionPlane";
import { ObjectsLayer } from "./ObjectsLayer";
import { Room } from "./Room";
import { Stage } from "./Stage";

/** Posterização em desktop (telemóvel fica leve, sem composer). */
function useIsDesktop() {
  const [is, setIs] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const fn = () => setIs(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return is;
}

const INTRO_FROM = 12;
const INTRO_TO = 26;
const INTRO_SECONDS = 1.5;

/** Câmara isométrica (ortográfica) com zoom, rotação e pan + dolly de entrada. */
function CameraRig() {
  const draggingId = useRestaurantStore((s) => s.draggingId);
  const controls = useThree((s) => s.controls) as { enabled: boolean } | null;
  const introDone = useRef(false);
  const t0 = useRef<number | null>(null);

  useEffect(() => {
    if (controls) controls.enabled = !draggingId;
  }, [controls, draggingId]);

  useFrame((state) => {
    if (introDone.current) return;
    const cam = state.camera as THREE.OrthographicCamera;
    if (t0.current === null) {
      t0.current = state.clock.elapsedTime;
      cam.zoom = INTRO_FROM;
      cam.updateProjectionMatrix();
    }
    const t = Math.min(1, (state.clock.elapsedTime - t0.current) / INTRO_SECONDS);
    const eased = 1 - Math.pow(1 - t, 3);
    cam.zoom = INTRO_FROM + (INTRO_TO - INTRO_FROM) * eased;
    cam.updateProjectionMatrix();
    if (t >= 1) introDone.current = true;
  });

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
  const isDesktop = useIsDesktop();

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      orthographic
      camera={{ position: [17, 17, 17], zoom: INTRO_TO }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl, scene }) => {
        gl.toneMappingExposure = 1.06;
        scene.environmentIntensity = 0.45;
      }}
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

      {/* ambiente de reflexos procedural (sem downloads): janelas, cozinha e céu */}
      <Environment resolution={64} frames={1}>
        <Lightformer
          intensity={1.4}
          position={[0, 4, -9.5]}
          scale={[12, 3.2, 1]}
          color="#31517c"
        />
        <Lightformer
          intensity={0.9}
          position={[-9.5, 3, 0]}
          rotation-y={Math.PI / 2}
          scale={[12, 3.2, 1]}
          color="#24395c"
        />
        <Lightformer
          intensity={1.6}
          position={[0, 2.4, 9.5]}
          rotation-y={Math.PI}
          scale={[8, 2.4, 1]}
          color="#e8a95c"
        />
        <Lightformer
          intensity={0.7}
          position={[0, 10, 0]}
          rotation-x={Math.PI / 2}
          scale={[14, 14, 1]}
          color="#7ea6d8"
        />
      </Environment>

      <CameraRig />

      <Suspense fallback={null}>
        <Room />
        <Stage />
        <ObjectsLayer />
        <DemoAmbience />
        <InteractionPlane />
      </Suspense>

      {/* bloom (neon, lâmpadas, forno) + vinheta suave — só em desktop */}
      {isDesktop ? (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.25}
            mipmapBlur
            radius={0.72}
          />
          <Vignette eskil={false} offset={0.22} darkness={0.62} />
        </EffectComposer>
      ) : null}
    </Canvas>
  );
}
