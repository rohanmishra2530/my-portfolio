'use client';

import { useEffect, useState } from 'react';
import { jokes } from '@/data/jokes';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

interface Ticket {
  id: number;
  left: number;
  delay: number;
  duration: number;
}

export function KonamiEasterEgg() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    let index = 0;

    function onKeyDown(e: KeyboardEvent) {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[index]) {
        index++;
        if (index === KONAMI.length) {
          index = 0;
          const batch = Array.from({ length: 18 }, (_, i) => ({
            id: Date.now() + i,
            left: Math.random() * 90 + 5,
            delay: Math.random() * 0.6,
            duration: 2.2 + Math.random() * 1.4,
          }));
          setTickets(batch);
          setTimeout(() => setTickets([]), 4200);
        }
      } else {
        index = 0;
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (tickets.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {tickets.map((t) => (
        <div
          key={t.id}
          style={{
            left: `${t.left}%`,
            animation: `fall ${t.duration}s linear ${t.delay}s forwards`,
          }}
          className="absolute -top-12 rounded-md border border-[var(--accent)]/60 bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text)] shadow-lg"
        >
          {jokes.konamiLabel}
        </div>
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(18deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
