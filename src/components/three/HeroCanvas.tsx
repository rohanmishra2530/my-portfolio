'use client';

import { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function BacklogCard({
  position,
  rotation,
  color,
  metalness,
  speed,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  metalness: number;
  speed: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    const isWide = window.innerWidth >= 1024;
    const scrollProgress = isWide ? Math.min(window.scrollY / 600, 1) : 0;
    meshRef.current.rotation.x =
      rotation[0] * (1 - scrollProgress * 0.5) +
      Math.sin(t * 0.6) * 0.1 +
      state.pointer.y * 0.14;
    meshRef.current.rotation.y =
      rotation[1] * (1 - scrollProgress * 0.5) +
      Math.cos(t * 0.5) * 0.12 +
      state.pointer.x * 0.16;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.08;
    const targetScale = hovered ? 1.08 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
      <mesh
        ref={meshRef}
        position={position}
        rotation={rotation}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[1.5, 0.95, 0.06]} />
        <meshStandardMaterial
          color={color}
          metalness={metalness}
          roughness={0.22}
          emissive={hovered ? '#D8B36A' : '#000000'}
          emissiveIntensity={hovered ? 0.25 : 0}
          transparent
          opacity={0.86}
        />
      </mesh>
    </Float>
  );
}

function OrbitRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.getElapsedTime();
    ringRef.current.rotation.z = t * 0.12;
    ringRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.08;
  });
  return (
    <mesh ref={ringRef} position={[0, 0.1, -0.8]}>
      <torusGeometry args={[2.1, 0.015, 16, 64]} />
      <meshStandardMaterial color="#D8B36A" metalness={0.8} roughness={0.2} transparent opacity={0.45} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#D8B36A" />
      <pointLight position={[-4, -2, 3]} intensity={2.2} color="#5B3FD6" />
      <pointLight position={[3, -3, 2]} intensity={1.5} color="#9B7BFF" />

      <OrbitRing />

      <BacklogCard position={[-1.4, 0.65, 0]} rotation={[0.15, 0.3, -0.08]} color="#151A3D" metalness={0.65} speed={0.8} />
      <BacklogCard position={[0.9, 0.9, -0.5]} rotation={[-0.1, -0.25, 0.06]} color="#5B3FD6" metalness={0.4} speed={1.0} />
      <BacklogCard position={[-0.4, -0.6, 0.4]} rotation={[0.08, 0.15, 0.1]} color="#2A1442" metalness={0.75} speed={0.9} />
      <BacklogCard position={[1.35, -0.45, -0.2]} rotation={[-0.12, -0.3, -0.05]} color="#D8B36A" metalness={0.85} speed={0.7} />
    </>
  );
}

function StaticPoster() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#151A3D]/60 via-[#0A0D1C] to-[#2A1442]/60"
    />
  );
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowMemory =
      typeof (navigator as unknown as { deviceMemory?: number }).deviceMemory === 'number' &&
      ((navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4) <= 2;

    let hasWebGL = false;
    try {
      const canvas = document.createElement('canvas');
      hasWebGL = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }

    if (!reducedMotion && !lowMemory && hasWebGL) {
      setCanRender3D(true);
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);

    const onVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="relative h-full w-full min-h-[300px]">
      {canRender3D ? (
        <Suspense fallback={<StaticPoster />}>
          <Canvas
            dpr={isMobile ? [1, 1.25] : [1, 1.5]}
            gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
            camera={{ position: [0, 0, 4.6], fov: 42 }}
            frameloop={isVisible ? 'always' : 'demand'}
            className="h-full w-full rounded-3xl"
          >
            <Scene />
          </Canvas>
        </Suspense>
      ) : (
        <StaticPoster />
      )}
    </div>
  );
}
