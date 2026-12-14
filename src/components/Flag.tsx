const NAVY = "#06038d";
const SAFFRON = "#ff9933";
const GREEN = "#138808";

export const FLAG_COLORS = { NAVY, SAFFRON, GREEN };

/* Ashoka Chakra — 24 spokes, slowly rotating */
export function AshokaChakra({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`animate-chakra ${className}`} aria-label="Ashoka Chakra">
      <circle cx="50" cy="50" r="45" fill="none" stroke={NAVY} strokeWidth="7" />
      <circle cx="50" cy="50" r="9" fill={NAVY} />
      <g stroke={NAVY} strokeWidth="3.4" strokeLinecap="round">
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2="50"
            y2="9.5"
            transform={`rotate(${i * 15} 50 50)`}
          />
        ))}
      </g>
    </svg>
  );
}

/* A gently waving tricolour with fabric ripple */
export function WavingFlag({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-flag-wave ${className}`} style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.45))" }}>
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[3px]">
        <div className="flex h-full flex-col">
          <div className="flex-1" style={{ background: SAFFRON }} />
          <div className="relative flex flex-1 items-center justify-center bg-white">
            <AshokaChakra className="h-[82%] w-auto" />
          </div>
          <div className="flex-1" style={{ background: GREEN }} />
        </div>
        <div className="flag-ripple pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}
