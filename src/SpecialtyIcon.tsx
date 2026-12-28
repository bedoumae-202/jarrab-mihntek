import React from 'react';

type Props = {
  id: string;
  color?: string;
  size?: number;
  className?: string;
  variant?: 'hero' | 'compact';
};

/**
 * Custom editorial vector emblems inspired by Jarrab Mihntek's connected-node
 * logo DNA. Designed exclusively for the nine official specialties.
 */
export function SpecialtyIcon({ id, color = '#6b47b8', size = 112, className = '', variant = 'hero' }: Props) {
  const uid = `jm-${id}-${variant}-${size}`;
  const isCompact = variant === 'compact';

  const renderGlyph = () => {
    switch (id) {
      case 'paramedical':
        return (
          <g>
            {/* Layered soft pulse halo */}
            <circle cx="60" cy="60" r="41" fill={`url(#${uid}-soft)`} opacity="0.95" />
            <circle cx="60" cy="60" r="41" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="1.6" strokeDasharray="5 5" opacity="0.5" />
            {/* Modern rounded medical cross */}
            <rect x="49" y="25" width="22" height="70" rx="11" fill={`url(#${uid}-main)`} />
            <rect x="25" y="49" width="70" height="22" rx="11" fill={`url(#${uid}-main)`} />
            {/* Heartbeat ECG ribbon crossing the center */}
            <path
              d="M19 60 H41 L48 45 L56 75 L64 52 L70 60 H101"
              fill="none"
              stroke="#fff"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Signature logo-inspired node dots */}
            <circle cx="60" cy="33" r="3.6" fill="#fff" opacity="0.92" />
            <circle cx="88" cy="32" r="5" fill="#fff" stroke={`url(#${uid}-main)`} strokeWidth="2.5" />
            <circle cx="31" cy="87" r="3.5" fill={color} opacity="0.7" />
          </g>
        );

      case 'audiovisual':
        return (
          <g>
            <circle cx="60" cy="60" r="41" fill={`url(#${uid}-bg)`} />
            {/* Cinema body */}
            <rect x="22" y="39" width="54" height="42" rx="12" fill={`url(#${uid}-main)`} />
            {/* Camera lens cone */}
            <path d="M74 51 L97 38 C100 36 103 38 103 42 V78 C103 82 100 84 97 82 L74 69 Z" fill="#180842" />
            {/* Aperture lens ring */}
            <circle cx="49" cy="60" r="14.5" fill="#fff" opacity="0.95" />
            <path d="M45 52.5 L58 60 L45 67.5 Z" fill={`url(#${uid}-main)`} />
            {/* Film reel top */}
            <circle cx="34" cy="32" r="9.5" fill="#fff" stroke={`url(#${uid}-main)`} strokeWidth="3.5" />
            <circle cx="34" cy="32" r="2.8" fill="#180842" />
            {/* Live REC dot & sound bars */}
            <circle cx="66" cy="48" r="3.2" fill="#ff7354" />
            <path d="M27 89 H41 M47 89 H55 M61 89 H74" stroke={`url(#${uid}-main)`} strokeWidth="3.4" strokeLinecap="round" opacity="0.75" />
          </g>
        );

      case 'management':
        return (
          <g>
            <rect x="18" y="18" width="84" height="84" rx="26" fill={`url(#${uid}-bg)`} />
            {/* Ascending pillars */}
            <rect x="28" y="64" width="15" height="28" rx="6" fill="#2d1766" opacity="0.88" />
            <rect x="52" y="50" width="15" height="42" rx="6" fill={`url(#${uid}-main)`} />
            <rect x="76" y="34" width="15" height="58" rx="6" fill="#ff7252" />
            {/* Connected strategic node curve */}
            <path
              d="M35.5 52 L59.5 39 L83.5 23"
              fill="none"
              stroke="#180842"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M74 23 H84 V33" fill="none" stroke="#180842" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Node dots */}
            <circle cx="35.5" cy="52" r="5" fill="#fff" stroke="#2d1766" strokeWidth="3" />
            <circle cx="59.5" cy="39" r="5" fill="#fff" stroke={color} strokeWidth="3" />
            <circle cx="83.5" cy="23" r="4.5" fill="#ff7252" stroke="#fff" strokeWidth="2" />
          </g>
        );

      case 'accounting':
        return (
          <g>
            <circle cx="60" cy="60" r="42" fill={`url(#${uid}-bg)`} />
            {/* Clean rounded ledger card */}
            <rect x="28" y="21" width="64" height="78" rx="14" fill="#fff" stroke={`url(#${uid}-main)`} strokeWidth="3.5" />
            {/* Display bar */}
            <rect x="38" y="31" width="44" height="15" rx="6" fill="#180842" />
            <circle cx="46" cy="38.5" r="2.6" fill="#ff7354" />
            <rect x="53" y="36.5" width="21" height="4" rx="2" fill="#fff" opacity="0.88" />
            {/* Keypad dots */}
            <rect x="38" y="54" width="12" height="10" rx="3.5" fill={`url(#${uid}-bg)`} stroke={color} strokeWidth="1.5" />
            <rect x="54" y="54" width="12" height="10" rx="3.5" fill={`url(#${uid}-bg)`} stroke={color} strokeWidth="1.5" />
            <rect x="70" y="54" width="12" height="25" rx="4" fill={`url(#${uid}-main)`} />
            <rect x="38" y="69" width="12" height="10" rx="3.5" fill={`url(#${uid}-bg)`} stroke={color} strokeWidth="1.5" />
            <rect x="54" y="69" width="12" height="10" rx="3.5" fill={`url(#${uid}-bg)`} stroke={color} strokeWidth="1.5" />
            {/* Precision badge dot */}
            <circle cx="88" cy="26" r="9.5" fill="#ff7252" stroke="#fff" strokeWidth="3" />
            <path d="M84.5 26 H91.5 M88 22.5 V29.5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
            {/* Bottom balance underline */}
            <rect x="38" y="85" width="44" height="4" rx="2" fill={color} opacity="0.35" />
          </g>
        );

      case 'architecture':
        return (
          <g>
            <circle cx="60" cy="60" r="42" fill={`url(#${uid}-bg)`} />
            {/* Golden-ratio drafting arc */}
            <path d="M22 86 A44 44 0 0 1 92 34" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="2" strokeDasharray="4 4" opacity="0.65" />
            {/* Isometric architectural towers */}
            <path d="M31 86 V47 L56 32 L81 47 V86 Z" fill="#fff" stroke="#180842" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M56 32 L81 47 V86 H56 Z" fill={`url(#${uid}-main)`} opacity="0.9" />
            {/* Secondary modern wing */}
            <path d="M21 86 V63 L38 54 V86 Z" fill="#ff7354" opacity="0.9" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            {/* Windows / grid lines */}
            <rect x="40" y="53" width="9" height="10" rx="2" fill="#180842" opacity="0.18" />
            <rect x="40" y="68" width="9" height="10" rx="2" fill="#180842" opacity="0.18" />
            <rect x="64" y="54" width="9" height="8" rx="2" fill="#fff" opacity="0.82" />
            <rect x="64" y="67" width="9" height="8" rx="2" fill="#fff" opacity="0.82" />
            {/* Base ground line */}
            <path d="M16 88 H104" stroke="#180842" strokeWidth="4" strokeLinecap="round" />
            {/* Drafting compass node */}
            <circle cx="56" cy="24" r="5" fill="#ff7354" stroke="#fff" strokeWidth="2.5" />
          </g>
        );

      case 'webdev':
        return (
          <g>
            <rect x="16" y="22" width="88" height="76" rx="18" fill={`url(#${uid}-bg)`} />
            {/* Sleek browser frame */}
            <rect x="22" y="28" width="76" height="60" rx="12" fill="#180842" />
            {/* Top window dots */}
            <circle cx="34" cy="39" r="3.2" fill="#ff7354" />
            <circle cx="44" cy="39" r="3.2" fill="#ffb86c" />
            <circle cx="54" cy="39" r="3.2" fill="#7be0c3" />
            <rect x="64" y="36" width="24" height="6" rx="3" fill="#fff" opacity="0.18" />
            <line x1="22" y1="49" x2="98" y2="49" stroke="#fff" strokeOpacity="0.14" strokeWidth="1.8" />
            {/* Code brackets with coral-purple gradient */}
            <path d="M47 61 L36 69.5 L47 78" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M73 61 L84 69.5 L73 78" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M64 58 L56 81" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
            {/* Floating node accent */}
            <circle cx="94" cy="90" r="9" fill="#ff7354" stroke="#fff" strokeWidth="3" />
            <circle cx="94" cy="90" r="2.8" fill="#fff" />
          </g>
        );

      case 'graphic':
        return (
          <g>
            <circle cx="60" cy="60" r="42" fill={`url(#${uid}-bg)`} />
            {/* Fanned color swatch cards */}
            <rect x="27" y="38" width="28" height="46" rx="9" fill="#180842" transform="rotate(-24 41 61)" />
            <rect x="65" y="38" width="28" height="46" rx="9" fill="#ff7354" transform="rotate(24 79 61)" opacity="0.92" />
            {/* Center vector pen nib card */}
            <path
              d="M60 22 L83 62 L71 89 H49 L37 62 Z"
              fill="#fff"
              stroke={`url(#${uid}-main)`}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <line x1="60" y1="24" x2="60" y2="57" stroke="#180842" strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="60" cy="60" r="6.5" fill={`url(#${uid}-main)`} />
            <rect x="46" y="88" width="28" height="9" rx="4.5" fill="#180842" />
            {/* Bezier anchor nodes */}
            <circle cx="28" cy="30" r="4.5" fill="#fff" stroke="#c64e78" strokeWidth="3" />
            <circle cx="92" cy="30" r="4.5" fill="#fff" stroke="#ff7354" strokeWidth="3" />
          </g>
        );

      case 'marketing':
        return (
          <g>
            <circle cx="60" cy="60" r="42" fill={`url(#${uid}-bg)`} />
            {/* Target rings */}
            <circle cx="80" cy="40" r="19" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="2.5" opacity="0.35" />
            <circle cx="80" cy="40" r="11" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="2.5" opacity="0.6" />
            {/* Megaphone body */}
            <path
              d="M27 56 L66 36 C70 34 74 37 74 41 V76 C74 80 70 83 66 81 L27 64 C22 62 22 58 27 56 Z"
              fill={`url(#${uid}-main)`}
            />
            {/* Handle */}
            <path d="M35 67 L39 87 C40 91 44 92 48 90 C50 88 51 85 50 82 L46 69" fill="#180842" />
            {/* Broadcast waves */}
            <path d="M84 48 C90 52 90 64 84 68" fill="none" stroke="#ff7354" strokeWidth="4.4" strokeLinecap="round" />
            <path d="M92 41 C102 49 102 67 92 75" fill="none" stroke="#180842" strokeWidth="4" strokeLinecap="round" opacity="0.82" />
            {/* Growth spark dot */}
            <circle cx="80" cy="40" r="4.6" fill="#ff7354" />
          </g>
        );

      case 'journalism':
        return (
          <g>
            <rect x="18" y="18" width="84" height="84" rx="26" fill={`url(#${uid}-bg)`} />
            {/* Broadcast signal waves */}
            <path d="M29 36 C21 44 21 58 29 66" fill="none" stroke="#ff7354" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M91 36 C99 44 99 58 91 66" fill="none" stroke="#ff7354" strokeWidth="3.6" strokeLinecap="round" />
            {/* Editorial press card */}
            <rect x="42" y="25" width="44" height="58" rx="10" fill="#fff" stroke="#180842" strokeWidth="2.8" opacity="0.92" />
            <rect x="49" y="34" width="30" height="6" rx="3" fill={`url(#${uid}-main)`} />
            <rect x="49" y="45" width="22" height="4" rx="2" fill="#180842" opacity="0.22" />
            <rect x="49" y="53" width="29" height="4" rx="2" fill="#180842" opacity="0.22" />
            <rect x="49" y="61" width="18" height="4" rx="2" fill="#180842" opacity="0.22" />
            {/* Studio microphone overlapping front */}
            <rect x="33" y="31" width="22" height="36" rx="11" fill="#180842" stroke="#fff" strokeWidth="3" />
            <path d="M38 42 H50 M38 49 H50" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <path d="M27 54 C27 65 34 73 44 73 C54 73 61 65 61 54" fill="none" stroke={`url(#${uid}-main)`} strokeWidth="4.2" strokeLinecap="round" />
            <line x1="44" y1="73" x2="44" y2="90" stroke="#180842" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="33" y1="90" x2="55" y2="90" stroke="#180842" strokeWidth="4.2" strokeLinecap="round" />
            {/* Live dot */}
            <circle cx="80" cy="72" r="5" fill="#ff7354" />
          </g>
        );

      default:
        return (
          <g>
            <circle cx="60" cy="60" r="38" fill={`url(#${uid}-main)`} />
            <circle cx="60" cy="60" r="14" fill="#fff" />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`jm-spec-icon ${isCompact ? 'jm-spec-compact' : 'jm-spec-hero'} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-main`} x1="18" y1="18" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#1e0f4c" />
        </linearGradient>
        <linearGradient id={`${uid}-bg`} x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ff7354" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id={`${uid}-soft`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.18" />
        </radialGradient>
      </defs>
      {renderGlyph()}
    </svg>
  );
}
