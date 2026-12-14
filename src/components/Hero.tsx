import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Compass, MapPin } from "lucide-react";
import { useRef } from "react";
import { HERO_IMG } from "../data/content";
import { WavingFlag } from "./Flag";
import { EASE, OrbitBadge } from "./Shared";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      {/* backdrop image */}
      <motion.div style={{ y: imgY }} className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Taj Mahal at sunrise in Agra, India"
          className="animate-kenburns h-full w-full object-cover"
        />
      </motion.div>
      {/* gradient veils */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/20 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_20%,transparent_45%,rgba(20,16,10,0.55)_100%)]" />

      {/* content */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.45em] text-goldlight/90"
        >
          <span className="h-px w-8 bg-gold/60" />
          <WavingFlag className="w-9 shrink-0" />
          स्वागत है — welcome to
          <span className="h-px w-8 bg-gold/60" />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.4, ease: EASE }}
          className="mt-4 font-hindi leading-[0.95]"
        >
          <span className="text-goldgrad block text-[clamp(6rem,22vw,17rem)] drop-shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            भारत
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: EASE }}
          className="mt-2 font-display text-[clamp(1.4rem,3.4vw,2.6rem)] font-light italic text-paper"
        >
          One land, a thousand <span className="text-saffron">lifetimes</span>.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="mt-5 max-w-md text-sm leading-relaxed text-paper/70"
        >
          From Himalayan silence to ocean-warm shores — wander through India's greatest
          destinations and its oldest living culture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#iconic"
            className="group flex items-center gap-3 rounded-full bg-saffron px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:bg-goldlight"
          >
            <Compass className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" />
            Begin the journey
          </a>
          <a
            href="#culture"
            className="rounded-full border border-paper/30 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-paper transition-colors duration-300 hover:border-goldlight hover:text-goldlight"
          >
            Festivals &amp; culture
          </a>
        </motion.div>
      </motion.div>

      {/* bottom meta row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4 }}
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-5 pb-6 md:px-10 md:pb-8"
      >
        <div className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-paper/60 sm:flex">
          <MapPin className="h-3.5 w-3.5 text-saffron" />
          28.6° N · 77.2° E — New Delhi
        </div>

        <div className="flex flex-col items-center gap-2 text-paper/60">
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em]">Scroll</span>
          <div className="relative h-12 w-6 rounded-full border border-paper/30">
            <div className="animate-cue absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-saffron" />
          </div>
          <ChevronDown className="h-4 w-4 text-paper/50" />
        </div>

        <div className="hidden md:block">
          <OrbitBadge text="INCREDIBLE INDIA · ATITHI DEVO BHAVA · " size={128} />
        </div>
      </motion.div>
    </section>
  );
}
