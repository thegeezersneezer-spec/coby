import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const stats = [
  "2.2 billion people lack safely managed drinking water.",
  "SDG 6 remains the least-funded of all UN goals.",
  "11 million tonnes of plastic enter the ocean every year.",
  "By 2030, half the world could face severe water stress.",
  "Only 3% of Earth's water is fresh — and most is frozen.",
  "A single dripping tap wastes about 20 litres a day.",
];

export function StatTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % stats.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-30 hidden -translate-x-1/2 md:block">
      <div className="glass relative flex h-9 min-w-[22rem] max-w-[36rem] items-center overflow-hidden rounded-full px-5">
        <span className="mr-3 text-[9px] uppercase tracking-[0.3em] text-primary/80">Live</span>
        <div className="relative h-5 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={i}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 truncate text-[11px] text-white/80"
            >
              {stats[i]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
