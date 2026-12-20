"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Grid, OrbitControls, SpotLight } from "@react-three/drei";
import * as THREE from "three";
import { MachineModel } from "@/components/three/MachineModel";
import { IndustrialParticles } from "@/components/three/IndustrialParticles";

function InteractiveStage({
  reducedMotion,
  children,
}: {
  reducedMotion: boolean;
  children: ReactNode;
}) {
  const stageRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !stageRef.current) return;
    const targetRotY = state.pointer.x * 0.12;
    const targetRotX = -state.pointer.y * 0.05;
    stageRef.current.rotation.y = THREE.MathUtils.lerp(
      stageRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 2.5)
    );
    stageRef.current.rotation.x = THREE.MathUtils.lerp(
      stageRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 2.5)
    );
  });

  return <group ref={stageRef}>{children}</group>;
}

function StaticIndustrialFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#5DE0B0]/20 bg-[#0b202b]"
      aria-hidden="true"
    >
      <div className="bg-industrial-grid absolute inset-0 opacity-70" />
      <svg
        width="360"
        height="300"
        viewBox="0 0 460 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 max-w-[85%]"
      >
        <rect
          x="60"
          y="40"
          width="340"
          height="280"
          rx="16"
          stroke="#5DE0B0"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <rect
          x="110"
          y="85"
          width="240"
          height="170"
          rx="8"
          stroke="#16865F"
          strokeWidth="2"
        />
        <rect x="195" y="105" width="70" height="80" rx="4" stroke="#5DE0B0" strokeWidth="1.5" />
        <line x1="230" y1="185" x2="230" y2="230" stroke="#5DE0B0" strokeWidth="3" />
        <rect x="135" y="232" width="190" height="16" rx="2" fill="#16865F" fillOpacity="0.45" />
        <line x1="40" y1="336" x2="420" y2="336" stroke="#5DE0B0" strokeOpacity="0.4" />
      </svg>
    </div>
  );
}

export default function CncHeroScene() {
  const [canRenderWebGL] = useState<boolean>(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      return Boolean(gl);
    } catch {
      return false;
    }
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleMotionChange);
    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  if (!canRenderWebGL) {
    return <StaticIndustrialFallback />;
  }

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [2.55, 1.35, 3.85], fov: 38, near: 0.1, far: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[4, 6, 4.5]}
          intensity={1.9}
          color="#edf8f4"
          castShadow
        />
        <directionalLight
          position={[-4.5, 3.5, -2]}
          intensity={1.1}
          color="#5DE0B0"
        />

        <SpotLight
          position={[0.2, 4.3, 1.8]}
          angle={0.5}
          penumbra={0.75}
          intensity={3.6}
          distance={12}
          attenuation={4.5}
          anglePower={5}
          color="#5DE0B0"
        />

        <Suspense fallback={null}>
          <Environment preset="city" environmentIntensity={0.5} />
          <InteractiveStage reducedMotion={reducedMotion}>
            <MachineModel reducedMotion={reducedMotion} />
          </InteractiveStage>
        </Suspense>

        <IndustrialParticles count={95} reducedMotion={reducedMotion} />

        <Grid
          position={[0, -1.09, 0]}
          args={[18, 18]}
          cellSize={0.45}
          cellThickness={0.6}
          cellColor="#102C3A"
          sectionSize={1.8}
          sectionThickness={1.1}
          sectionColor="#16865F"
          fadeDistance={10}
          fadeStrength={1.6}
          infiniteGrid
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 0.25, 0]}
          rotateSpeed={0.55}
        />
      </Canvas>
    </div>
  );
}
