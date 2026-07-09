"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const rooms = [
  {
    id: "living",
    src: "/room-living.png",
    alt: "Sunlit living room with walnut accents",
    overlayClass: "room-overlay-living",
    quote: "Where every evening finds its rhythm.",
    detail: "The living room breathes with the house — warm in winter, breezy in summer, always an invitation to stay a little longer.",
    label: "Living Room",
    labelColor: "#D4A574",
    bg: "#F5E6D3",
    accentColor: "#D4A574",
    textColor: "#3E2723",
  },
  {
    id: "kitchen",
    src: "/room-kitchen.png",
    alt: "Warm kitchen with copper accents and marble countertops",
    overlayClass: "room-overlay-kitchen",
    quote: "Morning light in a copper cup.",
    detail: "A kitchen designed around the ritual of cooking — open shelves, honest materials, and a window that faces east for the best light.",
    label: "Kitchen",
    labelColor: "#C4622D",
    bg: "#F0DFC8",
    accentColor: "#C4622D",
    textColor: "#2C1810",
  },
  {
    id: "bedroom",
    src: "/room-bedroom.png",
    alt: "Blue-hour bedroom with linen curtains",
    overlayClass: "room-overlay-bedroom",
    quote: "Silence that feels like a blanket.",
    detail: "The bedroom is a world unto itself — hushed, softly lit, suspended between the blue of dusk and the warmth of lamplight.",
    label: "Bedroom",
    labelColor: "#8FA8C8",
    bg: "#1E2D3D",
    accentColor: "#8FA8C8",
    textColor: "#E8D5C0",
  },
  {
    id: "garden",
    src: "/room-garden.png",
    alt: "Lush private garden with tropical plants",
    overlayClass: "room-overlay-garden",
    quote: "A garden that grows with you.",
    detail: "The garden is the house's quiet exhale — a private world of jasmine, stone paths, and the sound of birds at noon.",
    label: "Garden",
    labelColor: "#5A7A5A",
    bg: "#E8F0E8",
    accentColor: "#5A7A5A",
    textColor: "#2A3D2A",
  },
  {
    id: "exterior",
    src: "/house-exterior.png",
    alt: "Full exterior of the house at golden hour",
    overlayClass: "room-overlay-exterior",
    quote: "Aangan — your address in the world.",
    detail: "From above, the house reads like a story — courtyard, garden, the red curve of the roof catching last light.",
    label: "The Property",
    labelColor: "#D4A574",
    bg: "#F5E6D3",
    accentColor: "#D4A574",
    textColor: "#3E2723",
  },
];

function RoomSlide({ room, index }: { room: typeof rooms[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const blurVal = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [8, 0, 0, 6]);

  // Blur filter via CSS variable
  const filter = useTransform(blurVal, (v) => `blur(${v}px)`);

  const isExterior = room.id === "exterior";

  return (
    <div
      ref={ref}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: room.bg }}
      id={`room-${room.id}`}
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 will-change-transform parallax"
        style={{ y: bgY, filter }}
      >
        {isExterior ? (
          /* Exterior gets a drone-rise scale effect */
          <motion.div
            className="absolute inset-0"
            style={{
              scale: useTransform(scrollYProgress, [0, 1], [1.15, 1.0]),
            }}
          >
            <Image
              src={room.src}
              alt={room.alt}
              fill
              className="img-cover"
              quality={85}
            />
          </motion.div>
        ) : (
          <Image
            src={room.src}
            alt={room.alt}
            fill
            className="img-cover"
            quality={85}
          />
        )}
      </motion.div>

      {/* Room lighting overlay */}
      <div className={`absolute inset-0 ${room.overlayClass} pointer-events-none z-10`} />

      {/* Vignette */}
      <div className="absolute inset-0 vignette pointer-events-none z-10" />

      {/* Foreground decorative element (parallaxed faster) */}
      {!isExterior && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
          style={{ y: fgY }}
        >
          <div
            className="w-full h-full"
            style={{
              background: `linear-gradient(to top, ${room.bg}CC 0%, transparent 100%)`,
            }}
          />
        </motion.div>
      )}

      {/* Content */}
      <motion.div
        className="relative z-30 max-w-2xl mx-auto px-8 md:px-12 text-center md:text-left"
        style={{ y: textY, opacity }}
      >
        {/* Room label */}
        <motion.p
          className="text-label mb-4 tracking-[0.35em] text-[0.62rem]"
          style={{ color: room.labelColor }}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {room.label}
        </motion.p>

        {/* Quote */}
        <motion.h2
          className="text-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-5"
          style={{ color: room.id === "bedroom" ? "#E8D5C0" : "#FAF7F2" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          <em>&ldquo;{room.quote}&rdquo;</em>
        </motion.h2>

        {/* Detail text */}
        <motion.p
          className="font-sans text-sm md:text-base leading-relaxed font-light max-w-md"
          style={{ color: room.id === "bedroom" ? "rgba(232,213,192,0.7)" : "rgba(250,247,242,0.65)" }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.22 }}
        >
          {room.detail}
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className="mt-8 h-px w-16 md:mx-0 mx-auto"
          style={{ background: room.accentColor }}
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
      </motion.div>

      {/* Room index */}
      <motion.div
        className="absolute bottom-8 right-8 z-30 text-display text-6xl font-light leading-none"
        style={{
          color: `${room.accentColor}30`,
          opacity,
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </motion.div>
    </div>
  );
}

export default function HouseTour() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="tour" ref={sectionRef} className="relative">
      {/* Tour intro */}
      <div className="relative z-10 bg-cream flex flex-col items-center justify-center py-24 px-8">
        <motion.p
          className="text-label text-amber tracking-[0.35em] mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          A walk through the home
        </motion.p>
        <motion.h2
          className="text-display text-4xl md:text-5xl lg:text-6xl text-walnut text-center max-w-2xl leading-tight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          Every room has a story.<br />
          <em>Scroll to hear them.</em>
        </motion.h2>
        <motion.div
          className="mt-8 flex items-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {rooms.map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-amber/40" />
          ))}
        </motion.div>
      </div>

      {/* Room slides */}
      {rooms.map((room, i) => (
        <RoomSlide key={room.id} room={room} index={i} />
      ))}
    </section>
  );
}
