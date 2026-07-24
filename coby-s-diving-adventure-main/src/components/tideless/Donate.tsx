import { motion } from "motion/react";
import { ExternalLink, Heart } from "lucide-react";

const orgs = [
  {
    name: "charity: water",
    sdg: 6,
    mission: "100% of public donations fund clean water projects in 29 countries.",
    impact: "~$40 funds clean water access for one person (~1,100 L per $1).",
    href: "https://www.charitywater.org/",
  },
  {
    name: "Water.org",
    sdg: 6,
    mission: "Small, affordable loans that unlock safe water at home for families in poverty.",
    impact: "About $5 reaches one person with safe water and sanitation on average.",
    href: "https://water.org/donate/",
  },
  {
    name: "Ocean Conservancy",
    sdg: 14,
    mission: "Science-based advocacy tackling plastic, climate, and overfishing at policy level.",
    impact: "Over 380M pounds of trash removed via the International Coastal Cleanup.",
    href: "https://oceanconservancy.org/give-support/",
  },
  {
    name: "The Ocean Cleanup",
    sdg: 14,
    mission: "Engineering systems to extract plastic from oceans and intercept it in rivers.",
    impact: "Millions of kg of plastic removed from the Great Pacific Garbage Patch to date.",
    href: "https://theoceancleanup.com/donate/",
  },
];

export function Donate() {
  return (
    <section className="relative w-full px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Fund the fix</p>
        <h2 className="mt-4 text-4xl font-light text-white md:text-5xl">
          Four orgs doing the <span className="italic text-primary">actual work</span>.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-white/60">
          Money follows attention. We don't process donations — every button opens the org's own
          page. Give what you can, where it moves the needle for you.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {orgs.map((o) => {
            const accent = o.sdg === 6 ? "oklch(0.72 0.15 220)" : "oklch(0.65 0.14 195)";
            return (
              <motion.div
                key={o.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="glass relative flex flex-col overflow-hidden rounded-3xl p-6"
              >
                <div
                  className="absolute -right-14 -top-14 h-40 w-40 rounded-full blur-3xl"
                  style={{ backgroundColor: accent, opacity: 0.18 }}
                />
                <div className="relative flex items-center justify-between">
                  <h3 className="text-lg font-light text-white">{o.name}</h3>
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[10px] tracking-widest"
                    style={{ color: accent, backgroundColor: accent.replace(")", " / 0.12)") }}
                  >
                    SDG {o.sdg}
                  </span>
                </div>
                <p className="relative mt-3 text-sm text-white/70">{o.mission}</p>
                <p className="relative mt-3 border-l-2 border-white/10 pl-3 text-xs italic text-white/55">
                  {o.impact}
                </p>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full px-4 py-2 text-sm font-medium transition"
                  style={{ backgroundColor: accent, color: "oklch(0.15 0.05 240)" }}
                >
                  <Heart className="h-3.5 w-3.5" /> Donate
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
