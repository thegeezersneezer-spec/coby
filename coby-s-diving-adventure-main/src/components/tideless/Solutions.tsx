import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

type Problem = {
  id: string;
  title: string;
  sdg: 6 | 14;
  problem: string;
  solutions: string[];
};

const problems: Problem[] = [
  {
    id: "scarcity",
    title: "Water scarcity",
    sdg: 6,
    problem:
      "Over 2 billion people live in countries under high water stress. Groundwater is being drawn faster than it refills.",
    solutions: [
      "Harvest rainwater at home, in schools, and on rooftops",
      "Restore wetlands and reforest watersheds so aquifers recharge",
      "Price water to reflect scarcity — subsidise the first litres, not the last",
    ],
  },
  {
    id: "sanitation",
    title: "Sanitation access",
    sdg: 6,
    problem:
      "3.5 billion people still lack safely managed sanitation. Contaminated water kills more children than war.",
    solutions: [
      "Fund community wells with low-cost ceramic and biosand filtration",
      "Support container-based sanitation in dense informal settlements",
      "Train local operators — most systems fail from maintenance, not tech",
    ],
  },
  {
    id: "wastewater",
    title: "Household wastewater",
    sdg: 6,
    problem:
      "Nearly half of household wastewater flows back into nature untreated. What we flush becomes what someone else drinks.",
    solutions: [
      "Install low-flow fixtures — a 6L/min tap cuts use by half",
      "Reuse greywater for gardens, toilets, and cooling",
      "Fix leaks first — a dripping tap wastes ~20L a day",
    ],
  },
  {
    id: "plastic",
    title: "Plastic pollution",
    sdg: 14,
    problem:
      "11 million tonnes of plastic enter the ocean each year. It never dissolves — it just breaks smaller, into every fish we eat.",
    solutions: [
      "Cut single-use plastics from daily routines — bottles, bags, wrappers",
      "Choose refill and deposit-return over single-use where available",
      "Support producer-pays laws so brands, not oceans, carry the cost",
    ],
  },
  {
    id: "overfishing",
    title: "Overfishing",
    sdg: 14,
    problem:
      "A third of global fish stocks are fished beyond sustainable limits. Empty nets today mean empty seas tomorrow.",
    solutions: [
      "Expand marine protected areas — protected seas recover fast",
      "Choose sustainably sourced seafood (MSC label or local advisories)",
      "End harmful subsidies that fund destructive industrial fleets",
    ],
  },
  {
    id: "runoff",
    title: "Agricultural runoff",
    sdg: 14,
    problem:
      "Nitrogen and phosphorus from fertiliser create dead zones — parts of the ocean where nothing can breathe.",
    solutions: [
      "Plant riparian buffer zones between fields and waterways",
      "Reduce fertiliser through soil testing and precision agriculture",
      "Support regenerative farming that keeps nutrients in the soil",
    ],
  },
];

export function Solutions() {
  const [open, setOpen] = useState<string | null>("scarcity");
  return (
    <section className="relative w-full px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Go deeper</p>
        <h2 className="mt-4 text-4xl font-light text-white md:text-5xl">
          Solutions, <span className="italic text-primary">by problem</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm text-white/60">
          The crisis isn't one thing. Neither is the answer. Each of these has a next step — none of
          them need to wait for someone else to move first.
        </p>

        <div className="mt-12 flex flex-col gap-3">
          {problems.map((p) => {
            const isOpen = open === p.id;
            const accent =
              p.sdg === 6 ? "oklch(0.72 0.15 220)" : "oklch(0.65 0.14 195)";
            return (
              <div key={p.id} className="glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left transition hover:bg-white/5"
                >
                  <span
                    className="rounded-full px-2.5 py-1 font-mono text-[10px] tracking-widest"
                    style={{ backgroundColor: `${accent.replace(")", " / 0.15)")}`, color: accent }}
                  >
                    SDG {p.sdg}
                  </span>
                  <span className="flex-1 text-base font-light text-white md:text-lg">
                    {p.title}
                  </span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="h-4 w-4 text-white/60" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/5 px-6 py-5">
                        <p className="text-sm text-white/70">{p.problem}</p>
                        <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                          {p.solutions.map((s) => (
                            <li key={s} className="flex gap-3">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                                style={{ backgroundColor: accent }}
                              />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
