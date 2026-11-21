import type { Perfume } from "@/types";
import { meshGradientCss } from "@/lib/meshGradient";

interface Props {
  perfume: Perfume;
  className?: string;
  shape?: "bottle" | "attar";
}

/**
 * Generated SVG visual for each fragrance — always loads, uses the perfume's
 * mood colors. Renders either a classic spray bottle or a small attar roller
 * depending on the product type.
 */
export default function PerfumeBottle({ perfume, className = "", shape = "bottle" }: Props) {
  const [c1, c2, c3] = perfume.colors;

  if (shape === "attar") {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ background: meshGradientCss(perfume.colors) }}
        aria-hidden
      >
        <div className="mesh-anim absolute inset-0" style={{ background: meshGradientCss(perfume.colors), opacity: 0.5 }} />
        <svg viewBox="0 0 200 200" className="absolute inset-0 m-auto h-[85%] w-[85%]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`liq-${perfume.id}`} x1="50" y1="60" x2="150" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor={c2} stopOpacity="0.9" />
              <stop offset="1" stopColor={c1} stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id={`glass-${perfume.id}`} x1="60" y1="50" x2="140" y2="185" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" stopOpacity="0.3" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          {/* cap */}
          <rect x="88" y="10" width="24" height="20" rx="3" fill={c3} />
          <rect x="90" y="8" width="20" height="6" rx="2" fill={c1} />
          {/* neck */}
          <rect x="92" y="30" width="16" height="12" fill={c3} opacity="0.7" />
          {/* roller ball */}
          <circle cx="100" cy="38" r="6" fill={`url(#glass-${perfume.id})`} stroke={c2} strokeWidth="0.5" />
          {/* body */}
          <path d="M70 50 Q70 45 75 45 H125 Q130 45 130 50 V175 Q130 185 120 185 H80 Q70 185 70 175 Z" fill={`url(#liq-${perfume.id})`} />
          <path d="M70 50 Q70 45 75 45 H125 Q130 45 130 50 V175 Q130 185 120 185 H80 Q70 185 70 175 Z" fill={`url(#glass-${perfume.id})`} />
          {/* highlight */}
          <path d="M80 55 Q78 55 78 58 V170" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
          {/* label */}
          <rect x="82" y="100" width="36" height="40" rx="2" fill="#ffffff" fillOpacity="0.12" />
          <text x="100" y="115" textAnchor="middle" fontSize="6" fill="#ffffff" fillOpacity="0.7" fontFamily="serif">{perfume.brand.slice(0, 12)}</text>
          <line x1="88" y1="120" x2="112" y2="120" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="0.5" />
          <text x="100" y="132" textAnchor="middle" fontSize="5" fill="#ffffff" fillOpacity="0.5" fontFamily="sans-serif">ATTAR</text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: meshGradientCss(perfume.colors) }}
      aria-hidden
    >
      <div className="mesh-anim absolute inset-0" style={{ background: meshGradientCss(perfume.colors), opacity: 0.5 }} />
      <svg viewBox="0 0 200 200" className="absolute inset-0 m-auto h-[88%] w-[88%]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`liq-b-${perfume.id}`} x1="50" y1="55" x2="150" y2="185" gradientUnits="userSpaceOnUse">
            <stop stopColor={c2} stopOpacity="0.85" />
            <stop offset="1" stopColor={c1} stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id={`glass-b-${perfume.id}`} x1="55" y1="45" x2="145" y2="185" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* cap */}
        <rect x="82" y="8" width="36" height="26" rx="4" fill={c3} />
        <rect x="84" y="6" width="32" height="8" rx="3" fill={c1} />
        {/* collar */}
        <rect x="86" y="34" width="28" height="6" rx="2" fill={c3} opacity="0.6" />
        {/* neck */}
        <rect x="90" y="40" width="20" height="10" fill={c3} opacity="0.5" />
        {/* body — rounded rectangular flask */}
        <path d="M60 50 Q60 48 62 48 H138 Q140 48 140 50 V175 Q140 188 127 188 H73 Q60 188 60 175 Z" fill={`url(#liq-b-${perfume.id})`} />
        <path d="M60 50 Q60 48 62 48 H138 Q140 48 140 50 V175 Q140 188 127 188 H73 Q60 188 60 175 Z" fill={`url(#glass-b-${perfume.id})`} />
        {/* glass highlight */}
        <path d="M72 58 Q70 58 70 61 V168" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
        {/* label */}
        <rect x="72" y="95" width="56" height="52" rx="3" fill="#ffffff" fillOpacity="0.14" />
        <text x="100" y="113" textAnchor="middle" fontSize="7" fill="#ffffff" fillOpacity="0.75" fontFamily="serif">{perfume.brand.slice(0, 14)}</text>
        <line x1="80" y1="120" x2="120" y2="120" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="0.6" />
        <text x="100" y="134" textAnchor="middle" fontSize="5.5" fill="#ffffff" fillOpacity="0.55" fontFamily="sans-serif">{perfume.concentration}</text>
      </svg>
    </div>
  );
}
