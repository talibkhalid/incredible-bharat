import { Sparkle } from "lucide-react";
import { MARQUEE_PLACES } from "../data/content";

export default function Marquee() {
  const items = [...MARQUEE_PLACES, ...MARQUEE_PLACES];
  return (
    <div className="marquee-hover relative overflow-hidden border-y border-gold/25 bg-[#1a130a] py-5">
      <div className="animate-marquee flex w-max items-center">
        {items.map((place, i) => (
          <div key={i} className="flex items-center">
            <span className="stroke-paper font-display text-3xl font-light uppercase tracking-[0.14em] transition-colors md:text-4xl hover:text-saffron">
              {place}
            </span>
            <Sparkle className="mx-8 h-4 w-4 shrink-0 text-saffron" strokeWidth={1.5} />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
