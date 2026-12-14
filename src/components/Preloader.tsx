import { motion } from "framer-motion";
import { useEffect } from "react";
import { AshokaChakra, FLAG_COLORS } from "./Flag";
import { EASE } from "./Shared";

export default function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ink"
    >
      {/* warm glow behind the flag */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,118,44,0.16)_0%,transparent_70%)]" />

      <div className="relative flex items-start">
        {/* flag pole */}
        <div className="relative h-48 w-[5px] md:h-56">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute inset-0 origin-bottom rounded-full bg-gradient-to-b from-goldlight via-sand to-bark"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 14 }}
            className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-goldlight shadow-[0_0_18px_rgba(232,197,132,0.7)]"
          />
        </div>

        {/* the tiranga — hoists up, then unfurls */}
        <motion.div
          initial={{ y: 92 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5, duration: 0.95, ease: EASE }}
          className="-ml-[2px] mt-1"
        >
          <div
            className="animate-flag-wave relative w-44 sm:w-52"
            style={{ filter: "drop-shadow(0 14px 28px rgba(0,0,0,0.5))" }}
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-[4px]">
              <div className="flex h-full flex-col">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.75, duration: 0.45, ease: EASE }}
                  className="flex-1 origin-left"
                  style={{ background: FLAG_COLORS.SAFFRON }}
                />
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.9, duration: 0.45, ease: EASE }}
                  className="relative flex flex-1 origin-left items-center justify-center bg-white"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -120 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 1.3, type: "spring", stiffness: 180, damping: 13 }}
                    className="h-[82%]"
                  >
                    <AshokaChakra className="h-full w-auto" />
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.05, duration: 0.45, ease: EASE }}
                  className="flex-1 origin-left"
                  style={{ background: FLAG_COLORS.GREEN }}
                />
              </div>
              <div className="flag-ripple pointer-events-none absolute inset-0" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* wordmark */}
      <motion.p
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.55, duration: 0.8, ease: EASE }}
        className="text-goldgrad mt-10 font-hindi text-5xl md:text-6xl"
      >
        भारत
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.75, duration: 0.8 }}
        className="mt-3 text-[10px] font-bold uppercase tracking-[0.55em] text-paper/60 md:text-[11px]"
      >
        Incredible Bharat
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.95, duration: 0.7 }}
        className="mt-2 font-hindi text-sm italic text-gold/70"
      >
        अतिथि देवो भवः
      </motion.p>

      {/* tricolour loading bar */}
      <div className="absolute bottom-14 left-1/2 h-[3px] w-48 -translate-x-1/2 overflow-hidden rounded-full bg-paper/10">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 2.1, ease: "easeInOut" }}
          className="tricolor h-full w-full origin-left"
        />
      </div>
    </motion.div>
  );
}
