import { Landmark, Quote } from "lucide-react";
import { LEGACY_IMG, LEGACY_IMG_2, STATS } from "../data/content";
import { OrbitBadge, Reveal, SectionHead, useCounter, useViewStart } from "./Shared";

function Stat({
  value,
  suffix,
  label,
  hindi,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  hindi: string;
  start: boolean;
}) {
  const n = useCounter(value, start);
  return (
    <div className="relative border-t border-ink/15 pt-6">
      <p className="font-hindi text-sm italic text-maroon/70">{hindi}</p>
      <p className="mt-1 font-display text-5xl font-light text-ink md:text-6xl">
        {n.toLocaleString("en-IN")}
        <span className="text-saffron">{suffix}</span>
      </p>
      <p className="mt-2 max-w-[16ch] text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/55">
        {label}
      </p>
      <div className="absolute -top-px left-0 h-px w-0 bg-saffron transition-all duration-[1200ms]" style={{ width: start ? "100%" : 0 }} />
    </div>
  );
}

export default function Legacy() {
  const { ref, inView } = useViewStart(0.35);

  return (
    <section id="legacy" className="relative overflow-hidden bg-paper py-24 text-ink md:py-36">
      {/* faint devanagari watermark */}
      <span className="pointer-events-none absolute -right-8 top-10 select-none font-hindi text-[26vw] leading-none text-ink/[0.04]">
        भारत
      </span>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* text column */}
          <div>
            <SectionHead
              dark
              eyebrow="The Legacy"
              title="Five millennia,"
              accent="one civilisation."
              hindi="गंगा से गगन तक की कहानी"
            />
            <Reveal delay={0.24}>
              <p className="mt-7 text-[17px] leading-[1.85] text-ink/70">
                India is not a place you simply visit — it is a place you slowly absorb.
                Every bazaar hums with a story a thousand years old; every river crossing,
                every temple bell, every shared meal is a ritual handed down unbroken since
                the Indus ran thick with traders. Empires rose and fell here — Mauryas,
                Guptas, Cholas, Mughals, Marathas — yet the morning aarti never stopped.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-8 flex gap-4 rounded-xl border border-ink/10 bg-cream/60 p-6">
                <Quote className="h-6 w-6 shrink-0 rotate-180 text-saffron" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-lg italic leading-relaxed text-ink/85">
                    "अतिथि देवो भवः — The guest is God."
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.25em] text-ink/50">
                    Taittiriya Upanishad · c. 600 BCE
                  </p>
                </div>
              </div>
            </Reveal>

            {/* stats */}
            <div ref={ref} className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10">
              {STATS.map((s) => (
                <Stat key={s.label} {...s} start={inView} />
              ))}
            </div>
          </div>

          {/* art column */}
          <div className="relative flex items-center justify-center py-8 lg:py-0">
            <Reveal className="relative w-full max-w-[420px]">
              <div className="arch overflow-hidden border-[10px] border-ink/90 shadow-[0_30px_70px_-20px_rgba(20,16,10,0.45)]">
                <img
                  src={LEGACY_IMG}
                  alt="Taj Mahal framed by an archway at sunrise"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-105"
                />
              </div>
              {/* floating polaroid */}
              <div className="animate-float absolute -bottom-10 -right-6 w-40 rotate-6 overflow-hidden rounded-lg border-4 border-paper shadow-2xl md:-right-12 md:w-48">
                <img
                  src={LEGACY_IMG_2}
                  alt="Kathakali performers"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <p className="bg-paper pb-2 pt-1.5 text-center font-hindi text-xs italic text-ink/70">
                  कथकली · kathakali
                </p>
              </div>
              <div className="absolute -left-8 -top-8 hidden md:block">
                <OrbitBadge text="5,000 YEARS · LIVING HERITAGE · " size={132} />
              </div>
              <div className="absolute -bottom-5 left-8 flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-goldlight shadow-xl">
                <Landmark className="h-3.5 w-3.5 text-saffron" />
                Est. 3300 BCE — the Indus
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
