'use client';

import { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Play, Pause, RotateCcw } from 'lucide-react';

const GATE_CAPTIONS = [
  {
    num: '01',
    name: 'Capture',
    caption: 'A request comes in and I find the real problem.',
  },
  {
    num: '02',
    name: 'Prioritise',
    caption: 'Now, Next, Later, decided with Product and Engineering.',
  },
  {
    num: '03',
    name: 'Build',
    caption: 'Developers build, I keep dependencies visible.',
  },
  {
    num: '04',
    name: 'Test',
    caption: 'UAT on web and Android, bugs tracked to sign-off.',
  },
  {
    num: '05',
    name: 'Release',
    caption: 'Ship, then measure adoption and CSAT.',
  },
];

const SLABS = [
  { label: 'Rewards store', t: 0.28, side: 1.7 },
  { label: 'Course builder', t: 0.42, side: -1.7 },
  { label: 'Telegram poll', t: 0.58, side: 1.7 },
  { label: 'Raise hand', t: 0.72, side: -1.7 },
];

const SKYLINE_DATA = [
  { label: 'Career Will 10M+', downloadsM: 10 },
  { label: 'Rojgar 10M+', downloadsM: 10 },
  { label: 'Bada Business 5M+', downloadsM: 5 },
  { label: 'Vidyagram 5M+', downloadsM: 5 },
  { label: 'Sourav Joshi 1M+', downloadsM: 1 },
  { label: 'Latent 1M+', downloadsM: 1 },
];

const MAX_SQRT = Math.sqrt(10);

function useFitCamera(bounds: THREE.Box3) {
  const { camera, size } = useThree();

  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    const center = new THREE.Vector3();
    const boxSize = new THREE.Vector3();
    bounds.getCenter(center);
    bounds.getSize(boxSize);

    const fovRad = THREE.MathUtils.degToRad(persp.fov);
    const aspect = size.width / Math.max(size.height, 1);
    const fitHeightDist = boxSize.y / (2 * Math.tan(fovRad / 2));
    const fitWidthDist = boxSize.x / (2 * Math.tan(fovRad / 2) * aspect);
    const distance = Math.max(fitHeightDist, fitWidthDist) * 1.08;

    persp.position.set(center.x, center.y + distance * 0.42, center.z + distance * 0.92);
    persp.lookAt(center.x, center.y, center.z);
    persp.updateProjectionMatrix();
  }, [bounds, camera, size.width, size.height]);
}

function StreamingParticles({
  curve,
  count,
  playing,
}: {
  curve: THREE.CatmullRomCurve3;
  count: number;
  playing: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        offset: i / count,
        speed: 0.14 + (i % 7) * 0.015,
        latX: ((i % 11) / 10 - 0.5) * 0.28,
        latY: ((i % 5) / 4 - 0.5) * 0.22,
      })),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current || !playing) return;
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      // Stream from Capture (0.04) through Prioritise (0.30)
      const u = 0.04 + (((t * s.speed + s.offset) % 1) * 0.28);
      const pt = curve.getPointAt(u);
      dummy.position.set(pt.x + s.latX, pt.y + 0.35 + s.latY, pt.z + s.latX * 0.5);
      const fade = u > 0.26 ? 1 - (u - 0.26) / 0.06 : 1;
      dummy.scale.setScalar(Math.max(0.02, 0.065 * fade));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.7} />
    </instancedMesh>
  );
}

