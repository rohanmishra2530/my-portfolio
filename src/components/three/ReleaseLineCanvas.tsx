'use client';

import { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { Play, Pause, RotateCcw } from 'lucide-react';

const GATES = [
  {
    num: '01',
    name: 'Capture',
    x: -8.8,
    caption: 'A request comes in and I find the real problem.',
  },
  {
    num: '02',
    name: 'Prioritise',
    x: -4.4,
    caption: 'Now, Next, Later, decided with Product and Engineering.',
  },
  {
    num: '03',
    name: 'Build',
    x: 0,
    caption: 'Developers build, I keep dependencies visible.',
  },
  {
    num: '04',
    name: 'Test',
    x: 4.4,
    caption: 'UAT on web and Android, bugs tracked to sign-off.',
  },
  {
    num: '05',
    name: 'Release',
    x: 8.8,
    caption: 'Ship, then measure adoption and CSAT.',
  },
];

const REACH_APPS = [
  { name: 'Career Will', label: '10M+', value: 10 },
  { name: 'Rojgar with Ankit', label: '10M+', value: 10 },
  { name: 'Bada Business Community', label: '5M+', value: 5 },
  { name: 'Vidyagram', label: '5M+', value: 5 },
  { name: 'Sourav Joshi Vlogs', label: '1M+', value: 1 },
  { name: "India's Got Latent", label: '1M+', value: 1 },
];

const CARD_SETS = [
  ['Feature request', 'Custom client ask', 'Bug report'],
  ['Integration ask', 'Feature request', 'Custom client ask'],
];

function OrthoRig({ stageWidth }: { stageWidth: number }) {
  const { camera } = useThree();
  const basePos = useMemo(() => new THREE.Vector3(4.2, 5.2, 14), []);

  useEffect(() => {
    const ortho = camera as THREE.OrthographicCamera;
    ortho.zoom = Math.max(14, stageWidth / 24);
    ortho.updateProjectionMatrix();
  }, [camera, stageWidth]);

  useFrame((state) => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      basePos.x + state.pointer.x * 0.4,
      0.06
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      basePos.y + state.pointer.y * 0.25,
      0.06
    );
    camera.lookAt(0, 0.3, 0);
  });

  return null;
}

function StreamParticles({ count, playing }: { count: number; playing: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        offset: i / count,
        speed: 0.22 + (i % 6) * 0.03,
        latY: ((i % 7) / 6 - 0.5) * 0.22,
        latZ: ((i % 5) / 4 - 0.5) * 0.22,
      })),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current || !playing) return;
    const t = state.clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const u = (t * s.speed + s.offset) % 1;
      const x = -11 + u * 6.6; // x = -11 to gate 2 (x = -4.4)
      const fade = u > 0.8 ? (1 - u) / 0.2 : 1;
      dummy.position.set(x, 0.05 + s.latY, s.latZ);
      dummy.scale.setScalar(Math.max(0.01, 0.05 * fade));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.8} />
    </instancedMesh>
  );
}

