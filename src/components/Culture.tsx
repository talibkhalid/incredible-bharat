import { Music4 } from "lucide-react";
import { CULTURE } from "../data/content";
import { Reveal, SectionHead } from "./Shared";

export default function Culture() {
  return (
    <section id="culture" className="relative overflow-hidden bg-peacock py-24 text-paper md:py-32">
      {/* watermark */}
      <span className="pointer-events-none absolute -left-10 bottom-0 select-none font-hindi text-[24vw] leading-none text-paper/[0.045]">
        संस्कृति
      </span>

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <SectionHead
            eyebrow="05 · The Living Arts"
            title="Culture you can"
            accent="feel."
            hindi="जीवन्त संस्कृति"
            desc="Not behind museum glass — on stage, on the loom, in the kitchen and on the river. India's heritage is still being performed every day."
          />
          <div className="flex items-center gap-3 text-paper/60">
            <Music4 className="h-5 w-5 text-goldlight" />
            <p className="max-w-[24ch] text-[11px] font-semibold uppercase tracking-[0.22em]">
              UNESCO lists 14 Indian intangible heritage traditions
            </p>
          </div>
        </div>

        {/* bento */}
        <div className="mt-14 grid auto-rows-[17rem] grid-cols-1 gap-5 md:grid-cols-3 lg:auto-rows-[15rem]">
          {CULTURE.map((t, i) => (
            <Reveal
              key={t.title}
              delay={i * 0.06}
              className={t.big ? "md:col-span-2 md:row-span-2" : ""}
            >
              <article className="group relative h-full w-full overflow-hidden rounded-2xl border border-paper/10">
                <img
                  src={t.img}
                  alt={t.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover saturate-[0.92] transition-all duration-[1.4s] ease-out group-hover:scale-110 group-hover:saturate-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/25 to-ink/10 transition-opacity duration-500" />

                {/* hindi floating label */}
                <span className="font-hindi absolute right-5 top-4 text-2xl italic text-goldlight/90 drop-shadow md:text-3xl">
                  {t.hindi}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-goldlight">
                    {t.tags}
                  </p>
                  <h3
                    className={`mt-1.5 font-display font-light text-paper ${
                      t.big ? "text-3xl md:text-5xl" : "text-2xl"
                    }`}
                  >
                    {t.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-md text-sm leading-relaxed text-paper/70 transition-all duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 ${
                      t.big ? "md:opacity-100 md:translate-y-0" : ""
                    }`}
                  >
                    {t.desc}
                  </p>
                  <span className="mt-4 block h-[2px] w-10 bg-saffron transition-all duration-500 group-hover:w-24" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
