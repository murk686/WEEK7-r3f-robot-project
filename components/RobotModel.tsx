"use client";

/**
 * RobotModel.tsx
 * ─────────────────────────────────────────────────────────────
 * A procedural 3D robot built entirely from Three.js primitives
 * — no external GLB file needed.
 *
 * Built with React Three Fiber + drei.
 * Animates automatically with a floating + rotating motion.
 * ─────────────────────────────────────────────────────────────
 */

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function RobotModel() {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const antennaRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Float up and down
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.3;
    }

    // Head slight bob
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
    }

    // Eyes pulse/glow effect
    if (leftEyeRef.current && rightEyeRef.current) {
      const pulse = (Math.sin(t * 2) + 1) / 2;
      (leftEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.5 + pulse * 1.5;
      (rightEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.5 + pulse * 1.5;
    }

    // Antenna bob
    if (antennaRef.current) {
      antennaRef.current.rotation.z = Math.sin(t * 1.5) * 0.15;
    }
  });

  const metalMaterial = {
    color: "#2a2a3e",
    metalness: 0.8,
    roughness: 0.2,
  };

  const accentMaterial = {
    color: "#ff6b5b",
    metalness: 0.6,
    roughness: 0.3,
    emissive: "#ff6b5b",
    emissiveIntensity: 0.3,
  };

  const eyeMaterial = {
    color: "#00ffd1",
    emissive: "#00ffd1",
    emissiveIntensity: 1,
    metalness: 0,
    roughness: 0,
  };

  return (
    <group ref={groupRef}>

      {/* ── Body ── */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.2, 1.4, 0.8]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>

      {/* Body accent stripe */}
      <mesh position={[0, 0.1, 0.41]}>
        <boxGeometry args={[0.8, 0.08, 0.02]} />
        <meshStandardMaterial {...accentMaterial} />
      </mesh>

      {/* Chest circle */}
      <mesh position={[0, -0.1, 0.41]}>
        <cylinderGeometry args={[0.18, 0.18, 0.04, 32]} />
        <meshStandardMaterial color="#00ffd1" emissive="#00ffd1" emissiveIntensity={0.8} metalness={0} roughness={0} />
      </mesh>

      {/* Body bolts */}
      {[[-0.45, 0.5], [0.45, 0.5], [-0.45, -0.5], [0.45, -0.5]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.41]}>
          <cylinderGeometry args={[0.04, 0.04, 0.04, 8]} />
          <meshStandardMaterial color="#ff6b5b" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* ── Head ── */}
      <mesh ref={headRef} position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[1.0, 0.85, 0.75]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>

      {/* Left Eye */}
      <mesh ref={leftEyeRef} position={[-0.22, 1.2, 0.38]}>
        <boxGeometry args={[0.22, 0.14, 0.04]} />
        <meshStandardMaterial {...eyeMaterial} />
      </mesh>

      {/* Right Eye */}
      <mesh ref={rightEyeRef} position={[0.22, 1.2, 0.38]}>
        <boxGeometry args={[0.22, 0.14, 0.04]} />
        <meshStandardMaterial {...eyeMaterial} />
      </mesh>

      {/* Mouth */}
      <mesh position={[0, 0.95, 0.38]}>
        <boxGeometry args={[0.35, 0.06, 0.04]} />
        <meshStandardMaterial color="#ff6b5b" emissive="#ff6b5b" emissiveIntensity={0.6} />
      </mesh>

      {/* Head accent */}
      <mesh position={[0, 1.57, 0]}>
        <boxGeometry args={[0.8, 0.06, 0.55]} />
        <meshStandardMaterial {...accentMaterial} />
      </mesh>

      {/* ── Antenna ── */}
      <group ref={antennaRef} position={[0, 1.6, 0]}>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.35, 8]} />
          <meshStandardMaterial color="#888" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#ff6b5b" emissive="#ff6b5b" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* ── Neck ── */}
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.2, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* ── Left Arm ── */}
      <group position={[-0.85, 0.2, 0]}>
        {/* Shoulder */}
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial {...accentMaterial} />
        </mesh>
        {/* Upper arm */}
        <mesh position={[-0.1, 0, 0]} rotation={[0, 0, Math.PI / 8]}>
          <boxGeometry args={[0.28, 0.65, 0.28]} />
          <meshStandardMaterial {...metalMaterial} />
        </mesh>
        {/* Hand */}
        <mesh position={[-0.2, -0.45, 0]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color="#ff6b5b" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      {/* ── Right Arm ── */}
      <group position={[0.85, 0.2, 0]}>
        {/* Shoulder */}
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial {...accentMaterial} />
        </mesh>
        {/* Upper arm */}
        <mesh position={[0.1, 0, 0]} rotation={[0, 0, -Math.PI / 8]}>
          <boxGeometry args={[0.28, 0.65, 0.28]} />
          <meshStandardMaterial {...metalMaterial} />
        </mesh>
        {/* Hand */}
        <mesh position={[0.2, -0.45, 0]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color="#ff6b5b" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      {/* ── Left Leg ── */}
      <group position={[-0.35, -0.95, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[0.35, 0.65, 0.35]} />
          <meshStandardMaterial {...metalMaterial} />
        </mesh>
        {/* Foot */}
        <mesh position={[0, -0.68, 0.08]}>
          <boxGeometry args={[0.38, 0.18, 0.5]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* ── Right Leg ── */}
      <group position={[0.35, -0.95, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[0.35, 0.65, 0.35]} />
          <meshStandardMaterial {...metalMaterial} />
        </mesh>
        {/* Foot */}
        <mesh position={[0, -0.68, 0.08]}>
          <boxGeometry args={[0.38, 0.18, 0.5]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Shadow plane */}
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4, 4]} />
        <shadowMaterial opacity={0.3} />
      </mesh>

    </group>
  );
}
