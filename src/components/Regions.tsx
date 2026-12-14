import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Compass, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { REGIONS, type Region } from "../data/content";
import { EASE, SectionHead } from "./Shared";

function PlaceCard({ p, i }: { p: Region["places"][number]; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-[#faf4e8] shadow-sm transition-shadow duration-500 hover:shadow-[0_28px_60px_-24px_rgba(20,16,10,0.35)]"
    >
      <div className="relative h-52 overflow-hidden md:h-56">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-goldlight backdrop-blur-sm">
          {p.cat}
        </span>
        <span className="font-hindi absolute bottom-3 right-4 text-2xl italic text-paper/95 drop-shadow">
          {p.hindi}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-2xl font-medium text-ink">{p.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/50">
          <MapPin className="h-3 w-3 text-saffron" />
          {p.state}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">{p.desc}</p>
        <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-maroon">
            <CalendarDays className="h-3.5 w-3.5" />
            {p.best}
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 text-ink/50 transition-all duration-300 group-hover:rotate-45 group-hover:border-saffron group-hover:bg-saffron group-hover:text-ink">
            <Plus className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Regions() {
  const [active, setActive] = useState(REGIONS[0].id);
  const region = REGIONS.find((r) => r.id === active)!;

  return (
    <section id="regions" className="relative bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            dark
            eyebrow="03 · Explore by Region"
            title="Chart your own"
            accent="yatra."
            hindi="चारों दिशाओं का भारत"
            desc="Sixteen more hand-picked wonders across four points of the compass — one for every mood a traveller can carry."
          />
          <div className="hidden flex-col items-end gap-1 text-right md:flex">
            <p className="font-display text-5xl font-light text-ink/90">28<span className="text-saffron">+</span></p>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-ink/50">States &amp; counting</p>
          </div>
        </div>

        {/* tabs */}
        <div className="mt-12 flex flex-wrap gap-3">
          {REGIONS.map((r) => (
            <button
              key={r.id}
              onClick={() => setActive(r.id)}
              className={`relative rounded-full px-6 py-3 text-[12px] font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${
                active === r.id ? "text-paper" : "text-ink/60 hover:text-ink"
              }`}
            >
              {active === r.id && (
                <motion.span
                  layoutId="region-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative flex items-center gap-2">
                {r.label}
                <span className="font-hindi text-sm normal-case italic tracking-normal text-saffron">{r.hindi}</span>
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} className="mt-10">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 flex items-center gap-3 text-sm italic text-ink/55"
            >
              <Compass className="h-4 w-4 text-saffron" />
              {region.blurb}
            </motion.p>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {region.places.map((p, i) => (
                <PlaceCard key={p.name} p={p} i={i} />
              ))}
            </div>

            {/* also explore */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-ink/10 pt-6"
            >
              <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.28em] text-ink/45">
                Also explore —
              </span>
              {region.chips.map((c) => (
                <span
                  key={c}
                  className="cursor-default rounded-full border border-ink/15 px-4 py-2 text-[12px] font-semibold text-ink/60 transition-all duration-300 hover:border-saffron hover:bg-saffron hover:text-ink"
                >
                  {c}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
