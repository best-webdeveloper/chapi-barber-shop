'use client'

// Highly-detailed 3D-style SVG barber tools with metallic gradients.
// Each tool is a self-contained SVG with layered gradients for a premium,
// dimensional look. Colors are tuned to read against a dark hero background.

interface ToolProps {
  size?: number
}

/* ---------- Silver + blue chrome Scissors ---------- */
export function ScissorsTool({ size = 120 }: ToolProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sc-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5f7fa" />
          <stop offset="40%" stopColor="#c3cad6" />
          <stop offset="70%" stopColor="#8a93a3" />
          <stop offset="100%" stopColor="#5c6573" />
        </linearGradient>
        <linearGradient id="sc-handle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8ecf2" />
          <stop offset="50%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#4a5260" />
        </linearGradient>
        <radialGradient id="sc-screw" cx="0.35" cy="0.35">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#b8c0cc" />
          <stop offset="100%" stopColor="#3a4150" />
        </radialGradient>
      </defs>
      {/* Blade 1 (upper) */}
      <path d="M60 60 L18 28 Q14 25 16 31 L20 42 Q22 46 28 46 L52 56 Z" fill="url(#sc-blade)" stroke="#3a4150" strokeWidth="0.6" />
      {/* Blade edge highlight */}
      <path d="M60 60 L18 28" stroke="#ffffff" strokeWidth="0.8" opacity="0.6" />
      {/* Blade 2 (lower) */}
      <path d="M60 60 L18 92 Q14 95 16 89 L20 78 Q22 74 28 74 L52 64 Z" fill="url(#sc-blade)" stroke="#3a4150" strokeWidth="0.6" />
      <path d="M60 60 L18 92" stroke="#ffffff" strokeWidth="0.8" opacity="0.5" />
      {/* Upper handle ring */}
      <ellipse cx="78" cy="40" rx="16" ry="14" fill="none" stroke="url(#sc-handle)" strokeWidth="7" />
      {/* Lower handle ring */}
      <ellipse cx="78" cy="80" rx="16" ry="14" fill="none" stroke="url(#sc-handle)" strokeWidth="7" />
      {/* Pivot screw */}
      <circle cx="60" cy="60" r="6.5" fill="url(#sc-screw)" stroke="#2a303c" strokeWidth="0.8" />
      <circle cx="58" cy="58" r="1.8" fill="#ffffff" opacity="0.7" />
    </svg>
  )
}

/* ---------- Silver straight Razor (red glow) ---------- */
export function RazorTool({ size = 120 }: ToolProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rz-blade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#d8dde5" />
          <stop offset="65%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#5c6573" />
        </linearGradient>
        <linearGradient id="rz-handle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a2418" />
          <stop offset="50%" stopColor="#1a1208" />
          <stop offset="100%" stopColor="#0a0604" />
        </linearGradient>
        <linearGradient id="rz-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde8b8" />
          <stop offset="50%" stopColor="#d4a056" />
          <stop offset="100%" stopColor="#b8843a" />
        </linearGradient>
      </defs>
      {/* Handle (lower, dark wood + gold pins) */}
      <path d="M62 70 L108 82 Q112 83 110 87 L104 92 Q100 94 96 92 L56 78 Z" fill="url(#rz-handle)" stroke="#d4a056" strokeWidth="0.6" />
      <circle cx="74" cy="78" r="1.6" fill="url(#rz-gold)" />
      <circle cx="88" cy="82" r="1.6" fill="url(#rz-gold)" />
      {/* Pivot */}
      <circle cx="60" cy="68" r="3.5" fill="url(#rz-gold)" stroke="#5c6573" strokeWidth="0.5" />
      {/* Blade (upper, chrome, angled open) */}
      <path d="M60 68 L16 18 Q12 14 16 16 L58 56 Q62 60 60 64 Z" fill="url(#rz-blade)" stroke="#3a4150" strokeWidth="0.6" />
      {/* Blade edge */}
      <path d="M60 68 L16 18" stroke="#ffffff" strokeWidth="1" opacity="0.85" />
      {/* Blade spine */}
      <path d="M58 56 L18 18" stroke="#5c6573" strokeWidth="1.2" opacity="0.5" />
      {/* Shine streak on blade */}
      <path d="M50 50 L24 24" stroke="#ffffff" strokeWidth="1.4" opacity="0.4" />
    </svg>
  )
}

