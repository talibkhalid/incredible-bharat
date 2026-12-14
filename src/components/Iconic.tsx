import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ICONIC } from "../data/content";
import { Eyebrow } from "./Shared";

export default function Iconic() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDist(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const t = setTimeout(measure, 500);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["4%", "-30%"]);

  return (
    <section ref={sectionRef} id="iconic" className="relative bg-ink" style={{ height: "440vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* giant watermark that drifts */}
        <motion.span
          style={{ x: watermarkX }}
          className="stroke-paper pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[26vw] font-light uppercase opacity-[0.06] hover:text-transparent"
        >
          Darshan · दर्शन · Darshan
        </motion.span>

        <motion.div ref={trackRef} style={{ x }} className="flex h-full w-max items-center gap-6 px-[6vw] will-change-transform md:gap-10">
          {/* intro panel */}
          <div className="flex w-[86vw] shrink-0 flex-col justify-center md:w-[38rem]">
            <Eyebrow>02 · The Icons</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-[1.02] text-paper">
              Wonders the whole
              <br />
              world <em className="italic text-saffron">bows</em> to.
            </h2>
            <p className="mt-3 font-hindi text-xl italic text-goldlight">विश्व विख्यात अजूबे</p>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/60">
              Eight destinations that define the subcontinent's imagination —
              from a tomb that glows at dawn to a lake that changes colour with the sky.
              Keep scrolling; the road unrolls sideways.
            </p>
            <div className="mt-10 flex items-center gap-4 text-saffron">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em]">Ride along</span>
              <motion.span
                animate={{ x: [0, 12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight className="h-5 w-5" />
              </motion.span>
            </div>
          </div>

          {/* cards */}
          {ICONIC.map((d) => (
            <article
              key={d.name}
              className="group relative h-[66vh] w-[80vw] shrink-0 overflow-hidden rounded-2xl border border-paper/10 md:h-[72vh] md:w-[42rem]"
            >
              <img
                src={d.img}
                alt={d.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-[1.06] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.14]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/30" />

              {/* index */}
              <span className="stroke-paper absolute right-6 top-5 font-display text-7xl font-light opacity-70 md:text-8xl">
                {d.index}
              </span>

              {/* tag */}
              <span className="absolute left-6 top-6 rounded-full border border-goldlight/40 bg-ink/40 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-goldlight backdrop-blur-sm">
                {d.tag}
              </span>

              {/* bottom copy */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-9">
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper/60">
                  <MapPin className="h-3.5 w-3.5 text-saffron" />
                  {d.place}
                </p>
                <h3 className="mt-2 flex flex-wrap items-baseline gap-x-4 font-display text-4xl font-light text-paper md:text-5xl">
                  {d.name}
                  <span className="font-hindi text-2xl italic text-goldlight md:text-3xl">{d.hindi}</span>
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/75">{d.desc}</p>
                <p className="mt-4 border-t border-paper/15 pt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold/90">
                  {d.meta}
                </p>
              </div>
            </article>
          ))}

          {/* outro quote card */}
          <div className="flex h-[66vh] w-[80vw] shrink-0 flex-col items-center justify-center rounded-2xl border border-gold/25 bg-gradient-to-br from-[#241809] to-ink p-10 text-center md:h-[72vh] md:w-[34rem]">
            <p className="font-hindi text-2xl italic text-goldlight">यत्र विश्वं भवत्येकनीडम्</p>
            <p className="mt-4 font-display text-2xl font-light italic leading-snug text-paper md:text-3xl">
              "Where the whole world
              <br />
              meets in one nest."
            </p>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.3em] text-paper/50">
              Sanskrit proverb · and 35 more UNESCO wonders await below
            </p>
          </div>
        </motion.div>

        {/* progress rail */}
        <div className="absolute inset-x-[6vw] bottom-7 z-10 flex items-center gap-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-paper/50">Agra</span>
          <div className="relative h-px flex-1 bg-paper/15">
            <motion.div
              style={{ scaleX: progress }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-saffron to-goldlight"
            />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-paper/50">Udaipur</span>
        </div>
      </div>
    </section>
  );
}
