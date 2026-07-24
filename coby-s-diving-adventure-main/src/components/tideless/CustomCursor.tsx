import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";

export function CustomCursor({ progress }: { progress: MotionValue<number> }) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.body.classList.add("hide-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.body.classList.remove("hide-cursor");
    };
  }, [x, y, visible]);

  const crackOpacity = useTransform(progress, [0.65, 0.9], [0, 1]);
  const ringColor = useTransform(
    progress,
    [0, 0.7, 1],
    ["oklch(0.72 0.15 220)", "oklch(0.72 0.15 220)", "oklch(0.55 0.12 45)"],
  );
  const dotScale = useTransform(progress, [0, 1], [1, 0.6]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <div style={{ transform: "translate(-50%, -50%)" }}>
        <motion.div
          className="relative h-9 w-9 rounded-full"
          style={{ borderWidth: 1.5, borderStyle: "solid", borderColor: ringColor }}
        >
          <motion.svg
            viewBox="0 0 40 40"
            className="absolute inset-0 h-full w-full"
            style={{ opacity: crackOpacity }}
          >
            <g stroke="oklch(0.55 0.12 45)" strokeWidth="0.8" fill="none" strokeLinecap="round">
              <path d="M20 4 L18 12 L22 18 L17 24 L21 30 L19 36" />
              <path d="M4 20 L12 18 L16 22 L22 19 L28 23 L36 20" />
              <path d="M8 8 L14 14 M32 8 L26 14 M8 32 L14 26 M32 32 L26 26" />
            </g>
          </motion.svg>
        </motion.div>
        <motion.div
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: ringColor, scale: dotScale }}
        />
      </div>
    </motion.div>
  );
}
