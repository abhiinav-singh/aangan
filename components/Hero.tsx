"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isMounted, setIsMounted] = useState(false);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth - 0.5) * 30);
      mouseY.set((e.clientY / innerHeight - 0.5) * 20);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const textRevealVariants = {
    hidden: { y: "105%", opacity: 0 },
    visible: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut" as const,
        delay: 0.3 + i * 0.12,
      },
    }),
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Image with parallax + mouse parallax */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: bgY, scale }}
      >
        <motion.div
          className="absolute inset-[-5%]"
          style={{
            x: isMounted ? springX : 0,
            y: isMounted ? springY : 0,
          }}
        >
          <Image
            src="/hero-interior.png"
            alt="Luxury interior — golden hour light through French doors"
            fill
            className="img-cover"
            priority
            quality={90}
          />
        </motion.div>
      </motion.div>

      {/* Room lighting overlay */}
      <div className="absolute inset-0 room-overlay-living pointer-events-none z-10" />

      {/* Vignette */}
      <div className="absolute inset-0 vignette-warm pointer-events-none z-10" />

      {/* Light shaft — animated */}
      <div
        className="absolute top-0 right-[20%] w-32 h-full light-shaft pointer-events-none z-10"
        style={{
          background: "linear-gradient(to bottom, rgba(212,165,116,0.25) 0%, rgba(212,165,116,0.05) 60%, transparent 100%)",
          filter: "blur(24px)",
          transform: "skewX(-8deg)",
        }}
      />
      <div
        className="absolute top-0 right-[35%] w-20 h-[70%] pointer-events-none z-10"
        style={{
          background: "linear-gradient(to bottom, rgba(255,220,150,0.2) 0%, transparent 100%)",
          filter: "blur(16px)",
          transform: "skewX(-6deg)",
          animationDelay: "1.5s",
        }}
      />

      {/* Content */}
      <motion.div
        className="absolute inset-0 z-20 flex flex-col justify-end pb-20 px-8 md:px-16 lg:px-24"
        style={{ y: textY, opacity }}
      >
        {/* Label */}
        <div className="overflow-hidden mb-4">
          <motion.p
            className="text-label text-amber-light tracking-[0.35em]"
            custom={0}
            variants={textRevealVariants}
            initial="hidden"
            animate="visible"
          >
            Mumbai · 5 BHK · 4200 sqft
          </motion.p>
        </div>

        {/* Headline — split into lines for reveal */}
        {["Come home", "to yourself."].map((line, i) => (
          <div key={i} className="overflow-hidden">
            <motion.h1
              className="text-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream leading-[1.02]"
              custom={i + 1}
              variants={textRevealVariants}
              initial="hidden"
              animate="visible"
            >
              {i === 1 ? <em>{line}</em> : line}
            </motion.h1>
          </div>
        ))}

        {/* Subtitle */}
        <div className="overflow-hidden mt-5">
          <motion.p
            className="font-sans text-cream/70 text-base md:text-lg max-w-md leading-relaxed font-light"
            custom={3}
            variants={textRevealVariants}
            initial="hidden"
            animate="visible"
          >
            A home that holds light the way it holds memory — gently, without letting go.
          </motion.p>
        </div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <a
            href="#tour"
            id="cta-tour"
            className="group relative px-7 py-3.5 rounded-full bg-cream text-walnut text-label text-[0.68rem] overflow-hidden transition-all duration-400 hover:shadow-warm-lg hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-amber translate-y-full group-hover:translate-y-0 transition-transform duration-400 rounded-full" />
            <span className="relative z-10">Begin the Tour</span>
          </a>
          <a
            href="#contact"
            id="cta-contact"
            className="px-7 py-3.5 rounded-full border border-cream/40 text-cream text-label text-[0.68rem] hover:border-cream/80 hover:bg-cream/10 transition-all duration-400 hover:scale-[1.02]"
          >
            Schedule a Visit
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{ opacity }}
      >
        <span className="text-label text-cream/40 tracking-[0.3em] text-[0.55rem]">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-cream/40 to-transparent"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
