"use client";

/**
 * RobotViewer.tsx
 * ─────────────────────────────────────────────────────────────
 * 3D Robot product viewer built with React Three Fiber.
 *
 * Performance rules followed:
 *   ✅ Canvas only rendered when visible (useInView)
 *   ✅ devicePixelRatio capped at 2
 *   ✅ Suspense fallback while loading
 *   ✅ Static fallback for reduced-motion / mobile
 *   ✅ Dynamic import (lazy loaded from parent)
 * ─────────────────────────────────────────────────────────────
 */

import { Suspense, useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Stars } from "@react-three/drei";
import RobotModel from "./RobotModel";
import { LoadingFallback, StaticFallback } from "./StaticFallback";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function useIsLowPower() {
  const [lowPower, setLowPower] = useState(false);
  useEffect(() => {
    // Check for low-power device signals
    const isMobile = /iPhone|Android|Mobile/i.test(navigator.userAgent);
    const cores = navigator.hardwareConcurrency ?? 4;
    setLowPower(isMobile && cores <= 4);
  }, []);
  return lowPower;
}

export default function RobotViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const lowPower = useIsLowPower();

  // Only render canvas when visible in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const showFallback = reducedMotion || lowPower;

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", borderRadius: 16, overflow: "hidden" }}
    >
      {showFallback ? (
        <StaticFallback />
      ) : isVisible ? (
        <Suspense fallback={<LoadingFallback />}>
          <Canvas
            shadows
            camera={{ position: [0, 0.5, 4.5], fov: 45 }}
            // Cap devicePixelRatio — perf rule
            dpr={[1, 2]}
            style={{ background: "transparent" }}
          >
            {/* Lighting */}
            <ambientLight intensity={0.4} />
            <directionalLight
              position={[5, 8, 5]}
              intensity={1.2}
              castShadow
              shadow-mapSize={[1024, 1024]}
            />
            <pointLight position={[-3, 2, -3]} intensity={0.5} color="#ff6b5b" />
            <pointLight position={[3, -1, 3]} intensity={0.3} color="#00ffd1" />

            {/* Environment map for reflections */}
            <Environment preset="city" />

            {/* Stars background */}
            <Stars radius={50} depth={30} count={800} factor={2} fade speed={0.5} />

            {/* Robot */}
            <RobotModel />

            {/* Contact shadow on ground */}
            <ContactShadows
              position={[0, -1.8, 0]}
              opacity={0.4}
              scale={4}
              blur={2}
              far={3}
            />

            {/* Orbit controls — let user rotate */}
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={2.5}
              maxDistance={7}
              minPolarAngle={Math.PI / 6}
              maxPolarAngle={Math.PI / 1.8}
              autoRotate={false}
            />
          </Canvas>
        </Suspense>
      ) : (
        <LoadingFallback />
      )}
    </div>
  );
}
