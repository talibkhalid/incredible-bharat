import { ArrowUp, Heart } from "lucide-react";
import { Reveal } from "./Shared";

const NAV = [
  { label: "Legacy", href: "#legacy" },
  { label: "Iconic", href: "#iconic" },
  { label: "Regions", href: "#regions" },
  { label: "Seasons", href: "#seasons" },
  { label: "Culture", href: "#culture" },
  { label: "Festivals", href: "#festivals" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-24 text-paper">
      {/* tricolor hairline */}
      <div className="tricolor absolute inset-x-0 top-0 h-1 opacity-80" />

      {/* devanagari marquee */}
      <div className="marquee-hover overflow-hidden border-b border-paper/10 pb-10">
        <div className="animate-marquee-slow flex w-max">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center">
              {["नमस्ते", "धन्यवाद", "स्वागतम्", "बहुत खूब", "जय हिन्द", "वसुधैव कुटुम्बकम्"].map((w) => (
                <span
                  key={w}
                  className="mx-8 whitespace-nowrap font-hindi text-5xl italic text-paper/25 md:text-7xl"
                >
                  {w}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 md:px-10 md:pt-20">
        <Reveal className="text-center">
          <p className="font-hindi text-xl italic text-goldlight">फिर मिलेंगे</p>
          <h2 className="mt-3 font-display text-[clamp(2.8rem,8vw,7rem)] font-light leading-[0.98] tracking-tight text-paper">
            Come, <em className="italic text-saffron">wanderer</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-paper/55">
            India does not reveal herself in one journey. She waits patiently —
            for your second, your seventh, your seventeenth return.
          </p>
          <a
            href="#top"
            className="group mx-auto mt-10 flex w-fit items-center gap-3 rounded-full bg-goldlight px-8 py-4 text-[12px] font-bold uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:bg-saffron"
          >
            Return to the Taj
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </Reveal>

        {/* bottom bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-paper/10 pt-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 rotate-45 place-items-center rounded-[4px] border border-gold/60">
              <span className="-rotate-45 font-hindi text-base leading-none text-goldlight">भ</span>
            </div>
            <p className="font-display text-sm font-semibold tracking-[0.18em]">
              INCREDIBLE <span className="text-saffron">BHARAT</span>
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-[11px] font-semibold uppercase tracking-[0.24em] text-paper/55 transition-colors hover:text-saffron"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper/45">
            Crafted with
            <Heart className="h-3.5 w-3.5 fill-saffron text-saffron" />
            for Bharat · MMXXVI
          </p>
        </div>

        <p className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] text-paper/30">
          Photography courtesy of Pexels artists · Odisha's wheel, Kerala's waters &amp; Agra's marble
        </p>

        {/* creator credit */}
        <div className="mt-8 border-t border-paper/10 pt-8 pb-2 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-paper/40">
            Designed &amp; Created by
          </p>
          <p className="text-goldgrad mt-3 font-display text-3xl font-medium uppercase tracking-[0.25em] md:text-4xl">
            Abutalib Anish
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold/40" />
            <div className="h-1.5 w-1.5 rotate-45 bg-saffron" />
            <span className="h-px w-12 bg-gold/40" />
          </div>
        </div>
      </div>
    </footer>
  );
}
