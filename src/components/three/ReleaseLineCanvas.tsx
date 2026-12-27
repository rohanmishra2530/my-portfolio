'use client';

import { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const GATES = [
  { label: 'Capture', x: -6 },
  { label: 'Prioritise', x: -3 },
  { label: 'Build', x: 0 },
  { label: 'Test', x: 3 },
  { label: 'Release', x: 6 },
];

const SLABS = [
  { label: 'Rewards store', x: -3.2, y: 0.7, z: -0.6 },
  { label: 'Course builder', x: -2.6, y: 1.1, z: 0.5 },
  { label: 'Telegram poll', x: -0.2, y: 0.9, z: -0.5 },
  { label: 'Raise hand', x: 0.4, y: 0.6, z: 0.6 },
];

const SKYLINE = [
  { label: 'Career Will 10M+', h: 2.2, x: 5.2 },
  { label: 'Rojgar 10M+', h: 2.2, x: 5.8 },
  { label: 'Bada Business 5M+', h: 1.5, x: 6.4 },
  { label: 'Vidyagram 5M+', h: 1.5, x: 7.0 },
  { label: 'Sourav Joshi 1M+', h: 0.9, x: 7.6 },
  { label: 'Latent 1M+', h: 0.9, x: 8.2 },
];

function ReleaseTrack() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.5, 0.2, 0),
      new THREE.Vector3(-3, 0.4, 0.4),
      new THREE.Vector3(0, 0.6, -0.3),
      new THREE.Vector3(3, 0.4, 0.3),
      new THREE.Vector3(7.5, 0.3, 0),
    ]);
    return new THREE.TubeGeometry(curve, 64, 0.04, 8, false);
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.8} />
    </mesh>
  );
}

function InstancedRequests({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(
    () => Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const progress = ((t * 0.25 + offsets[i]) % 1);
      const x = -8 + progress * 3;
      const y = 0.3 + Math.sin(t * 2 + i) * 0.25;
      const z = Math.cos(t * 1.5 + i) * 0.45;
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(0.06);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.5} />
    </instancedMesh>
  );
}

function CameraRig() {
  useFrame((state) => {
    const scrollMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const scrollProgress = Math.min(window.scrollY / scrollMax, 1);
    const targetX = -4 + scrollProgress * 9;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX + state.pointer.x * 0.5,
      0.06
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      2.2 + state.pointer.y * 0.3,
      0.06
    );
    state.camera.lookAt(targetX, 0.5, 0);
  });
  return null;
}

function Scene({ isMobile }: { isMobile: boolean }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 4, 3]} intensity={1.8} color="#1FD18B" />
      <gridHelper args={[24, 24, '#26262A', '#141416']} position={[0, -0.2, 0]} />

      <ReleaseTrack />
      <InstancedRequests count={isMobile ? 50 : 110} />

      {/* 5 Gates */}
      {GATES.map((g) => (
        <group key={g.label} position={[g.x, 0.6, 0]}>
          <mesh>
            <torusGeometry args={[0.75, 0.02, 8, 32]} />
            <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.6} />
          </mesh>
          <Text position={[0, 1.05, 0]} fontSize={0.22} color="#F4F4F2" anchorX="center">
            {g.label}
          </Text>
        </group>
      ))}

      {/* 3D Slab Cards */}
      {SLABS.map((s) => (
        <group key={s.label} position={[s.x, s.y, s.z]}>
          <mesh>
            <boxGeometry args={[1.1, 0.42, 0.06]} />
            <meshStandardMaterial color="#141416" metalness={0.5} roughness={0.3} />
          </mesh>
          <Text position={[0, 0, 0.05]} fontSize={0.11} color="#1FD18B" anchorX="center">
            {s.label}
          </Text>
        </group>
      ))}

      {/* 3D Bar Skyline at Release */}
      {SKYLINE.map((bar) => (
        <group key={bar.label} position={[bar.x, bar.h / 2 - 0.2, -0.6]}>
          <mesh>
            <boxGeometry args={[0.35, bar.h, 0.35]} />
            <meshStandardMaterial color="#141416" emissive="#1FD18B" emissiveIntensity={0.25} />
          </mesh>
          <Text
            position={[0, bar.h / 2 + 0.2, 0]}
            fontSize={0.1}
            color="#9A9AA0"
            anchorX="center"
          >
            {bar.label}
          </Text>
        </group>
      ))}

      <CameraRig />
    </>
  );
}

function StaticPoster() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          The Release Line
        </p>
        <p className="mt-2 font-mono text-xs text-[var(--muted)]">
          Capture &rarr; Prioritise &rarr; Build &rarr; Test &rarr; Release (30M+ combined downloads)
        </p>
      </div>
    </div>
  );
}

export function ReleaseLineCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowMem =
      typeof (navigator as unknown as { deviceMemory?: number }).deviceMemory === 'number' &&
      ((navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4) <= 2;

    let hasWebGL = false;
    try {
      const c = document.createElement('canvas');
      hasWebGL = !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }

    if (!reduced && !lowMem && hasWebGL) {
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

    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="mt-16 h-[240px] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] sm:h-[300px]"
    >
      {canRender3D ? (
        <Suspense fallback={<StaticPoster />}>
          <Canvas
            dpr={isMobile ? [1, 1.25] : [1, 1.5]}
            gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
            camera={{ position: [-4, 2.2, 6.2], fov: 45 }}
            frameloop={isVisible ? 'always' : 'demand'}
          >
            <Scene isMobile={isMobile} />
          </Canvas>
        </Suspense>
      ) : (
        <StaticPoster />
      )}
    </div>
  );
}
