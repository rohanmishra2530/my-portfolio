import React from 'react';

export function SpeechBubbleSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 72" fill="none" className={className} aria-hidden="true">
      <g id="speech-bubble">
        <rect x="2" y="2" width="216" height="52" rx="12" fill="#141416" stroke="#1FD18B" strokeWidth="1.5" />
        <path d="M36 54 L26 68 L52 54" fill="#141416" stroke="#1FD18B" strokeWidth="1.5" strokeLinejoin="round" />
        <text x="110" y="33" textAnchor="middle" fill="#F4F4F2" fontSize="13" fontFamily="monospace">
          &ldquo;Can we just add this?&rdquo;
        </text>
      </g>
    </svg>
  );
}

export function RocketSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <g id="rocket">
        <path d="M32 6C42 16 46 28 44 42H20C18 28 22 16 32 6Z" fill="#141416" stroke="#1FD18B" strokeWidth="2" />
        <circle cx="32" cy="24" r="5" fill="#1FD18B" />
        <path d="M20 36L12 46H20V36Z" fill="#1FD18B" opacity="0.7" />
        <path d="M44 36L52 46H44V36Z" fill="#1FD18B" opacity="0.7" />
        <path d="M26 46L32 58L38 46H26Z" fill="#1FD18B" />
      </g>
    </svg>
  );
}

export function PhoneMockupSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 140" fill="none" className={className} aria-hidden="true">
      <g id="phone-mockup">
        <rect x="4" y="4" width="72" height="132" rx="14" fill="#141416" stroke="#1FD18B" strokeWidth="2" />
        <rect x="28" y="10" width="24" height="4" rx="2" fill="#26262A" />
        <rect x="12" y="24" width="56" height="24" rx="6" fill="#1FD18B" fillOpacity="0.18" stroke="#1FD18B" strokeWidth="1" />
        <rect x="12" y="56" width="56" height="14" rx="4" fill="#26262A" />
        <rect x="12" y="76" width="40" height="14" rx="4" fill="#26262A" />
        <rect x="12" y="98" width="56" height="24" rx="6" fill="#1FD18B" fillOpacity="0.3" />
      </g>
    </svg>
  );
}

export function ChecklistSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <g id="checklist">
        <rect x="8" y="8" width="64" height="64" rx="10" fill="#141416" stroke="#26262A" strokeWidth="2" />
        <path d="M22 28L27 33L36 23" stroke="#1FD18B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="42" y1="28" x2="60" y2="28" stroke="#9A9AA0" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 44L27 49L36 39" stroke="#1FD18B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="42" y1="44" x2="60" y2="44" stroke="#9A9AA0" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 60L27 65L36 55" stroke="#1FD18B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="42" y1="60" x2="54" y2="60" stroke="#9A9AA0" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function BarChartSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
      <g id="bar-chart">
        <rect x="8" y="36" width="12" height="22" rx="3" fill="#26262A" />
        <rect x="26" y="24" width="12" height="34" rx="3" fill="#1FD18B" fillOpacity="0.6" />
        <rect x="44" y="14" width="12" height="44" rx="3" fill="#1FD18B" fillOpacity="0.85" />
        <rect x="62" y="6" width="12" height="52" rx="3" fill="#1FD18B" />
      </g>
    </svg>
  );
}

export function LineChartSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
      <g id="line-chart">
        <path d="M8 50 L26 38 L44 42 L60 20 L74 10" stroke="#1FD18B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="38" r="3" fill="#1FD18B" />
        <circle cx="44" cy="42" r="3" fill="#1FD18B" />
        <circle cx="60" cy="20" r="3" fill="#1FD18B" />
        <circle cx="74" cy="10" r="3.5" fill="#F4F4F2" stroke="#1FD18B" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function MagnifierSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g id="magnifier">
        <circle cx="21" cy="21" r="12" stroke="#1FD18B" strokeWidth="2.5" />
        <line x1="30" y1="30" x2="41" y2="41" stroke="#1FD18B" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function GearSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g id="gear">
        <circle cx="24" cy="24" r="8" stroke="#1FD18B" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="15" stroke="#26262A" strokeWidth="4" strokeDasharray="6 6" />
      </g>
    </svg>
  );
}

export function PaperPlaneSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g id="paper-plane">
        <path d="M42 8L6 22L20 28L26 42L42 8Z" stroke="#1FD18B" strokeWidth="2" strokeLinejoin="round" />
        <line x1="20" y1="28" x2="42" y2="8" stroke="#1FD18B" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function LightbulbSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g id="lightbulb">
        <path d="M24 8C17.4 8 12 13.4 12 20C12 24.4 14.4 28.2 18 30.2V34H30V30.2C33.6 28.2 36 24.4 36 20C36 13.4 30.6 8 24 8Z" stroke="#1FD18B" strokeWidth="2" />
        <line x1="19" y1="38" x2="29" y2="38" stroke="#1FD18B" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function UserAvatarSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g id="user-avatar">
        <circle cx="24" cy="17" r="7" stroke="#1FD18B" strokeWidth="2" />
        <path d="M10 40C10 32.8 16.3 28 24 28C31.7 28 38 32.8 38 40" stroke="#1FD18B" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
