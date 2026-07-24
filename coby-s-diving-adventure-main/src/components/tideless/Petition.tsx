import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export function Petition() {
  return (
    <section className="relative w-full px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Sign</p>
        <h2 className="mt-4 text-4xl font-light text-white md:text-5xl">
          Add your name to something <span className="italic text-primary">real</span>.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-white/60">
          We're not collecting your details here — these are live petitions run by organisations
          already fighting for SDG 6 and SDG 14. Your signature counts on their tally, not ours.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            {
              org: "Ocean Conservancy",
              sdg: 14,
              title: "Sign the pledge to Skip the Straw",
              desc: "Join millions committing to cut single-use plastic and keep it out of the ocean.",
              href: "https://oceanconservancy.org/take-action/",
            },
            {
              org: "Water.org",
              sdg: 6,
              title: "Stand with Water.org",
              desc: "Urge world leaders to treat safe water and sanitation as a human right, not a privilege.",
              href: "https://water.org/take-action/",
            },
          ].map((p) => (
            <motion.a
              key={p.org}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="glass-strong group flex flex-col rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                  {p.org}
                </span>
                <span
                  className="font-mono text-[10px]"
                  style={{
                    color:
                      p.sdg === 6 ? "oklch(0.72 0.15 220)" : "oklch(0.65 0.14 195)",
                  }}
                >
                  SDG {p.sdg}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-light text-white">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-white/65">{p.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary/90 transition group-hover:text-primary">
                Add my name <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