/* ---------- Green Comb ---------- */
export function CombTool({ size = 120 }: ToolProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cb-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7df0a8" />
          <stop offset="45%" stopColor="#2ec963" />
          <stop offset="100%" stopColor="#0f7a35" />
        </linearGradient>
        <linearGradient id="cb-teeth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fe09a" />
          <stop offset="100%" stopColor="#1a9e48" />
        </linearGradient>
      </defs>
      {/* Spine (top rounded bar) */}
      <rect x="10" y="28" width="100" height="22" rx="8" fill="url(#cb-body)" stroke="#0a5a22" strokeWidth="0.6" />
      {/* Spine highlight */}
      <rect x="14" y="31" width="92" height="5" rx="2.5" fill="#ffffff" opacity="0.3" />
      {/* Teeth */}
      {Array.from({ length: 14 }).map((_, i) => (
        <rect
          key={i}
          x={16 + i * 6.4}
          y={50}
          width={3.6}
          height={36 - (i % 3) * 4}
          rx={1.4}
          fill="url(#cb-teeth)"
          stroke="#0a5a22"
          strokeWidth="0.35"
        />
      ))}
      {/* Brand emboss */}
      <rect x="18" y="34" width="26" height="3" rx="1.5" fill="#0a5a22" opacity="0.35" />
    </svg>
  )
}

/* ---------- Purple Hair Clippers ---------- */
export function ClippersTool({ size = 120 }: ToolProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cl-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3550" />
          <stop offset="40%" stopColor="#1f1b30" />
          <stop offset="100%" stopColor="#0e0a1a" />
        </linearGradient>
        <linearGradient id="cl-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8ecf2" />
          <stop offset="50%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#4a5260" />
        </linearGradient>
        <linearGradient id="cl-purple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4a8ff" />
          <stop offset="50%" stopColor="#9d7bff" />
          <stop offset="100%" stopColor="#6b4dd9" />
        </linearGradient>
      </defs>
      {/* Body */}
      <rect x="34" y="30" width="52" height="70" rx="12" fill="url(#cl-body)" stroke="#9d7bff" strokeWidth="0.8" />
      {/* Body highlight */}
      <rect x="38" y="34" width="6" height="60" rx="3" fill="#ffffff" opacity="0.12" />
      {/* Blade head (top, chrome with teeth) */}
      <rect x="36" y="20" width="48" height="14" rx="3" fill="url(#cl-chrome)" stroke="#3a4150" strokeWidth="0.5" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={38 + i * 5} y={28} width={2.4} height={7} fill="#3a4150" opacity="0.5" />
      ))}
      {/* Purple accent strip */}
      <rect x="40" y="48" width="40" height="6" rx="3" fill="url(#cl-purple)" />
      {/* Power button (purple glow circle) */}
      <circle cx="60" cy="72" r="8" fill="url(#cl-purple)" opacity="0.85" />
      <circle cx="60" cy="72" r="8" fill="none" stroke="#c4a8ff" strokeWidth="1" opacity="0.6" />
      <circle cx="58" cy="70" r="2" fill="#ffffff" opacity="0.5" />
      {/* Bottom brand line */}
      <rect x="48" y="88" width="24" height="2.5" rx="1.25" fill="#9d7bff" opacity="0.4" />
    </svg>
  )
}

