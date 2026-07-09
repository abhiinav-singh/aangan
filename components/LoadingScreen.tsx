"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Pre-baked particle data — fixed values avoid SSR/client mismatch
const PARTICLES = [
  { w: 3.2, h: 3.2, a: 0.45, left: 12, top: 18, dur: 3.2, delay: 0.1 },
  { w: 5.1, h: 5.1, a: 0.62, left: 28, top: 72, dur: 4.1, delay: 0.4 },
  { w: 2.8, h: 2.8, a: 0.31, left: 45, top: 35, dur: 2.8, delay: 0.9 },
  { w: 4.3, h: 4.3, a: 0.55, left: 63, top: 82, dur: 3.6, delay: 0.2 },
  { w: 3.7, h: 3.7, a: 0.38, left: 80, top: 15, dur: 4.8, delay: 1.1 },
  { w: 2.4, h: 2.4, a: 0.7,  left: 7,  top: 58, dur: 2.5, delay: 0.6 },
  { w: 5.5, h: 5.5, a: 0.28, left: 35, top: 90, dur: 3.9, delay: 1.4 },
  { w: 3.0, h: 3.0, a: 0.52, left: 90, top: 44, dur: 4.3, delay: 0.3 },
  { w: 4.8, h: 4.8, a: 0.41, left: 55, top: 10, dur: 3.1, delay: 0.8 },
  { w: 2.2, h: 2.2, a: 0.66, left: 20, top: 50, dur: 5.0, delay: 1.7 },
  { w: 3.5, h: 3.5, a: 0.33, left: 72, top: 65, dur: 2.7, delay: 0.5 },
  { w: 4.0, h: 4.0, a: 0.58, left: 40, top: 25, dur: 4.5, delay: 1.2 },
  { w: 2.7, h: 2.7, a: 0.47, left: 85, top: 78, dur: 3.3, delay: 0.7 },
  { w: 5.3, h: 5.3, a: 0.36, left: 15, top: 88, dur: 2.9, delay: 1.5 },
  { w: 3.1, h: 3.1, a: 0.61, left: 60, top: 52, dur: 4.2, delay: 0.0 },
  { w: 4.6, h: 4.6, a: 0.43, left: 50, top: 70, dur: 3.7, delay: 1.0 },
  { w: 2.9, h: 2.9, a: 0.54, left: 30, top: 5,  dur: 5.2, delay: 1.8 },
  { w: 3.8, h: 3.8, a: 0.29, left: 95, top: 30, dur: 3.0, delay: 0.2 },
  { w: 4.2, h: 4.2, a: 0.68, left: 75, top: 95, dur: 4.7, delay: 1.3 },
  { w: 2.5, h: 2.5, a: 0.40, left: 5,  top: 40, dur: 3.4, delay: 0.9 },
];

export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  // Only show particles after mount to avoid SSR hydration mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        // Use a deterministic step progression — no Math.random() needed
        return Math.min(prev + 8 + (prev < 60 ? 4 : -2), 100);
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  const clampedProgress = Math.min(progress, 100);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#FAF7F2" }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
          }}
        >
          {/* Particles — only rendered client-side to prevent hydration mismatch */}
          {mounted && PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: p.w,
                height: p.h,
                background: `rgba(212,165,116,${p.a})`,
                left: `${p.left}%`,
                top: `${p.top}%`,
              }}
              animate={{
                y: [0, -60, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: p.dur,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Logo reveal */}
          <motion.div
            className="relative flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* SVG Arch Mark */}
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              className="mb-2"
            >
              <motion.path
                d="M10 70 L10 35 Q10 10 40 10 Q70 10 70 35 L70 70"
                stroke="#3E2723"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
              />
              <motion.line
                x1="10"
                y1="70"
                x2="70"
                y2="70"
                stroke="#D4A574"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 1.4 }}
              />
            </svg>

            {/* Brand name */}
            <motion.h1
              className="text-display text-4xl tracking-[0.25em] text-walnut uppercase"
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.25em" }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
            >
              Aangan
            </motion.h1>

            <motion.p
              className="text-label text-amber tracking-[0.3em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              Come home to yourself
            </motion.p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="w-48 h-[1px] bg-amber/20 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-dark to-amber rounded-full"
                style={{ width: `${clampedProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <span className="text-label text-walnut/40" style={{ fontSize: "0.6rem" }}>
              {Math.round(clampedProgress)}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
