import { useEffect, useRef, useState } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

/**
 * Underwater dive beat (~0.10 – 0.24 of scroll).
 * 0.10–0.14: Coby dives in from the surface
 * 0.14–0.18: swim through pollution — bottles, bags, six-pack rings
 * 0.18–0.24: the water evaporates around him, debris settles on cracked ground,
 *            handing off to the desert Scene beneath.
 */
export function Underwater({ progress }: { progress: MotionValue<number> }) {
  // Long underwater beat — visible 0.14 → 0.82, dominant chunk of the story.
  const opacity = useTransform(progress, [0.12, 0.16, 0.78, 0.84], [0, 1, 1, 0]);

  // Evaporation phase (0.62 → 0.78): water level drops away, air replaces water
  const waterSurfaceY = useTransform(progress, [0.62, 0.78], [-40, 360]);
  const waterFade = useTransform(progress, [0.66, 0.78], [1, 0]);
  const airWarmth = useTransform(progress, [0.62, 0.78], [0, 0.95]);
  const heatShimmerOpacity = useTransform(progress, [0.68, 0.80], [0, 0.9]);

  // Coby drops in quickly and stays roughly centred, drifting right.
  const cobyY = useTransform(
    progress,
    [0.14, 0.18, 0.60, 0.74, 0.82],
    [-180, 0, 0, 40, 120],
  );
  const cobyX = useTransform(progress, [0.14, 0.18, 0.55, 0.82], [-60, 0, 80, 180]);
  const cobyTilt = useTransform(
    progress,
    [0.14, 0.18, 0.60, 0.74],
    [-45, 0, 0, 20],
  );

  // Fish drifts across the middle of the frame, slowly moving right.
  // Fish stays roughly centred, with a gentle sway so it looks like it's swimming.
  const fishX = useTransform(progress, [0.16, 0.40, 0.64, 0.80], [-20, 20, -15, 25]);
  const fishBob = useTransform(progress, [0.16, 0.40, 0.64, 0.80], [-6, 8, -4, 10]);

  const bagX = useTransform(progress, [0.16, 0.80], [180, -160]);
  const bagY = useTransform(progress, [0.16, 0.80], [-20, 30]);
  const bottle1Y = useTransform(progress, [0.16, 0.80], [-40, 60]);
  const bottle2Y = useTransform(progress, [0.16, 0.80], [10, 65]);


  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ opacity }}
      aria-hidden
    >
      <svg
        viewBox="0 0 800 400"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="uw-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.10 195)" />
            <stop offset="100%" stopColor="oklch(0.18 0.07 220)" />
          </linearGradient>
          <linearGradient id="uw-air" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.14 60)" />
            <stop offset="100%" stopColor="oklch(0.42 0.12 45)" />
          </linearGradient>
          <radialGradient id="uw-caustic" cx="0.5" cy="0" r="0.7">
            <stop offset="0%" stopColor="oklch(0.95 0.08 200)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="oklch(0.95 0.08 200)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Dry air baked in behind — revealed as water drains */}
        <motion.rect
          x="0"
          y="0"
          width="800"
          height="400"
          fill="url(#uw-air)"
          style={{ opacity: airWarmth }}
        />

        {/* Water body — surface Y drops away during evaporation */}
        <motion.g style={{ opacity: waterFade }}>
          <motion.rect
            x="0"
            width="800"
            height="500"
            fill="url(#uw-water)"
            style={{ y: waterSurfaceY }}
          />
          {/* Caustic ripples on the surface */}
          <motion.g style={{ y: waterSurfaceY }}>
            <ellipse cx="400" cy="0" rx="500" ry="90" fill="url(#uw-caustic)" />
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.ellipse
                key={i}
                cx={140 + i * 130}
                cy={4}
                rx="60"
                ry="2"
                fill="oklch(0.95 0.02 220)"
                opacity="0.35"
                animate={{ rx: [60, 90, 60], opacity: [0.35, 0.1, 0.35] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </motion.g>

          {/* Bubbles rising */}
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 40 + i * 44;
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={380}
                r={1.2 + (i % 4) * 0.9}
                fill="oklch(0.95 0.03 200)"
                opacity="0.6"
                animate={{ cy: [380, -20], opacity: [0.6, 0] }}
                transition={{
                  duration: 4.5 + (i % 4) * 1.2,
                  repeat: Infinity,
                  delay: i * 0.28,
                  ease: "easeOut",
                }}
              />
            );
          })}

          {/* Fish drifting past — trailing a six-pack ring. Centred and moving. */}
          <motion.g style={{ x: fishX, y: fishBob }} transform="translate(400 200)">
            <motion.g
              animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse rx="20" ry="9" fill="oklch(0.72 0.08 200)" opacity="0.95" />
              <polygon points="-20,0 -32,-9 -32,9" fill="oklch(0.6 0.06 200)" opacity="0.9" />
              <motion.polygon
                points="0,-9 4,-16 8,-9"
                fill="oklch(0.65 0.07 200)"
                opacity="0.85"
                animate={{ rotate: [-8, 8, -8] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "4px -9px" }}
              />
              <circle cx="12" cy="-2" r="1.8" fill="oklch(0.12 0.02 220)" />
              <circle cx="12.6" cy="-2.5" r="0.6" fill="oklch(0.98 0.01 220)" />
              {/* six-pack ring stuck around body */}
              <g stroke="oklch(0.92 0.02 220)" strokeWidth="0.8" fill="none" opacity="0.9">
                <ellipse cx="-5" cy="0" rx="5" ry="10" />
                <ellipse cx="5" cy="0" rx="5" ry="10" />
              </g>
            </motion.g>
          </motion.g>

          {/* Plastic bag drifting */}
          <motion.g style={{ x: bagX, y: bagY }} transform="translate(500 140)" opacity="0.75">
            <motion.path
              d="M-18 -12 Q -22 2 -18 18 Q 0 22 18 18 Q 22 2 18 -12 Q 10 -18 -18 -12 Z"
              fill="oklch(0.9 0.02 220)"
              fillOpacity="0.35"
              stroke="oklch(0.95 0.02 220)"
              strokeOpacity="0.7"
              strokeWidth="0.7"
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "0px 0px" }}
            />
            <path d="M-8 -12 L-8 -18 M8 -12 L8 -18" stroke="oklch(0.95 0.02 220)" strokeWidth="0.7" />
          </motion.g>

          {/* Plastic bottles — one drifting, one settled */}
          <motion.g style={{ y: bottle1Y }} transform="translate(300 260)">
            <Bottle rotation={18} />
          </motion.g>
          <motion.g style={{ y: bottle2Y }} transform="translate(600 280)">
            <Bottle rotation={-30} />
          </motion.g>
          <g transform="translate(80 350)">
            <Bottle rotation={90} />
          </g>

          {/* Another bag near bottom */}
          <g transform="translate(680 355)" opacity="0.6">
            <path
              d="M-12 -8 Q -16 2 -12 12 Q 0 14 12 12 Q 16 2 12 -8 Q 6 -12 -12 -8 Z"
              fill="oklch(0.9 0.02 220)"
              fillOpacity="0.3"
              stroke="oklch(0.9 0.02 220)"
              strokeOpacity="0.55"
              strokeWidth="0.6"
            />
          </g>

          {/* Discolored coral */}
          <g transform="translate(140 340)" opacity="0.85">
            <path
              d="M0 0 Q -6 -20 -2 -34 Q 2 -20 4 -8"
              stroke="oklch(0.55 0.1 100)"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M10 0 Q 14 -18 8 -30"
              stroke="oklch(0.5 0.09 90)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </motion.g>

        {/* Cracked lakebed peeking through as water leaves */}
        <motion.g style={{ opacity: airWarmth }}>
          <rect x="0" y="300" width="800" height="100" fill="oklch(0.5 0.12 45)" />
          <g stroke="oklch(0.22 0.05 40)" strokeWidth="0.9" fill="none" opacity="0.85">
            <path d="M20 330 L90 320 L150 340 L220 325 L300 345 L380 328 L460 348 L540 332 L620 350 L700 335 L790 348" />
            <path d="M60 370 L120 355 L200 375 L280 360 L360 380 L440 362 L520 385 L600 366 L700 385 L790 372" />
            <path d="M120 330 L130 370 M260 330 L270 380 M400 330 L390 385 M520 330 L530 388" />
          </g>
        </motion.g>

        {/* Heat shimmer as water evaporates */}
        <motion.g style={{ opacity: heatShimmerOpacity }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.line
              key={i}
              x1={80 + i * 90}
              y1={300}
              x2={80 + i * 90}
              y2={200}
              stroke="oklch(0.95 0.05 60)"
              strokeOpacity="0.25"
              strokeWidth="1.2"
              animate={{ x1: [80 + i * 90 - 2, 80 + i * 90 + 2, 80 + i * 90 - 2] }}
              transition={{ duration: 1.4 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.g>

        {/* Coby diving / swimming */}
        <motion.g style={{ x: cobyX, y: cobyY }} transform="translate(380 200)">
          <motion.g style={{ rotate: cobyTilt }}>
            <SwimCoby />
          </motion.g>
        </motion.g>
      </svg>

      {/* Caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-24 flex flex-col items-center gap-3 px-6 text-center">
        <p className="glass max-w-md rounded-2xl px-5 py-3 text-xs text-white/85 md:text-sm">
          From the shore, the lake still looks full. Underneath — a fish drifts past, slower than it
          should, trailing something that was never part of a fish.
        </p>
        <p className="rounded-full bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/70">
          Plastic doesn't dissolve. It just breaks smaller.
        </p>
      </div>
    </motion.div>
  );
}

function Bottle({ rotation = 0 }: { rotation?: number }) {
  return (
    <g transform={`rotate(${rotation})`} opacity="0.85">
      {/* body */}
      <rect x="-4" y="-2" width="8" height="18" rx="1.4" fill="oklch(0.9 0.02 200)" fillOpacity="0.25" stroke="oklch(0.95 0.02 220)" strokeOpacity="0.75" strokeWidth="0.6" />
      {/* neck */}
      <rect x="-2" y="-6" width="4" height="4" fill="oklch(0.9 0.02 200)" fillOpacity="0.3" stroke="oklch(0.95 0.02 220)" strokeOpacity="0.75" strokeWidth="0.5" />
      {/* cap */}
      <rect x="-2.4" y="-8" width="4.8" height="2" fill="oklch(0.6 0.14 30)" />
      {/* label */}
      <rect x="-4" y="4" width="8" height="4" fill="oklch(0.6 0.14 200)" opacity="0.7" />
    </g>
  );
}

function SwimCoby() {
  // Horizontal swim posture. transformBox: view-box keeps limb pivots in the
  // parent SVG coord system so hands/feet stay attached to shoulders/hips.
  const joint = { transformBox: "view-box" as const };
  return (
    <g stroke="oklch(0.96 0.02 210)" strokeWidth="2.2" fill="none" strokeLinecap="round">
      {/* head (forward on the +x side) */}
      <circle cx="18" cy="0" r="6" fill="oklch(0.22 0.05 220)" fillOpacity="0.4" />
      {/* torso along X */}
      <line x1="12" y1="0" x2="-14" y2="0" strokeWidth="2.4" />
      {/* arms extended forward */}
      <motion.line
        x1="12"
        y1="0"
        x2="30"
        y2="-2"
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ ...joint, transformOrigin: "12px 0px" }}
      />
      <motion.line
        x1="12"
        y1="0"
        x2="30"
        y2="2"
        animate={{ rotate: [3, -3, 3] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ ...joint, transformOrigin: "12px 0px" }}
      />
      {/* flutter kick legs */}
      <motion.line
        x1="-14"
        y1="0"
        x2="-26"
        y2="-3"
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
        style={{ ...joint, transformOrigin: "-14px 0px" }}
      />
      <motion.line
        x1="-14"
        y1="0"
        x2="-26"
        y2="3"
        animate={{ rotate: [10, -10, 10] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
        style={{ ...joint, transformOrigin: "-14px 0px" }}
      />
      {/* bubble stream from mouth */}
      <motion.g
        animate={{ opacity: [0.9, 0.2, 0.9] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <circle cx="26" cy="-4" r="1.4" fill="oklch(0.95 0.02 200)" opacity="0.75" />
        <circle cx="30" cy="-8" r="1" fill="oklch(0.95 0.02 200)" opacity="0.6" />
        <circle cx="34" cy="-12" r="0.7" fill="oklch(0.95 0.02 200)" opacity="0.45" />
      </motion.g>
    </g>
  );
}


/**
 * Simple in-scene "Dive" prompt that scrolls the viewer into the underwater beat.
 * Rendered by TidelessExperience above the sticky Scene.
 */
export function DivePrompt({
  progress,
  totalHeightPx,
}: {
  progress: MotionValue<number>;
  totalHeightPx: number;
}) {
  const [visible, setVisible] = useState(false);
  const opacity = useTransform(progress, [0.04, 0.07, 0.13, 0.16], [0, 1, 1, 0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = opacity.on("change", (v) => setVisible(v > 0.05));
    return () => unsub();
  }, [opacity]);

  const dive = () => {
    // scroll into the middle of the underwater swim
    window.scrollTo({ top: totalHeightPx * 0.30, behavior: "smooth" });
  };

  return (
    <motion.div
      ref={ref}
      className="absolute inset-x-0 bottom-24 z-30 flex justify-center"
      style={{ opacity, pointerEvents: visible ? "auto" : "none" }}
    >
      <button
        onClick={dive}
        className="glass group flex items-center gap-3 rounded-full px-5 py-3 text-xs uppercase tracking-[0.3em] text-white/90 transition hover:text-white"
      >
        <motion.span
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          ↓
        </motion.span>
        Dive in with Coby
      </button>
    </motion.div>
  );
}
