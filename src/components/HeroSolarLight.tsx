import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";
import { Zap } from "lucide-react";
import { useContactDrawer } from "./ContactDrawer";

interface HeroSolarLightProps {
  isReady?: boolean;
}

function BatteryChargingHUD({ progress }: { progress: MotionValue<number> }) {
  // Pure Framer Motion transform - ZERO React state re-renders during scroll!
  const fillWidth = useTransform(progress, [0, 1], ["55%", "100%"]);
  const boltColor = useTransform(progress, [0, 0.95, 1], ["#ffffff", "#ffffff", "#fcd34d"]);

  return (
    <div className="relative flex items-center select-none filter drop-shadow-[0_8px_20px_rgba(0,0,0,0.85)]">
      {/* Bold Battery Shell */}
      <div className="w-14 sm:w-20 md:w-24 h-7 sm:h-9 md:h-11 rounded-lg sm:rounded-xl border-2 border-emerald-400/90 p-[3px] sm:p-1 flex items-center bg-black/80 backdrop-blur-md relative overflow-hidden shadow-[0_0_24px_rgba(16,185,129,0.45)]">
        {/* Animated Green Charge Fill */}
        <motion.div
          style={{ width: fillWidth }}
          className="h-full rounded-[4px] sm:rounded-md bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 shadow-[0_0_16px_#10B981] will-change-[width]"
        />
        {/* Pulsing Lightning Bolt Inside Battery */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div style={{ color: boltColor }} className="animate-pulse">
            <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 drop-shadow-lg" />
          </motion.div>
        </div>
      </div>
      {/* Battery Positive Terminal Tip */}
      <div className="w-1 sm:w-1.5 h-3.5 sm:h-4.5 md:h-5 rounded-r-md bg-emerald-400/90 ml-[2px] shadow-[0_0_8px_#10b981]" />
    </div>
  );
}

export function HeroSolarLight({ isReady = true }: HeroSolarLightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openDrawer } = useContactDrawer();

  // Scroll Progress (0 -> 1 over the hero container)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Buttery-smooth spring tuned for mobile touch momentum and desktop scroll wheel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.15,
    restDelta: 0.001,
  });

  // Smooth, gradual progression over the hero scroll runway
  const p = useTransform(smoothProgress, [0, 0.58], [0, 1]);

  // Pure GPU-composited opacity transforms - ZERO React state re-renders during scroll!
  const daySkyOpacity = useTransform(p, [0, 0.42], [1, 0]);
  const duskSkyOpacity = useTransform(p, [0.08, 0.38, 0.72], [0, 1, 0]);
  const nightSkyOpacity = useTransform(p, [0.28, 0.68], [0, 1]);
  const starsOpacity = useTransform(p, [0.35, 0.75], [0, 0.95]);

  // Locked Celestial Orb (Seamless Sun-to-Moon morph in place)
  const sunOpacity = useTransform(p, [0, 0.48], [1, 0]);
  const moonOpacity = useTransform(p, [0.2, 0.65], [0, 1]);
  const moonAuraOpacity = useTransform(p, [0.28, 0.72], [0, 1]);


  // Ground silhouette cross-fades
  const dayGroundOpacity = useTransform(p, [0, 0.42], [1, 0]);
  const nightGroundOpacity = useTransform(p, [0.25, 0.62], [0, 1]);

  // Subtle Single-Source Luminaire Night Illumination
  const luminaireNightGlow = useTransform(p, [0.36, 0.65], [0, 1]);


  return (
    <div
      ref={containerRef}
      id="hero"
      className="relative w-full h-[220vh] sm:h-[220vh] md:h-[240vh] bg-[#071538] touch-pan-y"
    >
      {/* Sticky Fullscreen Cinematic Hero Stage */}
      <div className="sticky top-0 h-[100svh] sm:h-[100dvh] w-full overflow-hidden flex flex-col justify-center select-none bg-[#071538] transform-gpu">

        {/* ============================================================ 3 GPU-ACCELERATED SKY LAYERS (0 REFLOWS / 120FPS MOBILE PERFORMANCE) */}

        {/* Layer 1: Radiant Azure Day Sky */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-[opacity]"
          style={{
            opacity: daySkyOpacity,
            background: "linear-gradient(180deg, #0082c3 0%, #0098db 38%, #3bb8ed 72%, #82d7fa 100%)",
          }}
        />

        {/* Layer 2: Golden Sunset & Twilight Sky */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-[opacity]"
          style={{
            opacity: duskSkyOpacity,
            background: "linear-gradient(180deg, #1f1b4b 0%, #7c2d58 40%, #e06c3a 75%, #fbb040 100%)",
          }}
        />

        {/* Layer 3: Deep Midnight Blue Starry Sky */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-[opacity]"
          style={{
            opacity: nightSkyOpacity,
            background: "linear-gradient(180deg, #061438 0%, #0d2763 45%, #163d8a 82%, #1d4a9e 100%)",
          }}
        />

        {/* Shimmering Night Stars Field */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-[opacity]"
          style={{ opacity: starsOpacity }}
        >
          {/* Lightweight repeat star pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_20px_30px,#fff,rgba(0,0,0,0)),radial-gradient(1.5px_1.5px_at_80px_120px,#ffffff,rgba(0,0,0,0)),radial-gradient(1px_1px_at_160px_60px,#ffd599,rgba(0,0,0,0)),radial-gradient(2px_2px_at_240px_180px,#ffffff,rgba(0,0,0,0)),radial-gradient(1.5px_1.5px_at_320px_90px,#a5c4ff,rgba(0,0,0,0)),radial-gradient(1px_1px_at_420px_220px,#ffffff,rgba(0,0,0,0)),radial-gradient(2px_2px_at_560px_80px,#ffffff,rgba(0,0,0,0)),radial-gradient(1px_1px_at_680px_260px,#ffd599,rgba(0,0,0,0)),radial-gradient(1.5px_1.5px_at_800px_140px,#ffffff,rgba(0,0,0,0)),radial-gradient(1px_1px_at_950px_70px,#a5c4ff,rgba(0,0,0,0)),radial-gradient(2px_2px_at_1100px_210px,#ffffff,rgba(0,0,0,0))] bg-repeat bg-[size:360px_360px] opacity-80" />
        </motion.div>

        {/* Realistic Multi-Layered Volumetric Clouds & Drifting Birds (fades out with the day sky) */}
        <motion.div
          className="absolute inset-0 z-[3] pointer-events-none will-change-[opacity] overflow-hidden"
          style={{ opacity: daySkyOpacity }}
          aria-hidden="true"
        >
          {[
            // 0: Tall left-peaked billowing cumulus
            {
              top: "14%", w: 185, h: 74, dur: 90, delay: -20, o: 0.88, blur: "blur-[1.5px]",
              base: { left: "10%", right: "14%", bottom: "10%", h: "36%" },
              puffs: [
                { left: "6%", top: "36%", w: "34%", h: "52%", hi: "42% 32%" },
                { left: "20%", top: "4%", w: "44%", h: "82%", hi: "38% 28%" },
                { left: "50%", top: "24%", w: "34%", h: "62%", hi: "44% 34%" },
                { left: "70%", top: "44%", w: "24%", h: "42%", hi: "46% 36%" },
              ],
            },
            // 1: Compact twin-lobe puffball
            {
              top: "27%", w: 92, h: 38, dur: 125, delay: -70, o: 0.68, blur: "blur-[1.5px]",
              base: { left: "14%", right: "14%", bottom: "12%", h: "34%" },
              puffs: [
                { left: "8%", top: "22%", w: "48%", h: "66%", hi: "40% 30%" },
                { left: "44%", top: "10%", w: "46%", h: "76%", hi: "44% 32%" },
              ],
            },
            // 2: High wispy cirrus streak (thin, diagonal wind-swept)
            {
              top: "8%", w: 110, h: 22, dur: 145, delay: -110, o: 0.52, blur: "blur-[2.5px]",
              base: { left: "4%", right: "6%", bottom: "20%", h: "32%" },
              puffs: [
                { left: "0%", top: "38%", w: "38%", h: "44%", hi: "50% 40%" },
                { left: "26%", top: "18%", w: "52%", h: "56%", hi: "45% 35%" },
                { left: "60%", top: "8%", w: "40%", h: "48%", hi: "48% 36%" },
              ],
            },
            // 3: Grand multi-dome fair-weather cumulus (tall right-center tower)
            {
              top: "4%", w: 255, h: 92, dur: 108, delay: -50, o: 0.86, blur: "blur-[1.5px]",
              base: { left: "10%", right: "10%", bottom: "8%", h: "38%" },
              puffs: [
                { left: "4%", top: "42%", w: "26%", h: "46%", hi: "42% 34%" },
                { left: "18%", top: "22%", w: "30%", h: "64%", hi: "40% 30%" },
                { left: "38%", top: "2%", w: "36%", h: "86%", hi: "38% 26%" },
                { left: "62%", top: "18%", w: "28%", h: "68%", hi: "44% 32%" },
                { left: "78%", top: "40%", w: "20%", h: "46%", hi: "48% 36%" },
              ],
            },
            // 4: Split-cluster cloudlets (two drifting puffs connected by thin vapor)
            {
              top: "33%", w: 148, h: 44, dur: 100, delay: -5, o: 0.64, blur: "blur-[2px]",
              base: { left: "12%", right: "18%", bottom: "14%", h: "24%" },
              puffs: [
                { left: "2%", top: "14%", w: "40%", h: "72%", hi: "40% 30%" },
                { left: "26%", top: "36%", w: "26%", h: "48%", hi: "44% 36%" },
                { left: "58%", top: "20%", w: "36%", h: "66%", hi: "42% 32%" },
              ],
            },
            // 5: Asymmetric trailing tuft (steep front, wispy tail)
            {
              top: "20%", w: 86, h: 32, dur: 155, delay: -90, o: 0.54, blur: "blur-[2px]",
              base: { left: "8%", right: "12%", bottom: "12%", h: "34%" },
              puffs: [
                { left: "2%", top: "42%", w: "36%", h: "44%", hi: "46% 36%" },
                { left: "28%", top: "16%", w: "44%", h: "70%", hi: "40% 30%" },
                { left: "56%", top: "6%", w: "38%", h: "80%", hi: "38% 28%" },
              ],
            },
            // 6: Long flat-bottomed stratocumulus ribbon
            {
              top: "39%", w: 230, h: 52, dur: 130, delay: -35, o: 0.56, blur: "blur-[2px]",
              base: { left: "6%", right: "6%", bottom: "10%", h: "40%" },
              puffs: [
                { left: "4%", top: "34%", w: "28%", h: "54%", hi: "45% 36%" },
                { left: "24%", top: "14%", w: "32%", h: "72%", hi: "42% 32%" },
                { left: "48%", top: "22%", w: "28%", h: "64%", hi: "44% 34%" },
                { left: "70%", top: "32%", w: "26%", h: "54%", hi: "46% 36%" },
              ],
            },
            // 7: Sculpted 3-peak asymmetric cloud
            {
              top: "11%", w: 124, h: 50, dur: 96, delay: -80, o: 0.74, blur: "blur-[1.5px]",
              base: { left: "12%", right: "14%", bottom: "10%", h: "36%" },
              puffs: [
                { left: "6%", top: "28%", w: "34%", h: "60%", hi: "40% 32%" },
                { left: "30%", top: "4%", w: "38%", h: "84%", hi: "38% 28%" },
                { left: "58%", top: "34%", w: "34%", h: "54%", hi: "44% 34%" },
              ],
            },
          ].map((c, i) => (
            <motion.div
              key={`cloud-${i}`}
              className="absolute left-0 will-change-transform transform-gpu"
              style={{ top: c.top, width: c.w, height: c.h, opacity: c.o }}
              initial={{ x: "-22vw" }}
              animate={{ x: "112vw" }}
              transition={{ duration: c.dur, delay: c.delay, repeat: Infinity, ease: "linear" }}
            >
              {/* Layer 1: Soft outer vapor mist halo */}
              <div
                className="absolute inset-x-[2%] bottom-[4%] h-[72%] rounded-full blur-[7px]"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 55%, rgba(255,255,255,0.62) 0%, rgba(226,240,255,0.32) 55%, transparent 82%)",
                }}
              />

              {/* Layer 2: Cool 3D shadowed cloud underbelly */}
              <div
                className="absolute rounded-full blur-[4px]"
                style={{
                  left: c.base.left,
                  right: c.base.right,
                  bottom: c.base.bottom,
                  height: c.base.h,
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(203,225,248,0.75) 60%, rgba(168,200,235,0.45) 100%)",
                }}
              />

              {/* Layer 3: Unique billowing puffs for this cloud */}
              <div className={`absolute inset-0 ${c.blur}`}>
                {c.puffs.map((p, pIdx) => (
                  <div
                    key={pIdx}
                    className="absolute rounded-full"
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.w,
                      height: p.h,
                      background: `radial-gradient(circle at ${p.hi}, #ffffff 0%, rgba(245,250,255,0.94) 54%, rgba(210,229,250,0.42) 86%, transparent 100%)`,
                    }}
                  />
                ))}
                <div
                  className="absolute rounded-full"
                  style={{
                    left: c.base.left,
                    right: c.base.right,
                    bottom: c.base.bottom,
                    height: c.base.h,
                    background:
                      "linear-gradient(180deg, rgba(248,251,255,0.9) 0%, rgba(210,229,249,0.65) 75%, transparent 100%)",
                  }}
                />
              </div>
            </motion.div>
          ))}

          {[
            { top: "20%", dur: 38, delay: -5, s: 1 },
            { top: "23%", dur: 38, delay: -6.2, s: 0.75 },
            { top: "18%", dur: 38, delay: -7.1, s: 0.85 },
            { top: "17%", dur: 46, delay: -28, s: 0.65 },
            { top: "28%", dur: 42, delay: -18, s: 0.9 },
            { top: "30%", dur: 42, delay: -19.3, s: 0.7 },
            { top: "12%", dur: 52, delay: -40, s: 0.55 },
            { top: "14%", dur: 52, delay: -41.4, s: 0.5 },
            { top: "35%", dur: 34, delay: -12, s: 0.8 },
          ].map((b, i) => (
            <motion.div
              key={`bird-${i}`}
              className="absolute left-0"
              style={{ top: b.top }}
              initial={{ x: "-5vw" }}
              animate={{ x: "105vw", y: [0, -12, 4, -6, 0] }}
              transition={{
                x: { duration: b.dur, delay: b.delay, repeat: Infinity, ease: "linear" },
                y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <motion.svg
                viewBox="0 0 24 10"
                width={18 * b.s}
                height={8 * b.s}
                animate={{ scaleY: [1, 0.35, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
              >
                <path
                  d="M1 6 Q6 1 12 6 Q18 1 23 6"
                  fill="none"
                  stroke="rgba(15,30,60,0.55)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </motion.svg>
            </motion.div>
          ))}
        </motion.div>

        {/* ============================================================ CELESTIAL ORB (SUN & MOON POSITIONED TO THE LEFT) */}
        <div
          className="absolute z-[4] pointer-events-none top-[80px] sm:top-[11vh] md:top-[12vh] lg:top-[12vh] right-[28vw] sm:right-[34vw] md:right-[38vw] lg:right-[44vw] w-14 h-14 sm:w-24 sm:h-24 md:w-[100px] md:h-[100px]"
        >
          {/* Day Mode Volumetric Conical Sunlight Beam (Spreads from Sun and distributes cleanly across the ADITI Solar Sleeve) */}
          <motion.div
            className="hidden sm:block sm:portrait:hidden absolute inset-0 pointer-events-none mix-blend-screen will-change-[opacity]"
            style={{ opacity: sunOpacity }}
          >
            {/* Outer Wide Atmospheric Solar Corona around Sun */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.25) 40%, rgba(255,255,255,0.06) 65%, transparent 78%)",
              }}
            />

            {/* True Volumetric Conical Sunlight Fan: Apex at Sun -> Expands outward -> Strictly stops at Pole Left Face */}
            <svg
              className="absolute top-[35%] left-[45%] w-[26vw] sm:w-[27vw] md:w-[30vw] lg:w-[33.5vw] h-[38vh] sm:h-[40vh] md:h-[44vh] pointer-events-none mix-blend-screen overflow-hidden"
              viewBox="0 0 500 450"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Hard Right Boundary Clip to guarantee zero light spill past pole */}
                <clipPath id="sunBeamRightCut">
                  <rect x="0" y="0" width="485" height="450" />
                </clipPath>

                {/* Soft Volumetric Atmosphere Blur */}
                <filter id="sunAtmosphereBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="18" />
                </filter>

                {/* Primary Sunlight Cone Feather */}
                <filter id="sunPrimaryConeBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="12" />
                </filter>

                {/* Core Intense Sunlight Feather */}
                <filter id="sunCoreBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>

                {/* Outer Broad Atmospheric Sunbeam Gradient */}
                <linearGradient id="sunOuterAtmosphereGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                  <stop offset="35%" stopColor="#ffffff" stopOpacity="0.22" />
                  <stop offset="68%" stopColor="#f8fbff" stopOpacity="0.08" />
                  <stop offset="90%" stopColor="#f8fbff" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="#f8fbff" stopOpacity="0" />
                </linearGradient>

                {/* Primary Volumetric Sunlight Cone Gradient */}
                <linearGradient id="sunPrimaryConeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
                  <stop offset="14%" stopColor="#ffffff" stopOpacity="0.65" />
                  <stop offset="40%" stopColor="#ffffff" stopOpacity="0.40" />
                  <stop offset="72%" stopColor="#f8fbff" stopOpacity="0.24" />
                  <stop offset="92%" stopColor="#f8fbff" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#f8fbff" stopOpacity="0" />
                </linearGradient>

                {/* High-Luminosity Central Core Photon Beam */}
                <linearGradient id="sunCoreBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                  <stop offset="16%" stopColor="#ffffff" stopOpacity="0.70" />
                  <stop offset="46%" stopColor="#ffffff" stopOpacity="0.34" />
                  <stop offset="80%" stopColor="#f8fbff" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#f8fbff" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g clipPath="url(#sunBeamRightCut)">
                {/* Layer 1: Broad Soft Atmospheric Dispersion Fan */}
                <path
                  d="M 25 15 Q 240 25 480 35 L 480 410 Q 240 250 25 80 Z"
                  fill="url(#sunOuterAtmosphereGrad)"
                  filter="url(#sunAtmosphereBlur)"
                />

                {/* Layer 2: Main Volumetric Conical Sunlight Beam (Spreads from Sun and neatly covers the Solar Panel Area) */}
                <path
                  d="M 30 25 Q 250 35 480 60 L 480 380 Q 250 230 30 65 Z"
                  fill="url(#sunPrimaryConeGrad)"
                  filter="url(#sunPrimaryConeBlur)"
                />

                {/* Layer 3: Concentrated Core Solar Shaft */}
                <path
                  d="M 35 35 Q 250 85 475 140 L 475 300 Q 250 190 35 55 Z"
                  fill="url(#sunCoreBeamGrad)"
                  filter="url(#sunCoreBlur)"
                />
              </g>
            </svg>
          </motion.div>

          {/* Mobile Volumetric Conical Sunbeam (Streaming down from Sun and expanding over the ADITI column) */}
          <motion.div
            className="sm:hidden sm:portrait:block absolute inset-0 pointer-events-none mix-blend-screen will-change-[opacity]"
            style={{ opacity: sunOpacity }}
          >
            {/* Outer Wide Atmospheric Solar Corona around Sun on mobile */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:portrait:w-44 sm:portrait:h-44 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.50) 0%, rgba(255,255,255,0.22) 40%, rgba(255,255,255,0.05) 65%, transparent 78%)",
              }}
            />

            {/* Volumetric Conical Sunlight Fan: Apex at Sun -> Expands outward -> Strictly stops at Pole Left Face */}
            <svg
              className="absolute top-[35%] left-[40%] w-[28vw] h-[66vh] sm:portrait:w-[24vw] sm:portrait:h-[58vh] pointer-events-none mix-blend-screen overflow-hidden"
              viewBox="0 0 300 660"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Hard Right Boundary Clip to guarantee zero light spill past pole on mobile */}
                <clipPath id="sunMobileRightCut">
                  <rect x="0" y="0" width="284" height="660" />
                </clipPath>

                <filter id="sunMobileAtmosphereBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="14" />
                </filter>
                <filter id="sunMobileConeBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
                <filter id="sunMobileCoreBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" />
                </filter>

                <linearGradient id="sunMobileAtmosphereGrad" x1="0%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                  <stop offset="35%" stopColor="#ffffff" stopOpacity="0.22" />
                  <stop offset="70%" stopColor="#f8fbff" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#f8fbff" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="sunMobileConeGrad" x1="0%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
                  <stop offset="16%" stopColor="#ffffff" stopOpacity="0.65" />
                  <stop offset="45%" stopColor="#ffffff" stopOpacity="0.38" />
                  <stop offset="78%" stopColor="#f8fbff" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#f8fbff" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="sunMobileCoreGrad" x1="0%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                  <stop offset="18%" stopColor="#ffffff" stopOpacity="0.68" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.32" />
                  <stop offset="85%" stopColor="#f8fbff" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#f8fbff" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g clipPath="url(#sunMobileRightCut)">
                {/* Layer 1: Broad Soft Atmospheric Dispersion Fan */}
                <path
                  d="M 20 15 Q 150 180 280 470 L 280 655 Q 130 320 20 60 Z"
                  fill="url(#sunMobileAtmosphereGrad)"
                  filter="url(#sunMobileAtmosphereBlur)"
                />

                {/* Layer 2: Main Volumetric Conical Sunlight Beam */}
                <path
                  d="M 22 22 Q 155 190 280 495 L 280 635 Q 135 310 22 50 Z"
                  fill="url(#sunMobileConeGrad)"
                  filter="url(#sunMobileConeBlur)"
                />

                {/* Layer 3: Concentrated Core Solar Shaft */}
                <path
                  d="M 25 28 Q 160 210 275 520 L 275 600 Q 140 290 25 42 Z"
                  fill="url(#sunMobileCoreGrad)"
                  filter="url(#sunMobileCoreBlur)"
                />
              </g>
            </svg>
          </motion.div>

          {/* Sun Layer */}
          <motion.div
            animate={{ scale: [1, 1.07, 1], y: [0, -3, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full will-change-[opacity,transform]"
            style={{
              background: "radial-gradient(circle, #fff6c9 0%, #f4a41d 60%, rgba(244,164,29,0) 72%)",
              opacity: sunOpacity,
            }}
          />

          {/* Moon Layer */}
          <motion.div
            className="absolute inset-0 rounded-full will-change-[opacity]"
            style={{
              background: "radial-gradient(circle, #ffffff 0%, #f1f5f9 28%, #94a3b8 60%, rgba(148,163,184,0) 72%)",
              opacity: moonOpacity,
            }}
          >
            {/* Soft Celestial Moonlight Aura */}
            <motion.div
              className="absolute inset-0 rounded-full will-change-[opacity]"
              style={{
                boxShadow: "0 0 28px rgba(255,255,255,0.45), 0 0 60px rgba(203,213,225,0.25)",
                opacity: moonAuraOpacity,
              }}
            />
          </motion.div>
        </div>

        {/* Ambient Ground Silhouette & Landscape Horizon */}
        <div className="absolute bottom-0 inset-x-0 h-24 sm:h-32 md:h-36 z-3 pointer-events-none">
          {/* Day Horizon */}
          <motion.div
            className="absolute inset-0 will-change-[opacity]"
            style={{
              background: "linear-gradient(180deg, transparent 0%, #1d3326 60%, #112017 100%)",
              opacity: dayGroundOpacity,
            }}
          />
          {/* Night Horizon */}
          <motion.div
            className="absolute inset-0 will-change-[opacity]"
            style={{
              background: "linear-gradient(180deg, transparent 0%, #071636 60%, #040d22 100%)",
              opacity: nightGroundOpacity,
            }}
          />
          <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* ============================================================ ADITI SOLAR SMART POLE */}
        <div className="absolute right-[-4vw] sm:right-[1.5vw] md:right-[3vw] lg:right-[4vw] sm:portrait:right-[2vw] bottom-0 z-10 h-[42vh] sm:h-[70vh] md:h-[82vh] lg:h-[86vh] sm:portrait:h-[50vh] pointer-events-none flex items-end justify-center select-none transform-gpu">

          {/* Smart Pole Image Container */}
          <div className="relative z-10 h-full flex items-end justify-center">

            {/* Ground Contact Depth Shadow */}
            <div className="absolute -bottom-2 w-32 h-6 bg-black/85 rounded-full blur-md pointer-events-none" />

            {/* ADITI Solar Smart Luminaire Clean PNG */}
            <img
              src="/removed-aditi-bg.png"
              alt="ADITI Solar Smart Luminaire"
              className="relative z-10 h-full w-auto max-h-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
              loading="eager"
            />

            {/* Daytime Sunbeam Illumination & Focused Solar PV Sleeve Sheen */}
            <motion.div
              style={{ opacity: sunOpacity }}
              className="absolute inset-0 z-20 pointer-events-none will-change-[opacity]"
            >
              {/* Photovoltaic Solar Sleeve Sheen (Strictly contained inside the hexagonal PV panel area with zero spill outside) */}
              <div
                className="absolute top-[12.5%] h-[34.2%] left-[46.2%] w-[9.4%] overflow-hidden rounded-[1px] pointer-events-none"
              >
                {/* Sunward Edge High-Contrast Sunlight Highlight (Sun-facing left facet) */}
                <div
                  className="absolute inset-y-0 left-0 w-[42%] opacity-90 mix-blend-screen"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                  }}
                />

                {/* Crystalline Silicon Solar Cell Absorption Glow (Contained within sleeve) */}
                <div
                  className="absolute inset-0 mix-blend-screen opacity-75"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.18) 12%, rgba(255,255,255,0.22) 45%, rgba(255,255,255,0.14) 80%, transparent 100%)",
                  }}
                />

                {/* Subtle Active Photon Capture Sweep */}
                <motion.div
                  animate={{ y: ["-40%", "40%", "-40%"], opacity: [0.45, 0.95, 0.45] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-transparent mix-blend-screen"
                />
              </div>
            </motion.div>

            {/* Single Subtle Light Source, Narrow-to-Wide Conical Night Beam & Circular Ground Pool */}
            <motion.div
              style={{ opacity: luminaireNightGlow }}
              className="absolute inset-0 z-20 pointer-events-none will-change-[opacity]"
            >
              {/* Full-Height Volumetric Conical Canal (Precise Apex "Choch" Under Diodes -> Widely Flared Ground Pool) */}
              <svg
                className="absolute top-[5.2%] bottom-[-2%] left-[-60%] w-[160%] h-[96.8%] pointer-events-none mix-blend-screen overflow-visible"
                viewBox="0 0 800 1000"
                preserveAspectRatio="none"
              >
                <defs>
                  {/* Soft Outer Atmospheric Cone Blur */}
                  <filter id="nightConeFeather" x="-50%" y="-20%" width="200%" height="150%">
                    <feGaussianBlur stdDeviation="18" />
                  </filter>

                  {/* Inner Canal Feather */}
                  <filter id="nightCoreFeather" x="-40%" y="-20%" width="180%" height="150%">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>

                  {/* Wide Ground Ambient Wash Feather */}
                  <filter id="groundWashFeather" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="32" />
                  </filter>

                  {/* Ground Mid-Throw Feather */}
                  <filter id="groundMidFeather" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="18" />
                  </filter>

                  {/* Ground Core Hotspot Feather */}
                  <filter id="groundCoreFeather" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>

                  {/* Top-to-Bottom Photometric Beam Falloff Gradient (Angled forward to the left) */}
                  <linearGradient id="nightConeGrad" x1="58%" y1="0%" x2="25%" y2="100%">
                    <stop offset="0%" stopColor="#fffef2" stopOpacity="0.68" />
                    <stop offset="15%" stopColor="#fef9c3" stopOpacity="0.38" />
                    <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.17" />
                    <stop offset="82%" stopColor="#fef9c3" stopOpacity="0.20" />
                    <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
                  </linearGradient>

                  {/* Narrow Focused Center Canal Gradient */}
                  <linearGradient id="nightCanalGrad" x1="58%" y1="0%" x2="28%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.78" />
                    <stop offset="20%" stopColor="#fef9c3" stopOpacity="0.42" />
                    <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.17" />
                    <stop offset="90%" stopColor="#fef9c3" stopOpacity="0.17" />
                    <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
                  </linearGradient>

                  {/* Realistic Roadway Ambient Ground Wash Gradient */}
                  <radialGradient id="groundWashGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fffde7" stopOpacity="0.50" />
                    <stop offset="25%" stopColor="#fef08a" stopOpacity="0.30" />
                    <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.10" />
                    <stop offset="80%" stopColor="#60a5fa" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                  </radialGradient>

                  {/* Realistic Roadway Core Hotspot Gradient */}
                  <radialGradient id="groundCoreGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                    <stop offset="30%" stopColor="#fffbeb" stopOpacity="0.40" />
                    <stop offset="65%" stopColor="#fef08a" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Wide Flared Volumetric Spill Cone (Natural outward slope on both left and right flanks) */}
                <path
                  d="M 455 12 L 490 12 Q 524 450 550 920 C 550 970 350 985 210 985 C 80 985 -40 970 -45 920 Q 220 480 455 12 Z"
                  fill="url(#nightConeGrad)"
                  filter="url(#nightConeFeather)"
                />

                {/* Concentrated Inner Canal Core (Focused forward throw with smooth right-side slope) */}
                <path
                  d="M 465 10 L 485 10 Q 515 450 536 910 C 536 955 380 970 260 970 C 130 970 35 955 40 910 Q 275 460 465 10 Z"
                  fill="url(#nightCanalGrad)"
                  filter="url(#nightCoreFeather)"
                />

                {/* Realistic Multi-Layer Roadway Ground Light Distribution (Expanded broadly to the left with natural pole grounding) */}
                {/* Layer 1: Broad feathered ambient ground wash */}
                <ellipse
                  cx="215"
                  cy="942"
                  rx="335"
                  ry="65"
                  fill="url(#groundWashGrad)"
                  filter="url(#groundWashFeather)"
                />

                {/* Layer 2: Mid-intensity forward street throw */}
                <ellipse
                  cx="255"
                  cy="940"
                  rx="250"
                  ry="48"
                  fill="url(#groundWashGrad)"
                  filter="url(#groundMidFeather)"
                  opacity="0.8"
                />

                {/* Layer 3: Soft feathered core reflection */}
                <ellipse
                  cx="305"
                  cy="938"
                  rx="145"
                  ry="28"
                  fill="url(#groundCoreGrad)"
                  filter="url(#groundCoreFeather)"
                  opacity="0.75"
                />
              </svg>
            </motion.div>

            {/* ADITI Solar Luminaire Product Tag */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
              className="absolute z-30 bottom-4 left-2 -translate-x-[68%] sm:left-2 sm:-translate-x-full sm:bottom-12 md:bottom-16 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 shadow-2xl whitespace-nowrap pointer-events-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10b981] animate-pulse" />
              <span className="font-mono text-[8.5px] sm:text-[11px] font-bold tracking-wider sm:tracking-widest text-white uppercase">
                ADITI SOLAR SMART POLE
              </span>
            </motion.div>
          </div>
        </div>

        {/* ============================================================ HERO CONTENT / TYPOGRAPHY / HEADLINE */}
        <div className="relative z-20 mx-auto w-full max-w-[1550px] px-5 sm:px-10 lg:px-14 pt-[94px] sm:pt-28 md:pt-32 sm:portrait:pt-36 pb-6 sm:pb-16 flex flex-col justify-start sm:justify-center sm:portrait:justify-start h-full pointer-events-none">
          {/* Main Headline & Value Proposition */}
          <div className="max-w-full sm:max-w-2xl lg:max-w-3xl sm:portrait:max-w-[82vw] pointer-events-auto py-0 sm:py-8">

            {/* Heritage Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white shadow-xl mb-4 sm:mb-6 max-w-[75vw] sm:max-w-none"
            >
              <span className="w-2 h-2 rounded-full bg-[#f4a41d] shrink-0 animate-pulse" />
              <span className="font-display font-semibold text-[10px] sm:text-xs md:text-sm text-amber-300 truncate sm:whitespace-normal">
                Beyond efficiency total energy independence
              </span>
            </motion.div>

            {/* Animated Main Headline (Original Text) */}
            <h1 className="font-display text-white text-[8vw] sm:text-5xl md:text-[4.2vw] lg:text-[3.75rem] sm:portrait:text-[7.2vw] font-extrabold leading-[1.02] sm:leading-[0.95] tracking-[-0.03em] drop-shadow-2xl">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                POWERED BY DAY.
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                BRIGHT BY <span className="text-[#10B981] drop-shadow-[0_0_25px_rgba(16,185,129,0.5)]">NIGHT.</span>
              </motion.div>
            </h1>

            {/* Subtitle / Paragraph (Original Text) */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 sm:mt-6 max-w-[92vw] sm:max-w-2xl text-[13.5px] sm:text-lg md:text-xl text-white/95 font-medium leading-[1.48] sm:leading-relaxed drop-shadow-md"
            >
              Make the shift from energy efficiency to complete energy independence — our company range of solar street light, architectural smart poles, and off-grid roadway lighting operates <strong className="font-bold text-white underline decoration-[#10B981] decoration-2 underline-offset-4">100% on solar power</strong>, eliminating electricity bills for modern infrastructure.
            </motion.p>

            {/* Action Buttons (Original Text & Responsive Sizing) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 w-fit sm:max-w-none"
            >
              <a
                href="#featured-products"
                className="rounded-full border border-white/35 hover:border-white bg-black/75 hover:bg-black/90 backdrop-blur-md text-white font-bold uppercase tracking-wider sm:tracking-widest px-5 sm:px-8 py-2.5 sm:py-4 text-[10.5px] sm:text-xs shadow-2xl cursor-pointer inline-flex items-center justify-center gap-2 group transition-all text-center whitespace-nowrap"
              >
                <span>Explore Featured Products</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>

              <button
                onClick={openDrawer}
                className="rounded-full border border-white/30 hover:border-white bg-black/40 hover:bg-black/60 backdrop-blur-md px-5 sm:px-7 py-2.5 sm:py-4 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white transition-all cursor-pointer shadow-md text-center whitespace-nowrap"
              >
                Get Free Consultation
              </button>
            </motion.div>

            {/* Live Battery Charge Animation */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.85, delay: 0.55, ease: "easeOut" }}
              className="mt-3.5 sm:mt-7 flex items-center"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <BatteryChargingHUD progress={p} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

