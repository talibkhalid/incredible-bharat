import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Leaf, MapPin, Search, Snowflake, Sun, Umbrella, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  CATEGORIES,
  CAT_COLOR,
  DESTINATIONS,
  SEASONS,
  type Category,
  type RegionId,
  type SeasonId,
} from "../data/destinations";
import { EASE, SectionHead } from "./Shared";

const SEASON_ICON: Record<SeasonId, typeof Sun> = {
  winter: Snowflake,
  summer: Sun,
  monsoon: Umbrella,
  autumn: Leaf,
};

const REGIONS: (RegionId | "All")[] = ["All", "North", "South", "East", "West", "Central", "Northeast"];

export default function SeasonExplorer() {
  const [season, setSeason] = useState<SeasonId>("winter");
  const [cat, setCat] = useState<Category | "All">("All");
  const [region, setRegion] = useState<RegionId | "All">("All");
  const [query, setQuery] = useState("");

  const active = SEASONS.find((s) => s.id === season)!;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter(
      (d) =>
        d.seasons.includes(season) &&
        (cat === "All" || d.cat === cat) &&
        (region === "All" || d.region === region) &&
        (!q ||
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.cat.toLowerCase().includes(q))
    );
  }, [season, cat, region, query]);

  const reset = () => {
    setCat("All");
    setRegion("All");
    setQuery("");
  };
  const filtered = cat !== "All" || region !== "All" || query !== "";

  return (
    <section
      id="seasons"
      className="relative overflow-hidden bg-coal py-24 text-paper md:py-32"
      style={{ transition: "background 0.6s" }}
    >
      {/* seasonal glow */}
      <motion.div
        key={season}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px]"
        style={{ background: `radial-gradient(70% 60% at 50% 0%, ${active.glow} 0%, transparent 70%)` }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHead
          eyebrow="04 · The Season Compass"
          title="Right place,"
          accent="right month."
          hindi="ऋतु के अनुसार भारत"
          desc="India is six countries wearing one name — when Rajasthan burns, Ladakh thaws; when Delhi floods, Meghalaya glows. Pick a season and find exactly where you should be."
        />

        {/* ---- season tabs ---- */}
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {SEASONS.map((s) => {
            const Icon = SEASON_ICON[s.id];
            const on = s.id === season;
            return (
              <button
                key={s.id}
                onClick={() => setSeason(s.id)}
                className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 ${
                  on ? "border-transparent" : "border-paper/12 hover:border-paper/30"
                }`}
                style={on ? { background: s.accent } : undefined}
              >
                <Icon
                  className={`h-6 w-6 transition-transform duration-500 group-hover:scale-110 ${
                    on ? "text-ink" : "text-paper/60"
                  }`}
                  strokeWidth={1.6}
                />
                <p
                  className={`mt-4 font-display text-2xl font-light md:text-3xl ${
                    on ? "text-ink" : "text-paper"
                  }`}
                >
                  {s.label}
                </p>
                <p className={`font-hindi text-sm italic ${on ? "text-ink/70" : "text-gold/70"}`}>
                  {s.hindi}
                </p>
                <p
                  className={`mt-3 text-[10px] font-bold uppercase tracking-[0.2em] ${
                    on ? "text-ink/70" : "text-paper/45"
                  }`}
                >
                  {s.months}
                </p>
              </button>
            );
          })}
        </div>

        {/* ---- season advice ---- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mt-6 flex flex-col gap-5 rounded-2xl border border-paper/12 bg-ink/50 p-6 backdrop-blur-sm md:flex-row md:items-center md:gap-8 md:p-8"
          >
            <div className="shrink-0">
              <p
                className="text-[10px] font-bold uppercase tracking-[0.3em]"
                style={{ color: active.accent }}
              >
                {active.tagline}
              </p>
              <p className="mt-1 font-display text-3xl font-light md:text-4xl">
                {active.label}
                <span className="ml-2 font-hindi text-xl italic text-goldlight">{active.hindi}</span>
              </p>
            </div>
            <p className="flex-1 text-[15px] leading-relaxed text-paper/65">{active.advice}</p>
          </motion.div>
        </AnimatePresence>

        {/* ---- filter bar ---- */}
        <div className="mt-8 flex flex-col gap-5 border-y border-paper/10 py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* search */}
            <div className="relative w-full lg:max-w-xs">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-paper/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a place or state…"
                className="w-full rounded-full border border-paper/15 bg-ink/60 py-3 pl-11 pr-4 text-sm text-paper placeholder:text-paper/35 outline-none transition-colors focus:border-saffron"
              />
            </div>

            {/* regions */}
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                    region === r
                      ? "bg-paper text-ink"
                      : "border border-paper/15 text-paper/55 hover:border-paper/40 hover:text-paper"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* categories */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCat("All")}
              className={`rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                cat === "All"
                  ? "bg-saffron text-ink"
                  : "border border-paper/15 text-paper/55 hover:text-paper"
              }`}
            >
              All types
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className="rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300"
                style={
                  cat === c
                    ? { background: CAT_COLOR[c], borderColor: CAT_COLOR[c], color: "#14100a" }
                    : { borderColor: "rgba(245,236,220,0.15)", color: "rgba(245,236,220,0.55)" }
                }
              >
                {c}
              </button>
            ))}
            {filtered && (
              <button
                onClick={reset}
                className="ml-1 flex items-center gap-1.5 rounded-full border border-flame/50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-flame transition-colors hover:bg-flame hover:text-paper"
              >
                <X className="h-3 w-3" /> Clear
              </button>
            )}
          </div>
        </div>

        {/* ---- count ---- */}
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-paper/45">
            Showing{" "}
            <span className="font-display text-xl font-medium normal-case tracking-normal" style={{ color: active.accent }}>
              {results.length}
            </span>{" "}
            of {DESTINATIONS.length} destinations
          </p>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-paper/35">
            Best in {active.label} · {active.months}
          </p>
        </div>

        {/* ---- results grid ---- */}
        <motion.div layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {results.map((d, i) => (
              <motion.article
                key={d.name}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.025, 0.4), ease: EASE }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-paper/10 bg-ink/60 p-5 transition-colors duration-500 hover:border-paper/30"
              >
                {/* category stripe */}
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: CAT_COLOR[d.cat] }}
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-medium leading-tight text-paper">{d.name}</h3>
                    <p className="font-hindi text-base italic text-goldlight/80">{d.hindi}</p>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em]"
                    style={{ background: `${CAT_COLOR[d.cat]}22`, color: CAT_COLOR[d.cat] }}
                  >
                    {d.cat}
                  </span>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                  <MapPin className="h-3 w-3" style={{ color: CAT_COLOR[d.cat] }} />
                  {d.state}
                </p>

                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-paper/60">{d.note}</p>

                <div className="mt-4 flex items-center justify-between border-t border-paper/10 pt-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-goldlight">
                    <CalendarDays className="h-3 w-3" />
                    {d.best}
                  </span>
                  <div className="flex gap-1">
                    {SEASONS.map((s) => (
                      <span
                        key={s.id}
                        title={s.label}
                        className="h-1.5 w-1.5 rounded-full transition-colors"
                        style={{
                          background: d.seasons.includes(s.id) ? s.accent : "rgba(245,236,220,0.13)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {results.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-paper/15 py-16 text-center">
            <p className="font-hindi text-2xl italic text-gold/70">कुछ नहीं मिला</p>
            <p className="mt-2 text-sm text-paper/50">
              No destination matches these filters in {active.label}. Try clearing them.
            </p>
            <button
              onClick={reset}
              className="mt-5 rounded-full bg-saffron px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-ink"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
