import { motion, useTransform, type MotionValue } from "motion/react";

export function WaterGauge({ progress }: { progress: MotionValue<number> }) {
  const fillHeight = useTransform(progress, [0, 1], ["100%", "4%"]);
  const percentText = useTransform(progress, (v) => `${Math.max(0, Math.round((1 - v) * 100))}%`);
  const hue = useTransform(progress, [0, 0.8, 1], [220, 200, 55]);
  const fillColor = useTransform(
    hue,
    (h) => `oklch(0.65 0.14 ${h})`,
  );

  return (
    <div className="pointer-events-none fixed left-4 top-1/2 z-40 -translate-y-1/2 md:left-8">
      <div className="glass flex flex-col items-center gap-3 rounded-full px-3 py-4">
        <div className="relative h-64 w-4 overflow-hidden rounded-full bg-black/40">
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-full"
            style={{ height: fillHeight, backgroundColor: fillColor }}
          >
            <div className="absolute -top-1 left-0 right-0 h-2 rounded-full bg-white/30 blur-[2px]" />
          </motion.div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="absolute left-0 right-0 h-px bg-white/15"
              style={{ top: `${(i + 1) * 16}%` }}
            />
          ))}
        </div>
        <motion.span className="text-[10px] font-mono tracking-widest text-white/70">
          {percentText}
        </motion.span>
        <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">Water</span>
      </div>
    </div>
  );
}