function Scene({
  stageWidth,
  isMobile,
  playing,
  activeGate,
  cardLabels,
  progressRef,
  onJumpGate,
}: {
  stageWidth: number;
  isMobile: boolean;
  playing: boolean;
  activeGate: number;
  cardLabels: string[];
  progressRef: React.MutableRefObject<number>;
  onJumpGate: (idx: number) => void;
}) {
  const cardRefs = useRef<(THREE.Group | null)[]>([]);
  const phoneLit = activeGate === 4;

  useFrame(() => {
    const p = progressRef.current; // 0..1 across 12s
    const leadX = -9.5 + p * 18.5;
    cardRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      const x = leadX - idx * 3;
      const clampedX = Math.max(-10.5, Math.min(9.2, x));
      grp.position.x = clampedX;
      grp.visible = clampedX < 9.1;
    });
  });

  return (
    <>
      <OrthographicCamera makeDefault position={[4.2, 5.2, 14]} zoom={Math.max(14, stageWidth / 24)} near={0.1} far={100} />
      <OrthoRig stageWidth={stageWidth} />

      <ambientLight intensity={0.5} />
      <pointLight position={[0, 6, 6]} intensity={2.0} color="#1FD18B" />

      {/* Floor grid at y = -1, 24 x 8 */}
      <gridHelper args={[24, 24, '#1FD18B', '#26262A']} position={[0, -1, 0]} />

      {/* Straight track along X from -11 to 11 */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 22, 12]} />
        <meshStandardMaterial color="#1FD18B" emissive="#1FD18B" emissiveIntensity={0.7} />
      </mesh>

      {/* 5 Upright Gates */}
      {GATES.map((g, idx) => {
        const isActive = idx === activeGate;
        return (
          <group key={g.name} position={[g.x, 0.3, 0]}>
            {/* Left & right pillars + top bar */}
            <mesh position={[0, 0, -1]}>
              <boxGeometry args={[0.12, 2.6, 0.12]} />
              <meshStandardMaterial
                color="#141416"
                emissive="#1FD18B"
                emissiveIntensity={isActive ? 0.9 : 0.25}
              />
            </mesh>
            <mesh position={[0, 0, 1]}>
              <boxGeometry args={[0.12, 2.6, 0.12]} />
              <meshStandardMaterial
                color="#141416"
                emissive="#1FD18B"
                emissiveIntensity={isActive ? 0.9 : 0.25}
              />
            </mesh>
            <mesh position={[0, 1.3, 0]}>
              <boxGeometry args={[0.12, 0.12, 2.12]} />
              <meshStandardMaterial
                color="#141416"
                emissive="#1FD18B"
                emissiveIntensity={isActive ? 0.9 : 0.25}
              />
            </mesh>

            <Html position={[0, 1.9, 0]} center>
              <button
                type="button"
                onClick={() => onJumpGate(idx)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[13px] transition-colors ${
                  isActive
                    ? 'border-[#1FD18B] bg-[#1FD18B] font-semibold text-[#0B0B0C]'
                    : 'border-[#26262A] bg-[#0B0B0C]/90 text-[#F4F4F2] hover:border-[#1FD18B]'
                }`}
              >
                <span>{g.num}</span>
                <span className={isActive ? 'inline' : 'hidden sm:inline'}>{g.name}</span>
              </button>
            </Html>
          </group>
        );
      })}

      {/* 3 Request Cards riding on the track */}
      {cardLabels.map((label, idx) => (
        <group
          key={`${label}-${idx}`}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          position={[-8.8 - idx * 3, 0.5, 0]}
        >
          <mesh>
            <boxGeometry args={[1.5, 0.7, 0.12]} />
            <meshStandardMaterial color="#141416" metalness={0.4} roughness={0.3} />
          </mesh>
          <Html position={[0, 0, 0.1]} center>
            <div className="pointer-events-none whitespace-nowrap rounded border border-[#1FD18B]/50 bg-[#0B0B0C]/95 px-2 py-0.5 font-mono text-[12px] text-[#F4F4F2]">
              {label}
              {activeGate >= 3 && <span className="ml-1.5 text-[#1FD18B]">&#10003;</span>}
            </div>
          </Html>
        </group>
      ))}

      {/* Phone at end of track */}
      <mesh position={[10.3, 0.35, 0]}>
        <boxGeometry args={[0.15, 1.7, 0.9]} />
        <meshStandardMaterial
          color="#141416"
          emissive="#1FD18B"
          emissiveIntensity={phoneLit ? 0.9 : 0.15}
        />
      </mesh>

      <StreamParticles count={isMobile ? 70 : 160} playing={playing} />
    </>
  );
}

function StaticPoster() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
      <svg viewBox="0 0 600 120" fill="none" className="w-full max-w-xl" aria-hidden="true">
        <line x1="30" y1="60" x2="570" y2="60" stroke="#1FD18B" strokeWidth="3" />
        {GATES.map((g, i) => (
          <g key={g.name} transform={`translate(${75 + i * 110}, 60)`}>
            <rect x="-18" y="-26" width="36" height="52" rx="4" fill="#141416" stroke="#1FD18B" strokeWidth="2" />
            <text x="0" y="-36" textAnchor="middle" fill="#F4F4F2" fontSize="11" fontFamily="monospace">
              {g.num} {g.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ReleaseLineCanvas() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const progressRef = useRef(0);

  const [canRender3D, setCanRender3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [stageWidth, setStageWidth] = useState(800);
  const [isVisible, setIsVisible] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [activeGate, setActiveGate] = useState(0);
  const [loopCount, setLoopCount] = useState(0);
  const [barsVisible, setBarsVisible] = useState(false);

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
    if (!stageWrapRef.current) return;
    const updateWidth = () => {
      if (stageWrapRef.current) {
        setStageWidth(stageWrapRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setBarsVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);

    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({
      repeat: -1,
      onRepeat: () => setLoopCount((c) => c + 1),
      onUpdate: () => {
        const p = tl.progress();
        progressRef.current = p;
        setActiveGate(Math.min(4, Math.floor(p * 5)));
      },
    });
    tl.to(progressRef, { current: 1, duration: 12, ease: 'none' });
    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;
    if (isVisible && playing) {
      tlRef.current.play();
    } else {
      tlRef.current.pause();
    }
  }, [isVisible, playing]);

  function jumpToGate(idx: number) {
    if (!tlRef.current) return;
    tlRef.current.progress(idx / 5 + 0.02);
    setActiveGate(idx);
  }

  const current = GATES[activeGate] || GATES[0];
  const cardLabels = CARD_SETS[loopCount % CARD_SETS.length];

  return (
    <section ref={sectionRef} aria-label="The Release Line" className="mt-16">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.42fr] lg:items-start">
        {/* Left: Stage + Caption Panel */}
        <div>
          <div
            ref={stageWrapRef}
            aria-hidden="true"
            className="h-[clamp(360px,52svh,520px)] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]"
          >
            {canRender3D ? (
              <Suspense fallback={<StaticPoster />}>
                <Canvas
                  dpr={isMobile ? [1, 1.25] : [1, 1.5]}
                  gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
                  frameloop={isVisible && playing ? 'always' : 'demand'}
                >
                  <Scene
                    stageWidth={stageWidth}
                    isMobile={isMobile}
                    playing={playing && isVisible}
                    activeGate={activeGate}
                    cardLabels={cardLabels}
                    progressRef={progressRef}
                    onJumpGate={jumpToGate}
                  />
                </Canvas>
              </Suspense>
            ) : (
              <StaticPoster />
            )}
          </div>

          {/* Caption & Controls */}
          <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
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
                  aria-label={playing ? 'Pause release line' : 'Play release line'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)]"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{playing ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    tlRef.current?.restart();
                    setPlaying(true);
                  }}
                  aria-label="Replay release line"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay</span>
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {GATES.map((g, i) => (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => jumpToGate(i)}
                  aria-label={`Jump to ${g.num} ${g.name}`}
                  className={`h-1.5 rounded-full transition-colors ${
                    i <= activeGate ? 'bg-[var(--accent)]' : 'bg-[var(--line)]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Reach Panel (HTML) */}
        <aside className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Downloads across apps I shipped
          </h3>
          <ul className="mt-4 space-y-3.5">
            {REACH_APPS.map((app) => (
              <li key={app.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text)]">{app.name}</span>
                  <span className="font-mono text-[var(--accent)]">{app.label}</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
                    style={{ width: barsVisible ? `${(app.value / 10) * 100}%` : '0%' }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
