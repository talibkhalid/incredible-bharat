import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "./Shared";

const LINKS = [
  { label: "Legacy", hindi: "विरासत", href: "#legacy" },
  { label: "Iconic", hindi: "दर्शन", href: "#iconic" },
  { label: "Regions", hindi: "क्षेत्र", href: "#regions" },
  { label: "Seasons", hindi: "ऋतु", href: "#seasons" },
  { label: "Culture", hindi: "संस्कृति", href: "#culture" },
  { label: "Festivals", hindi: "त्योहार", href: "#festivals" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* scroll progress */}
      <motion.div
        style={{ scaleX: bar }}
        className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-saffron via-goldlight to-gold"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "border-b border-paper/10 bg-ink/85 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="group flex items-center gap-3">
            <div className="grid h-10 w-10 rotate-45 place-items-center rounded-[4px] border border-gold/60 transition-colors duration-300 group-hover:border-saffron">
              <span className="-rotate-45 font-hindi text-lg leading-none text-goldlight">भ</span>
            </div>
            <div className="leading-tight">
              <p className="font-display text-[15px] font-semibold tracking-[0.18em] text-paper">
                INCREDIBLE <span className="text-saffron">BHARAT</span>
              </p>
              <p className="font-hindi text-xs text-paper/50">अविश्वसनीय भारत</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-[12px] font-semibold uppercase tracking-[0.22em] text-paper/70 transition-colors hover:text-paper"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-saffron transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#regions"
              className="group hidden items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-paper transition-all duration-300 hover:border-saffron hover:bg-saffron hover:text-ink sm:flex"
            >
              Plan a Yatra
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:border-saffron hover:text-saffron lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[98] flex flex-col bg-ink"
          >
            <div className="flex items-center justify-between px-5 py-5 md:px-10">
              <p className="font-display text-sm font-semibold tracking-[0.2em] text-paper">
                INCREDIBLE <span className="text-saffron">BHARAT</span>
              </p>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 text-paper hover:border-saffron hover:text-saffron"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.6, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-paper/10 py-4"
                >
                  <span className="text-xs font-bold tracking-widest text-saffron">0{i + 1}</span>
                  <span className="font-display text-4xl font-light text-paper transition-colors group-hover:text-saffron">
                    {l.label}
                  </span>
                  <span className="font-hindi text-lg italic text-gold/70">{l.hindi}</span>
                </motion.a>
              ))}
            </nav>
            <p className="px-8 pb-8 text-center font-hindi text-sm italic text-paper/40">
              अतिथि देवो भवः — the guest is God
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