function Scene({
  isMobile,
  playing,
  onGateChange,
}: {
  isMobile: boolean;
  playing: boolean;
  onGateChange: (idx: number) => void;
}) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-11, 0, 1.2),
        new THREE.Vector3(-5.5, 0, -1.2),
        new THREE.Vector3(0, 0, 1.2),
        new THREE.Vector3(5.5, 0, -1.2),
        new THREE.Vector3(11, 0, 0.6),
      ]),
    []
  );

  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 80, 0.05, 8, false), [curve]);

  const bounds = useMemo(
    () => new THREE.Box3(new THREE.Vector3(-13, -0.5, -3.5), new THREE.Vector3(15.5, 3.8, 3.5)),
    []
  );

  useFitCamera(bounds);

  useFrame((state) => {
    if (!playing) return;
    const t = (state.clock.getElapsedTime() * 0.12) % 1;
    const idx = Math.min(4, Math.floor(t * 5));
    onGateChange(idx);
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 6, 4]} intensity={2.0} color="#1FD18B" />
      <gridHelper args={[32, 32, '#26262A', '#141416']} position={[1, -0.2, 0]} />

      {/* S-curve track */}
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.75} />
      </mesh>

      {/* 5 Upright Arch Gates oriented along track tangent */}
      {GATE_CAPTIONS.map((g, i) => {
        const u = 0.08 + i * 0.21;
        const pos = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          tangent
        );
        return (
          <group key={g.name} position={[pos.x, pos.y + 0.75, pos.z]} quaternion={quat}>
            <mesh>
              <torusGeometry args={[0.9, 0.03, 10, 32, Math.PI]} />
              <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.7} />
            </mesh>
            <Html position={[0, 1.35, 0]} center distanceFactor={14}>
              <div className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1FD18B]/50 bg-[#0B0B0C]/90 px-2.5 py-0.5 font-mono text-[13px] text-[#F4F4F2]">
                <span className="text-[#1FD18B]">{g.num}</span>
                <span>{g.name}</span>
              </div>
            </Html>
          </group>
        );
      })}

      {/* 4 Request Slabs offset to the side of the track */}
      {SLABS.map((s) => {
        const pos = curve.getPointAt(s.t);
        return (
          <group key={s.label} position={[pos.x, 0.45, pos.z + s.side]}>
            <mesh>
              <boxGeometry args={[1.6, 0.75, 0.08]} />
              <meshStandardMaterial color="#141416" metalness={0.5} roughness={0.3} />
            </mesh>
            <Html position={[0, 0, 0.08]} center distanceFactor={14}>
              <div className="pointer-events-none whitespace-nowrap rounded-md border border-[#26262A] bg-[#141416]/95 px-2 py-0.5 font-mono text-[12px] text-[#1FD18B]">
                {s.label}
              </div>
            </Html>
          </group>
        );
      })}

      {/* Skyline in its own lane beyond Release */}
      {SKYLINE_DATA.map((bar, idx) => {
        const h = (Math.sqrt(bar.downloadsM) / MAX_SQRT) * 3.0;
        const x = 11.8 + idx * 0.72;
        return (
          <group key={bar.label} position={[x, h / 2 - 0.2, -1.8]}>
            <mesh>
              <boxGeometry args={[0.42, h, 0.42]} />
              <meshStandardMaterial color="#141416" emissive="#1FD18B" emissiveIntensity={0.3} />
            </mesh>
            <Html position={[0, -h / 2 - 0.35, 0]} center distanceFactor={15}>
              <div className="pointer-events-none whitespace-nowrap font-mono text-[11px] text-[#9A9AA0]">
                {bar.label}
              </div>
            </Html>
          </group>
        );
      })}

      <StreamingParticles curve={curve} count={isMobile ? 80 : 200} playing={playing} />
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
  const [playing, setPlaying] = useState(true);
  const [activeGate, setActiveGate] = useState(0);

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

  const current = GATE_CAPTIONS[activeGate] || GATE_CAPTIONS[0];

  return (
    <section aria-label="The Release Line" className="mt-16">
      <div
        ref={containerRef}
        aria-hidden="true"
        className="h-[60svh] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] md:h-[min(70svh,640px)]"
      >
        {canRender3D ? (
          <Suspense fallback={<StaticPoster />}>
            <Canvas
              dpr={isMobile ? [1, 1.25] : [1, 1.5]}
              gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
              camera={{ fov: 38, near: 0.1, far: 100 }}
              frameloop={isVisible && playing ? 'always' : 'demand'}
            >
              <Scene isMobile={isMobile} playing={playing} onGateChange={setActiveGate} />
            </Canvas>
          </Suspense>
        ) : (
          <StaticPoster />
        )}
      </div>

      {/* Plain HTML caption, progress bar & accessible controls */}
      <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs text-[var(--accent)]">
            {current.num} · {current.name}
          </p>
          <p className="mt-1 text-sm text-[var(--text)]">{current.caption}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause 3D release line' : 'Play 3D release line'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)]"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveGate(0);
              setPlaying(true);
            }}
            aria-label="Replay 3D release line"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Gate progress bar */}
      <div className="mt-2 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {GATE_CAPTIONS.map((g, i) => (
          <div
            key={g.name}
            className={`h-1 rounded-full transition-colors ${
              i <= activeGate ? 'bg-[var(--accent)]' : 'bg-[var(--line)]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
