"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface MachineModelProps {
  reducedMotion?: boolean;
}

const TOOL_ANGLES = Array.from({ length: 10 }, (_, i) => (i * Math.PI * 2) / 10);

export function MachineModel({ reducedMotion = false }: MachineModelProps) {
  // Preload/retain reference to the project's compressed GLB asset
  useGLTF("/models/cnc-machine.glb");

  const machineRef = useRef<THREE.Group>(null);
  const tableRef = useRef<THREE.Group>(null);
  const saddleRef = useRef<THREE.Group>(null);
  const spindleHeadRef = useRef<THREE.Group>(null);
  const toolRef = useRef<THREE.Group>(null);
  const rotaryChuckRef = useRef<THREE.Group>(null);
  const atcCarouselRef = useRef<THREE.Group>(null);
  const cutGlowRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (machineRef.current) {
      machineRef.current.rotation.y = -0.52 + Math.sin(t * 0.25) * 0.08;
    }
    if (saddleRef.current) {
      saddleRef.current.position.z = 0.22 + Math.sin(t * 0.65) * 0.14;
    }
    if (tableRef.current) {
      tableRef.current.position.x = Math.sin(t * 0.95) * 0.26;
    }
    if (spindleHeadRef.current) {
      spindleHeadRef.current.position.y = 1.62 + Math.sin(t * 1.3) * 0.14;
    }
    if (toolRef.current) {
      toolRef.current.rotation.y += delta * 18;
    }
    if (rotaryChuckRef.current) {
      rotaryChuckRef.current.rotation.x = Math.sin(t * 0.45) * 0.55;
    }
    if (atcCarouselRef.current) {
      atcCarouselRef.current.rotation.y += delta * 0.18;
    }
    if (cutGlowRef.current) {
      const pulse = 0.85 + Math.sin(t * 8) * 0.25;
      cutGlowRef.current.scale.set(pulse, 1, pulse);
    }
  });

  return (
    <group ref={machineRef} position={[0, -1.08, 0]} rotation={[0, -0.52, 0]}>
      {/* Leveling Feet */}
      {[
        [-1.18, 0.04, 0.86],
        [1.18, 0.04, 0.86],
        [-1.18, 0.04, -0.86],
        [1.18, 0.04, -0.86],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.09, 0.11, 0.08, 16]} />
          <meshStandardMaterial color="#1d2f3a" metalness={0.85} roughness={0.3} />
        </mesh>
      ))}

      {/* Heavy Ribbed Cast-Iron Base */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.65, 0.36, 1.98]} />
        <meshStandardMaterial color="#0d222e" metalness={0.78} roughness={0.34} />
      </mesh>

      {/* Coolant & Chip Tray Lip */}
      <mesh position={[0, 0.44, 0.08]}>
        <boxGeometry args={[2.42, 0.06, 1.72]} />
        <meshStandardMaterial color="#143242" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Y-Axis Linear Guideways */}
      {[-0.44, 0.44].map((x) => (
        <mesh key={x} position={[x, 0.5, 0.22]}>
          <boxGeometry args={[0.075, 0.055, 1.32]} />
          <meshStandardMaterial color="#dce6eb" metalness={0.96} roughness={0.12} />
        </mesh>
      ))}

      {/* Y-Axis Saddle + X-Axis Precision T-Slot Table */}
      <group ref={saddleRef} position={[0, 0.56, 0.22]}>
        <mesh castShadow>
          <boxGeometry args={[1.15, 0.09, 0.78]} />
          <meshStandardMaterial color="#1f3b49" metalness={0.85} roughness={0.28} />
        </mesh>

        {/* X-Axis Linear Rails */}
        {[-0.24, 0.24].map((z) => (
          <mesh key={z} position={[0, 0.06, z]}>
            <boxGeometry args={[1.62, 0.035, 0.055]} />
            <meshStandardMaterial color="#d8e3e8" metalness={0.95} roughness={0.14} />
          </mesh>
        ))}

        {/* Moving Worktable */}
        <group ref={tableRef} position={[0, 0.13, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.56, 0.11, 0.68]} />
            <meshStandardMaterial color="#9eb0b9" metalness={0.92} roughness={0.18} />
          </mesh>

          {/* Machined T-Slots */}
          {[-0.2, -0.07, 0.07, 0.2].map((zOff) => (
            <mesh key={zOff} position={[0, 0.058, zOff]}>
              <boxGeometry args={[1.54, 0.012, 0.028]} />
              <meshStandardMaterial color="#0b1f29" metalness={0.7} roughness={0.45} />
            </mesh>
          ))}

          {/* UCAM-Inspired 4th-Axis Rotary Table + Workpiece */}
          <group position={[-0.4, 0.19, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.28, 0.27, 0.32]} />
              <meshStandardMaterial color="#b23b3b" metalness={0.5} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.14, 0]}>
              <boxGeometry args={[0.22, 0.03, 0.26]} />
              <meshStandardMaterial color="#253844" metalness={0.85} roughness={0.25} />
            </mesh>

            <group ref={rotaryChuckRef} position={[0.17, 0.01, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.135, 0.135, 0.075, 28]} />
                <meshStandardMaterial color="#e1eaee" metalness={0.96} roughness={0.14} />
              </mesh>
              {/* Chuck Jaws */}
              {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => (
                <mesh
                  key={idx}
                  position={[0.045, Math.cos(ang) * 0.08, Math.sin(ang) * 0.08]}
                >
                  <boxGeometry args={[0.04, 0.035, 0.035]} />
                  <meshStandardMaterial color="#20313b" metalness={0.9} roughness={0.2} />
                </mesh>
              ))}
              {/* Machined Valve/Pump Housing Billet */}
              <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.078, 0.078, 0.18, 24]} />
                <meshStandardMaterial color="#c4d1d8" metalness={0.94} roughness={0.15} />
              </mesh>
              <mesh position={[0.19, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.095, 0.095, 0.035, 24]} />
                <meshStandardMaterial color="#5DE0B0" metalness={0.75} roughness={0.25} />
              </mesh>
            </group>
          </group>

          {/* Precision Vise & Valve Body Fixture */}
          <group position={[0.28, 0.12, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.42, 0.13, 0.34]} />
              <meshStandardMaterial color="#1f3b49" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.1, 0]} castShadow>
              <cylinderGeometry args={[0.11, 0.12, 0.11, 20]} />
              <meshStandardMaterial color="#cbd6dc" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Active Cutting Ring Highlight */}
            <mesh ref={cutGlowRef} position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.008, 20]} />
              <meshStandardMaterial
                color="#5DE0B0"
                emissive="#5DE0B0"
                emissiveIntensity={1.6}
                transparent
                opacity={0.75}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Rear Vertical Cast Column */}
      <mesh position={[0, 1.42, -0.56]} castShadow>
        <boxGeometry args={[0.88, 2.02, 0.62]} />
        <meshStandardMaterial color="#132b38" metalness={0.78} roughness={0.32} />
      </mesh>

      {/* Column Twin Z-Axis Linear Ways */}
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} position={[x, 1.52, -0.23]}>
          <boxGeometry args={[0.065, 1.58, 0.05]} />
          <meshStandardMaterial color="#e0eaef" metalness={0.96} roughness={0.12} />
        </mesh>
      ))}

      {/* Z-Axis Servo Drive Motor on Top of Column */}
      <mesh position={[0, 2.55, -0.56]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.3, 20]} />
        <meshStandardMaterial color="#1c3947" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Animated Spindle Head & High-Speed BT40 Tool */}
      <group ref={spindleHeadRef} position={[0, 1.62, 0.1]}>
        <mesh castShadow>
          <boxGeometry args={[0.56, 0.68, 0.56]} />
          <meshStandardMaterial color="#1b3948" metalness={0.8} roughness={0.26} />
        </mesh>

        {/* Front Spindle Accent Plate */}
        <mesh position={[0, 0.04, 0.285]}>
          <boxGeometry args={[0.42, 0.44, 0.02]} />
          <meshStandardMaterial color="#dfe8ec" metalness={0.55} roughness={0.32} />
        </mesh>

        {/* Emerald Machining Status Strip */}
        <mesh position={[0, 0.3, 0.29]}>
          <boxGeometry args={[0.46, 0.04, 0.02]} />
          <meshStandardMaterial
            color="#5DE0B0"
            emissive="#5DE0B0"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* Spindle Cartridge Nose */}
        <mesh position={[0, -0.44, 0.08]} castShadow>
          <cylinderGeometry args={[0.145, 0.125, 0.24, 24]} />
          <meshStandardMaterial color="#dde6ea" metalness={0.95} roughness={0.14} />
        </mesh>

        {/* Coolant Nozzle Ring */}
        <mesh position={[0, -0.54, 0.08]}>
          <torusGeometry args={[0.11, 0.014, 12, 24]} />
          <meshStandardMaterial
            color="#16865F"
            emissive="#16865F"
            emissiveIntensity={0.8}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        {/* Rotating BT40 Tool Holder & Carbide Endmill */}
        <group ref={toolRef} position={[0, -0.63, 0.08]}>
          <mesh>
            <cylinderGeometry args={[0.072, 0.055, 0.15, 16]} />
            <meshStandardMaterial color="#7e919b" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.18, 12]} />
            <meshStandardMaterial
              color="#5DE0B0"
              emissive="#16865F"
              emissiveIntensity={1.1}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        </group>
      </group>

      {/* 10-Pocket Automatic Tool Changer (ATC) Carousel */}
      <group ref={atcCarouselRef} position={[-0.78, 1.88, -0.08]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.1, 24]} />
          <meshStandardMaterial color="#162e3a" metalness={0.85} roughness={0.28} />
        </mesh>
        {TOOL_ANGLES.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.25, -0.1, Math.sin(angle) * 0.25]}
          >
            <cylinderGeometry args={[0.024, 0.016, 0.14, 10]} />
            <meshStandardMaterial color="#c9d5db" metalness={0.92} roughness={0.18} />
          </mesh>
        ))}
      </group>

      {/* Open-Bay Sheet Metal Enclosure Frame (Clear Front View Into Machining Bay) */}
      {/* Left Side Panel with Viewing Window Cutout */}
      <mesh position={[-1.26, 1.38, -0.25]} castShadow>
        <boxGeometry args={[0.09, 1.88, 1.25]} />
        <meshStandardMaterial color="#d2dce1" metalness={0.4} roughness={0.38} />
      </mesh>
      <mesh position={[-1.26, 2.15, 0.56]}>
        <boxGeometry args={[0.09, 0.34, 0.58]} />
        <meshStandardMaterial color="#143242" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[-1.26, 0.65, 0.56]}>
        <boxGeometry args={[0.09, 0.42, 0.58]} />
        <meshStandardMaterial color="#d2dce1" metalness={0.4} roughness={0.38} />
      </mesh>

      {/* Right Side Structural Frame */}
      <mesh position={[1.26, 1.38, -0.25]} castShadow>
        <boxGeometry args={[0.09, 1.88, 1.25]} />
        <meshStandardMaterial color="#d2dce1" metalness={0.4} roughness={0.38} />
      </mesh>

      {/* Top Roof Canopy + Emerald LED Worklight */}
      <mesh position={[0, 2.34, 0.02]} castShadow>
        <boxGeometry args={[2.62, 0.12, 1.86]} />
        <meshStandardMaterial color="#0f2835" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={[0, 2.34, 0.96]}>
        <boxGeometry args={[2.62, 0.075, 0.04]} />
        <meshStandardMaterial
          color="#16865F"
          emissive="#5DE0B0"
          emissiveIntensity={0.6}
        />
      </mesh>
      {/* Interior Overhead LED Bar */}
      <mesh position={[0, 2.26, 0.2]}>
        <boxGeometry args={[1.3, 0.025, 0.1]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#5DE0B0"
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Front Corner Columns */}
      {[-1.26, 1.26].map((x) => (
        <mesh key={x} position={[x, 1.38, 0.9]}>
          <boxGeometry args={[0.1, 1.9, 0.1]} />
          <meshStandardMaterial color="#143242" metalness={0.75} roughness={0.3} />
        </mesh>
      ))}

      {/* Subtle Tinted Tempered Glass Side-Slide Doors (Partially Open) */}
      <mesh position={[-0.85, 1.38, 0.89]}>
        <boxGeometry args={[0.72, 1.66, 0.02]} />
        <meshPhysicalMaterial
          color="#5DE0B0"
          transparent
          opacity={0.14}
          roughness={0.1}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0.92, 1.38, 0.89]}>
        <boxGeometry args={[0.58, 1.66, 0.02]} />
        <meshPhysicalMaterial
          color="#5DE0B0"
          transparent
          opacity={0.14}
          roughness={0.1}
          metalness={0.1}
        />
      </mesh>

      {/* Operator CNC Control Pendant (Right Front) */}
      <group position={[1.48, 1.48, 0.72]} rotation={[0, -0.35, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.42, 0.66, 0.18]} />
          <meshStandardMaterial color="#112733" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Glowing CNC HMI Display */}
        <mesh position={[0, 0.12, 0.095]}>
          <planeGeometry args={[0.32, 0.22]} />
          <meshStandardMaterial
            color="#0b2c25"
            emissive="#5DE0B0"
            emissiveIntensity={0.95}
          />
        </mesh>
        {/* Cycle Start / Stop Buttons */}
        <mesh position={[-0.08, -0.14, 0.098]}>
          <cylinderGeometry args={[0.024, 0.024, 0.02, 16]} />
          <meshStandardMaterial
            color="#5DE0B0"
            emissive="#16865F"
            emissiveIntensity={1.2}
          />
        </mesh>
        <mesh position={[0.08, -0.14, 0.098]}>
          <cylinderGeometry args={[0.028, 0.028, 0.024, 16]} />
          <meshStandardMaterial color="#d94444" emissive="#8f1d1d" emissiveIntensity={0.7} />
        </mesh>
      </group>

      {/* Tri-Color Machine Beacon Tower */}
      <group position={[1.22, 2.55, 0.8]}>
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.16, 12]} />
          <meshStandardMaterial color="#c8d4da" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.14, 16]} />
          <meshStandardMaterial
            color="#5DE0B0"
            emissive="#5DE0B0"
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>

      {/* Interior Machining Bay Worklight */}
      <pointLight
        position={[0, 1.5, 0.4]}
        color="#5DE0B0"
        intensity={3.4}
        distance={4.5}
      />
    </group>
  );
}

useGLTF.preload("/models/cnc-machine.glb");
