import { motion } from "motion/react";
import { Droplets, Fish, ExternalLink } from "lucide-react";

const sdg6 = {
  n: 6,
  title: "Clean Water & Sanitation",
  color: "oklch(0.72 0.15 220)",
  icon: Droplets,
  actions: [
    "Harvest rainwater at home and in schools",
    "Reuse greywater for gardens and toilets",
    "Fund community wells and low-cost filtration",
    "Fix leaks — a dripping tap wastes 20L/day",
  ],
  href: "https://sdgs.un.org/goals/goal6",
};

const sdg14 = {
  n: 14,
  title: "Life Below Water",
  color: "oklch(0.65 0.14 195)",
  icon: Fish,
  actions: [
    "Cut single-use plastics from daily routines",
    "Support marine protected areas and reserves",
    "Choose sustainably sourced seafood (MSC label)",
    "Reduce fertilizer runoff — it kills coral and fish",
  ],
  href: "https://sdgs.un.org/goals/goal14",
};

export function Ending() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Chapter 08</p>
        <h2 className="mt-6 text-balance text-4xl font-light leading-tight text-white md:text-6xl">
          This isn't a simulation.
          <br />
          <span className="italic text-primary">It's tomorrow.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm text-white/60 md:text-base">
          By 2030, half the world could face severe water stress. Coby is fiction — the drought
          isn't.
        </p>
      </motion.div>

      <div className="mt-20 grid w-full max-w-5xl gap-6 md:grid-cols-2">
        {[sdg6, sdg14].map((sdg) => (
          <motion.div
            key={sdg.n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="glass-strong relative overflow-hidden rounded-3xl p-8"
          >
            <div
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
              style={{ backgroundColor: sdg.color, opacity: 0.25 }}
            />
            <div className="relative flex items-start justify-between">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ backgroundColor: sdg.color, color: "oklch(0.15 0.05 240)" }}
              >
                <sdg.icon className="h-7 w-7" />
              </div>
              <span
                className="font-mono text-5xl font-light"
                style={{ color: sdg.color, opacity: 0.5 }}
              >
                {String(sdg.n).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-light text-white">{sdg.title}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {sdg.actions.map((a) => (
                <li key={a} className="flex gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: sdg.color }}
                  />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <a
              href={sdg.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
            >
              UN SDG {sdg.n} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        ))}
      </div>

      <p className="mt-16 text-center text-xs uppercase tracking-[0.35em] text-white/30">
        The tide will come back — if we bring it back.
      </p>
    </div>
  );
}
