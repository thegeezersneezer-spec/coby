import { motion, useTransform, type MotionValue } from "motion/react";

/**
 * Coby — static stick figure. No walk cycle; he just stands until he dives
 * into the water (the dive is handled by the Underwater scene).
 */
export function Coby({ progress }: { progress: MotionValue<number> }) {
  const slump = useTransform(progress, [0, 0.6, 1], [0, 3, 10]);
  const bodyColor = useTransform(
    progress,
    [0, 0.7, 1],
    ["oklch(0.96 0.01 220)", "oklch(0.85 0.06 200)", "oklch(0.65 0.12 45)"],
  );
  const sweatOpacity = useTransform(progress, [0.4, 0.7, 1], [0, 1, 0.3]);

  return (
    <motion.g style={{ y: slump }}>
      <motion.g style={{ stroke: bodyColor, fill: bodyColor }}>
        {/* head */}
        <circle cx="0" cy="-38" r="8" fill="none" strokeWidth="2.2" />
        {/* torso */}
        <line x1="0" y1="-30" x2="0" y2="-6" strokeWidth="2.2" strokeLinecap="round" />
        {/* arms */}
        <line x1="0" y1="-22" x2="-9" y2="-8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="0" y1="-22" x2="9" y2="-8" strokeWidth="2.2" strokeLinecap="round" />
        {/* legs */}
        <line x1="0" y1="-6" x2="-6" y2="10" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="0" y1="-6" x2="6" y2="10" strokeWidth="2.2" strokeLinecap="round" />
      </motion.g>

      {/* sweat drop */}
      <motion.circle
        cx="8"
        cy="-40"
        r="1.6"
        fill="oklch(0.78 0.14 210)"
        style={{ opacity: sweatOpacity }}
        animate={{ cy: [-40, -34, -40] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeIn" }}
      />
      <text
        x="0"
        y="26"
        textAnchor="middle"
        fontSize="7"
        fill="oklch(0.85 0.02 220)"
        style={{ letterSpacing: 2 }}
      >
        COBY
      </text>
    </motion.g>
  );
}
