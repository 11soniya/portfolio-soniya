"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AtmosphericField() {
  const pointsRef = useRef<THREE.Points>(null);
  const prismRef = useRef<THREE.Mesh>(null);

  const positions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread for SSR/CSR stability
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      arr[i * 3] = (r1 - 0.5) * 14;
      arr[i * 3 + 1] = (r2 - 0.5) * 8;
      arr[i * 3 + 2] = (r3 - 0.5) * 8 - 2;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.035;
      pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.05;
    }
    if (prismRef.current) {
      prismRef.current.rotation.y = t * 0.14;
      prismRef.current.rotation.x = Math.sin(t * 0.22) * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} color="#e50914" intensity={2.2} />
      <pointLight position={[-4, -2, 2]} color="#38bdf8" intensity={0.8} />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.042}
          color="#ffffff"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>

      <mesh ref={prismRef} position={[2.6, 0.2, -1.6]}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial
          color="#e50914"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
    </>
  );
}

export function HeroBackground3D() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      >
        <AtmosphericField />
      </Canvas>
    </div>
  );
}