/* ---------- Classic Barber Pole (red / white / blue) ---------- */
export function BarberPoleTool({ size = 120 }: ToolProps) {
  return (
    <svg width={size * 0.7} height={size} viewBox="0 0 84 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bp-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a1a22" />
          <stop offset="35%" stopColor="#2a2a35" />
          <stop offset="65%" stopColor="#2a2a35" />
          <stop offset="100%" stopColor="#0a0a12" />
        </linearGradient>
        <linearGradient id="bp-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde8b8" />
          <stop offset="50%" stopColor="#d4a056" />
          <stop offset="100%" stopColor="#8a6428" />
        </linearGradient>
        <pattern id="bp-stripes" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="14" height="14" fill="#ffffff" />
          <rect width="4.6" height="14" fill="#e63946" />
          <rect x="9.2" width="4.6" height="14" fill="#3a86ff" />
        </pattern>
        <linearGradient id="bp-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Top cap */}
      <rect x="20" y="8" width="44" height="10" rx="3" fill="url(#bp-cap)" stroke="#5c4218" strokeWidth="0.5" />
      <rect x="26" y="4" width="32" height="6" rx="2" fill="url(#bp-cap)" />
      {/* Glass cylinder with stripes */}
      <rect x="24" y="18" width="36" height="84" rx="6" fill="url(#bp-glass)" />
      <rect x="26" y="20" width="32" height="80" rx="4" fill="url(#bp-stripes)" opacity="0.92" />
      {/* Glass shine overlay */}
      <rect x="24" y="18" width="36" height="84" rx="6" fill="url(#bp-shine)" />
      {/* Glass border */}
      <rect x="24" y="18" width="36" height="84" rx="6" fill="none" stroke="#d4a056" strokeWidth="0.6" opacity="0.5" />
      {/* Bottom cap */}
      <rect x="20" y="102" width="44" height="10" rx="3" fill="url(#bp-cap)" stroke="#5c4218" strokeWidth="0.5" />
      <rect x="26" y="112" width="32" height="6" rx="2" fill="url(#bp-cap)" />
    </svg>
  )
}

/* ---------- Blue Spray Bottle ---------- */
export function SprayBottleTool({ size = 120 }: ToolProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sb-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7fd4ff" />
          <stop offset="45%" stopColor="#2a9fe0" />
          <stop offset="100%" stopColor="#0d4a78" />
        </linearGradient>
        <linearGradient id="sb-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8ecf2" />
          <stop offset="50%" stopColor="#9aa3b2" />
          <stop offset="100%" stopColor="#4a5260" />
        </linearGradient>
        <linearGradient id="sb-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fd4ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#1a7fc4" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {/* Nozzle neck */}
      <rect x="48" y="18" width="20" height="10" rx="2" fill="url(#sb-cap)" stroke="#3a4150" strokeWidth="0.5" />
      {/* Spray nozzle (left) */}
      <path d="M48 22 L26 20 Q22 20 22 24 L22 28 Q22 30 26 30 L48 28 Z" fill="url(#sb-cap)" stroke="#3a4150" strokeWidth="0.5" />
      <circle cx="24" cy="25" r="1.5" fill="#3a4150" />
      {/* Trigger */}
      <path d="M62 30 Q74 32 72 44 L66 44 Q64 36 60 36 Z" fill="url(#sb-cap)" stroke="#3a4150" strokeWidth="0.5" />
      {/* Bottle body */}
      <path d="M42 32 L72 32 Q76 32 76 36 L76 104 Q76 110 70 110 L44 110 Q38 110 38 104 L38 36 Q38 32 42 32 Z" fill="url(#sb-body)" stroke="#0d4a78" strokeWidth="0.7" />
      {/* Liquid level */}
      <path d="M40 60 L74 60 L74 104 Q74 108 70 108 L44 108 Q40 108 40 104 Z" fill="url(#sb-liquid)" />
      {/* Body shine */}
      <rect x="44" y="38" width="5" height="64" rx="2.5" fill="#ffffff" opacity="0.25" />
      {/* Label */}
      <rect x="48" y="68" width="20" height="18" rx="2" fill="#ffffff" fillOpacity="0.15" stroke="#ffffff" strokeWidth="0.4" opacity="0.3" />
      <rect x="52" y="74" width="12" height="2" rx="1" fill="#ffffff" opacity="0.5" />
      <rect x="52" y="79" width="8" height="1.6" rx="0.8" fill="#ffffff" opacity="0.4" />
    </svg>
  )
}
