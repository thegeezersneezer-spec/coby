import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CustomCursor } from "./CustomCursor";
import { WaterGauge } from "./WaterGauge";
import { Scene } from "./Scene";

import { Ending } from "./Ending";
import { Underwater, DivePrompt } from "./Underwater";
import { StatTicker } from "./StatTicker";
import { Solutions } from "./Solutions";

const STORY_HEIGHT_VH = 700;


const chapters = [
  { at: 0.02, label: "The Hollow" },
  { at: 0.08, label: "The world, full" },
  { at: 0.18, label: "The dive" },
  { at: 0.35, label: "The current" },
  { at: 0.55, label: "Deeper" },
  { at: 0.72, label: "Evaporation" },
  { at: 0.82, label: "Cracked earth" },
  { at: 0.90, label: "Systems fail" },
  { at: 0.97, label: "Tomorrow" },
];

export function TidelessExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // White wash fades out over the first 3% of scroll
  const introWash = useTransform(scrollYProgress, [0, 0.03], [1, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.04, 0.1], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.1], [0, -40]);

  // Vignette to cracked orange near the end
  const vignette = useTransform(
    scrollYProgress,
    [0.7, 1],
    [
      "radial-gradient(circle at 50% 50%, transparent 40%, rgba(0,0,0,0.5) 100%)",
      "radial-gradient(circle at 50% 50%, transparent 20%, oklch(0.2 0.08 45 / 0.7) 100%)",
    ],
  );

  return (
    <>
      <CustomCursor progress={scrollYProgress} />
      <WaterGauge progress={scrollYProgress} />

      {/* Top nav — Utility link */}
      <nav className="pointer-events-auto fixed left-4 top-4 z-40 flex items-center gap-2">
        <a
          href="/utility"
          className="glass rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white/80 transition hover:text-white"
        >
          Utility →
        </a>
      </nav>


      {/* Chapter rail */}
      <div className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 md:block">
        <div className="glass flex flex-col gap-3 rounded-2xl px-3 py-4">
          {chapters.map((c, i) => (
            <ChapterDot key={i} at={c.at} label={c.label} progress={scrollYProgress} />
          ))}
        </div>
      </div>

      {/* The scroll container — 700vh gives room for the story */}
      <div ref={ref} className="relative" style={{ height: "700vh" }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Scene */}
          <div className="absolute inset-0">
            <Scene progress={scrollYProgress} />
          </div>

          {/* Underwater dive beat */}
          <Underwater progress={scrollYProgress} />

          {/* Vignette overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{ background: vignette }}
          />

          {/* White intro wash */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-white"
            style={{ opacity: introWash }}
          />


          {/* Title */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center"
            style={{ opacity: titleOpacity, y: titleY }}
          >
            <p className="text-[10px] uppercase tracking-[0.5em] text-white/50">
              A scroll story
            </p>
            <h1 className="mt-4 text-5xl font-light tracking-tight text-white md:text-7xl">
              The <span className="italic text-primary">Tideless</span> Hollow
            </h1>
            <p className="mx-auto mt-6 max-w-md text-sm text-white/60">
              Scroll gently. Watch the water leave.
            </p>
            <div className="mt-10 flex justify-center">
              <div className="h-10 w-6 rounded-full border border-white/30 p-1">
                <motion.div
                  className="mx-auto h-2 w-1 rounded-full bg-white/70"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </motion.div>




          {/* Dive interaction — click to descend */}
          <DivePrompt
            progress={scrollYProgress}
            totalHeightPx={
              typeof window === "undefined"
                ? 0
                : (window.innerHeight * STORY_HEIGHT_VH) / 100
            }
          />




        </div>
      </div>

      {/* Live stat ticker overlaying the story */}
      <StatTicker />

      {/* Ending — appears after the sticky scene */}
      <Ending />

      {/* Site plan sections */}
      <Solutions />

      <footer className="border-t border-white/5 px-6 py-10 text-center text-[11px] uppercase tracking-[0.3em] text-white/35">
        Coby is fiction. The drought isn't. — Tideless Hollow
      </footer>
    </>
  );
}

function ChapterDot({
  at,
  label,
  progress,
}: {
  at: number;
  label: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const scale = useTransform(progress, [at - 0.05, at, at + 0.05], [1, 1.8, 1]);
  const opacity = useTransform(progress, [at - 0.08, at, at + 0.08], [0.35, 1, 0.35]);
  return (
    <div className="flex items-center gap-2">
      <motion.div
        className="h-1.5 w-1.5 rounded-full bg-primary"
        style={{ scale, opacity }}
      />
      <motion.span
        className="whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-white/60"
        style={{ opacity }}
      >
        {label}
      </motion.span>
    </div>
  );
}
