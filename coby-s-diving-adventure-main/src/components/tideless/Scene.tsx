import { motion, useTransform, type MotionValue } from "motion/react";
import { Coby } from "./Coby";

export function Scene({ progress }: { progress: MotionValue<number> }) {
  // Water level (lake surface Y goes down as level drops) — drains as we dive in.
  const waterY = useTransform(progress, [0, 0.16], [180, 320]);
  const waterOpacity = useTransform(progress, [0, 0.14, 0.18], [1, 1, 0]);

  // Sky color shifts toward baked-desert warmth — completes by the time
  // the underwater overlay fades out around 0.82.
  const skyTop = useTransform(
    progress,
    [0, 0.65, 1],
    ["oklch(0.28 0.08 240)", "oklch(0.40 0.08 90)", "oklch(0.42 0.08 60)"],
  );
  const skyBottom = useTransform(
    progress,
    [0, 0.65, 1],
    ["oklch(0.5 0.14 220)", "oklch(0.55 0.14 60)", "oklch(0.55 0.14 45)"],
  );

  // Ground color to cracked clay — reveal completes just before underwater lifts.
  const groundColor = useTransform(
    progress,
    [0.60, 0.80],
    ["oklch(0.32 0.06 130)", "oklch(0.5 0.12 50)"],
  );

  // Plants wilt: opacity + droop
  const plantOpacity = useTransform(progress, [0.60, 0.78], [1, 0.12]);
  const plantDroop = useTransform(progress, [0.60, 0.78], [0, 20]);

  // Village fades — gone by the time we dive
  const villageOpacity = useTransform(progress, [0.08, 0.16], [1, 0]);

  // Mountains fade during the dive
  const mountainOpacity = useTransform(progress, [0.08, 0.16], [1, 0]);

  // Crack opacity ramps in just before we surface into the desert
  const crackOpacity = useTransform(progress, [0.66, 0.82], [0, 0.9]);


  return (
    <svg
      viewBox="0 0 800 400"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <motion.stop offset="0%" style={{ stopColor: skyTop }} />
          <motion.stop offset="100%" style={{ stopColor: skyBottom }} />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.7 0.14 215)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="oklch(0.35 0.1 245)" stopOpacity="1" />
        </linearGradient>
        <radialGradient id="moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="oklch(0.95 0.03 220)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="oklch(0.95 0.03 220)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="800" height="400" fill="url(#sky)" />

      {/* Moon / sun */}
      <circle cx="640" cy="70" r="50" fill="url(#moon)" />
      <circle cx="640" cy="70" r="22" fill="oklch(0.95 0.03 220)" opacity="0.85" />

      {/* Distant mountains — fade out during the dive */}
      <motion.g style={{ opacity: mountainOpacity }}>
        <path
          d="M0 210 L120 150 L220 190 L340 130 L460 200 L580 160 L720 200 L800 180 L800 260 L0 260 Z"
          fill="oklch(0.22 0.05 240)"
          opacity="0.85"
        />
        <path
          d="M0 240 L100 200 L240 230 L380 190 L520 240 L660 210 L800 240 L800 280 L0 280 Z"
          fill="oklch(0.18 0.05 240)"
        />
      </motion.g>


      {/* Village (huts) */}
      <motion.g style={{ opacity: villageOpacity }}>
        {[
          { x: 80, s: 1 },
          { x: 130, s: 0.8 },
          { x: 175, s: 0.9 },
          { x: 220, s: 0.7 },
        ].map((h, i) => (
          <g key={i} transform={`translate(${h.x} 240) scale(${h.s})`}>
            <rect x="-14" y="-14" width="28" height="16" fill="oklch(0.35 0.05 60)" />
            <polygon points="-18,-14 0,-26 18,-14" fill="oklch(0.28 0.06 40)" />
            <rect x="-4" y="-8" width="8" height="10" fill="oklch(0.72 0.15 60)" opacity="0.7" />
          </g>
        ))}
      </motion.g>

      {/* Water */}
      <motion.g style={{ opacity: waterOpacity }}>
        <motion.rect
          x="0"
          width="800"
          height="200"
          fill="url(#water)"
          style={{ y: waterY }}
        />
        {/* ripples */}
        <motion.g style={{ y: waterY }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.ellipse
              key={i}
              cx={120 + i * 110}
              cy={10 + (i % 2) * 6}
              rx="30"
              ry="1.6"
              fill="oklch(0.95 0.02 220)"
              opacity="0.35"
              animate={{ rx: [30, 42, 30], opacity: [0.35, 0.1, 0.35] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.g>
      </motion.g>

      {/* Ground / cracked land */}
      <motion.rect x="0" y="260" width="800" height="140" style={{ fill: groundColor }} />
      <motion.g style={{ opacity: crackOpacity }} stroke="oklch(0.2 0.03 40)" strokeWidth="0.8" fill="none">
        <path d="M20 300 L80 290 L140 310 L200 295 L280 315 L360 300 L440 320 L520 305 L620 325 L720 310 L790 320" />
        <path d="M60 340 L110 325 L180 345 L260 330 L340 355 L420 335 L500 360 L600 340 L700 360 L790 350" />
        <path d="M100 300 L110 340 M240 300 L250 350 M380 300 L370 355 M500 300 L510 360 M640 300 L650 360" />
      </motion.g>

      {/* Plants (foreground grass tufts) */}
      <motion.g style={{ opacity: plantOpacity, y: plantDroop }}>
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 40 + i * 55;
          return (
            <g key={i} transform={`translate(${x} 268)`}>
              <path
                d="M0 0 Q -4 -10 -6 -18 M0 0 Q 0 -14 -1 -22 M0 0 Q 4 -10 6 -18"
                stroke="oklch(0.55 0.14 145)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          );
        })}
        {/* two small trees */}
        {[300, 560].map((tx, i) => (
          <g key={i} transform={`translate(${tx} 260)`}>
            <line x1="0" y1="0" x2="0" y2="-30" stroke="oklch(0.35 0.06 40)" strokeWidth="3" />
            <circle cx="0" cy="-38" r="14" fill="oklch(0.5 0.14 145)" />
          </g>
        ))}
      </motion.g>

      {/* Coby stick figure — starts near village, walks right */}
      <g transform="translate(260 258)">
        <Coby progress={progress} />
      </g>

      {/* Tiny shrinking puddle far right */}
      <motion.ellipse
        cx="700"
        cy="272"
        rx="30"
        ry="4"
        fill="oklch(0.7 0.14 215)"
        style={{
          opacity: useTransform(progress, [0.80, 0.98], [0.9, 0]),
        }}
      />
    </svg>
  );
}
