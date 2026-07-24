import { motion, useTransform, type MotionValue } from "motion/react";
import { Droplet, Sprout, Waves } from "lucide-react";

const actions = [
  { icon: Droplet, label: "Drink" },
  { icon: Waves, label: "Wash" },
  { icon: Sprout, label: "Grow" },
];

export function DeadButtons({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.82, 0.90, 0.99], [0, 1, 0.7]);

  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-6"
      style={{ opacity }}
    >
      <p className="glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-white/70">
        Systems failing
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {actions.map((a) => (
          <div
            key={a.label}
            className="glass relative flex items-center gap-2 rounded-2xl px-5 py-3 text-sm text-white/50"
          >
            <span className="absolute inset-0 rounded-2xl border border-white/5" />
            <a.icon className="h-4 w-4 opacity-60" />
            <span className="line-through decoration-white/30">{a.label}</span>
          </div>
        ))}
      </div>
      <p className="glass-strong rounded-full px-4 py-2 text-xs" style={{ color: "var(--color-drought)" }}>
        Not enough water.
      </p>
    </motion.div>
  );
}
