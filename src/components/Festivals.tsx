import { CalendarDays, MapPin, MoonStar, PartyPopper } from "lucide-react";
import { FESTIVALS } from "../data/content";
import { Reveal, SectionHead } from "./Shared";

export default function Festivals() {
  const diwali = FESTIVALS[0];
  const eid = FESTIVALS.find((f) => f.feature)!;
  const rest = FESTIVALS.filter((f) => f !== diwali && f !== eid);

  return (
    <section id="festivals" className="relative bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHead
          dark
          eyebrow="06 · A Calendar of Colour"
          title="Every month,"
          accent="a carnival."
          hindi="त्योहारों का देश"
          desc="India celebrates more festivals than there are days of the year — here are the five you must see at least once, and one gathering large enough to be seen from space."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Diwali wide card */}
          <Reveal className="md:col-span-2">
            <FestivalCard f={diwali} />
          </Reveal>
          {rest.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.07}>
              <FestivalCard f={f} />
            </Reveal>
          ))}

          {/* Eid full-width feature */}
          <Reveal className="md:col-span-2 lg:col-span-3">
            <FestivalFeature f={eid} />
          </Reveal>

          {/* Kumbh banner */}
          <Reveal className="md:col-span-2 lg:col-span-3">
            <article className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-maroon via-[#521018] to-ink p-8 text-paper md:p-12">
              <div className="absolute -right-10 -top-16 select-none font-hindi text-[11rem] leading-none text-paper/10 md:text-[15rem]">
                कुंभ
              </div>
              <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-goldlight/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-goldlight">
                      UNESCO Intangible Heritage · 2017
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-4xl font-light md:text-5xl">
                    Kumbh Mela <span className="font-hindi text-3xl italic text-goldlight md:text-4xl">कुंभ मेला</span>
                  </h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-paper/70">
                    The largest peaceful gathering on Earth — when the planetary pitcher tilts,
                    saints, sages and seekers converge on the sangam where the Ganga, Yamuna
                    and the unseen Saraswati meet. In 2019, over 240 million visits flowed
                    through a single riverbank of faith.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-6 text-[11px] font-bold uppercase tracking-[0.22em] text-paper/60">
                    <span className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-goldlight" /> Prayagraj · Haridwar · Nashik · Ujjain
                    </span>
                    <span className="flex items-center gap-2">
                      <CalendarDays className="h-3.5 w-3.5 text-goldlight" /> Rotates every 3 years
                    </span>
                  </div>
                </div>
                <div className="flex items-end justify-start md:justify-end">
                  <p className="font-display text-6xl font-light text-goldlight md:text-8xl">
                    240<span className="text-saffron">M</span>
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FestivalCard({ f }: { f: (typeof FESTIVALS)[number] }) {
  return (
    <article className="group relative h-80 w-full overflow-hidden rounded-2xl md:h-[22rem]">
      <img
        src={f.img}
        alt={f.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-ink/20" />
      {/* accent bar */}
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
        style={{ background: f.accent }}
      />
      {/* when badge */}
      <span
        className="absolute right-5 top-5 flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-ink"
        style={{ background: f.accent }}
      >
        <CalendarDays className="h-3 w-3" />
        {f.when}
      </span>
      <span className="font-hindi absolute left-6 top-5 text-2xl italic text-paper/90">{f.hindi}</span>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <h3 className="font-display text-3xl font-light text-paper md:text-4xl">{f.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-goldlight">
          <PartyPopper className="h-3.5 w-3.5" />
          {f.where}
        </p>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-paper/75 md:translate-y-2 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {f.desc}
        </p>
      </div>
    </article>
  );
}

/* Full-width horizontal feature card (Eid) */
function FestivalFeature({ f }: { f: (typeof FESTIVALS)[number] }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-ink text-paper md:flex-row">
      {/* accent bar */}
      <span
        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
        style={{ background: f.accent }}
      />
      {/* text side */}
      <div className="relative flex-1 p-8 md:p-12">
        <span className="pointer-events-none absolute -left-4 -bottom-14 select-none font-hindi text-[9rem] leading-none text-paper/[0.06] md:text-[11rem]">
          ईद
        </span>
        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-paper"
              style={{ background: f.accent }}
            >
              <CalendarDays className="h-3 w-3" />
              {f.when}
            </span>
            <span className="flex items-center gap-2 rounded-full border border-paper/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-paper/70">
              <MapPin className="h-3 w-3" style={{ color: f.accent }} />
              {f.where}
            </span>
          </div>
          <h3 className="mt-6 flex flex-wrap items-baseline gap-x-4 font-display text-4xl font-light md:text-6xl">
            {f.name}
            <span className="font-hindi text-2xl italic text-goldlight md:text-3xl">{f.hindi}</span>
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-paper/70">{f.desc}</p>
          <p className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: f.accent }}>
            <MoonStar className="h-4 w-4" />
            Eid Mubarak — wishes to every home
          </p>
        </div>
      </div>
      {/* image side */}
      <div className="relative h-64 overflow-hidden md:h-auto md:w-[44%]">
        <img
          src={f.img}
          alt={f.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent md:bg-gradient-to-r md:from-ink md:via-ink/40 md:to-transparent" />
      </div>
    </article>
  );
}
