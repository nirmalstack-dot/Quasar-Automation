"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface IndustrialParticlesProps {
  count?: number;
  reducedMotion?: boolean;
}

export function IndustrialParticles({
  count = 140,
  reducedMotion = false,
}: IndustrialParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so hydration/re-renders stay stable
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 24634.6345;
      const seed3 = Math.sin(i * 39.425) * 19384.2341;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      arr[i * 3] = (rx - 0.5) * 12;
      arr[i * 3 + 1] = ry * 5.2 + 0.2;
      arr[i * 3 + 2] = (rz - 0.5) * 9;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        color="#5DE0B0"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
