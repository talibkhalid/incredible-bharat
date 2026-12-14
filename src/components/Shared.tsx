import { motion, useInView } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Fade-in-up reveal on scroll */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Small eyebrow label with rule line */
export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] ${
        dark ? "text-ink/60" : "text-paper/60"
      }`}
    >
      <span className={`h-px w-10 ${dark ? "bg-ink/40" : "bg-paper/40"}`} />
      <Sparkles className="h-3.5 w-3.5 text-saffron" strokeWidth={1.8} />
      <span>{children}</span>
    </div>
  );
}

/* Section heading block */
export function SectionHead({
  eyebrow,
  title,
  accent,
  hindi,
  desc,
  dark = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  hindi: string;
  desc?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "flex flex-col items-center text-center" : ""} max-w-3xl`}>
      <Reveal>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-5 font-display text-[clamp(2.4rem,5.2vw,4.4rem)] font-light leading-[1.04] tracking-tight ${
            dark ? "text-ink" : "text-paper"
          }`}
        >
          {title}{" "}
          {accent && (
            <em className="font-display italic text-saffron">{accent}</em>
          )}
        </h2>
      </Reveal>
      <Reveal delay={0.14}>
        <p className={`mt-2 font-hindi text-xl italic ${dark ? "text-gold" : "text-goldlight"}`}>{hindi}</p>
      </Reveal>
      {desc && (
        <Reveal delay={0.2}>
          <p
            className={`mt-5 max-w-xl text-[15px] leading-relaxed ${
              dark ? "text-ink/65" : "text-paper/60"
            } ${center ? "mx-auto" : ""}`}
          >
            {desc}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* Rotating circular text badge */
export function OrbitBadge({
  text,
  className = "",
  size = 150,
}: {
  text: string;
  className?: string;
  size?: number;
}) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="animate-spin-slower h-full w-full">
        <defs>
          <path
            id="orbitPath"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
            fill="none"
          />
        </defs>
        <text className="fill-goldlight text-[15.5px] font-semibold uppercase tracking-[3.5px]">
          <textPath href="#orbitPath">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid h-12 w-12 rotate-45 place-items-center rounded-sm border border-gold/50">
          <span className="-rotate-45 font-hindi text-xl text-goldlight">भ</span>
        </div>
      </div>
    </div>
  );
}

/* Animated counter */
export function useCounter(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

export function useViewStart(threshold = 0.4) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}
