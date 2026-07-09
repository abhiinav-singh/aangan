"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const features = [
  {
    icon: "◈",
    title: "Curated Spaces",
    description: "Every listing is personally visited and approved. We decline more properties than we accept.",
    detail: "Our team spends at minimum two full days in every home — at different times, in different light, in different seasons where possible.",
  },
  {
    icon: "◎",
    title: "Bespoke Matching",
    description: "We pair families with homes the way we'd pair a book with a reader — by understanding them first.",
    detail: "A two-hour conversation before we begin the search. No algorithm can do what listening can.",
  },
  {
    icon: "◇",
    title: "Golden-Hour Audits",
    description: "We evaluate every property at the most revealing moment of day — golden hour.",
    detail: "The afternoon light tells you everything the brochure won't. We make sure you see both.",
  },
  {
    icon: "◐",
    title: "White-Glove Transition",
    description: "From negotiation through move-in, we stay. No handoff, no gap in service.",
    detail: "Your relationship manager is with you from the first conversation to the first evening in your new home.",
  },
  {
    icon: "○",
    title: "Discreet by Design",
    description: "Your search is private. Your interest in a property is never disclosed without your consent.",
    detail: "In high-value real estate, discretion isn't a feature — it's the foundation.",
  },
  {
    icon: "◆",
    title: "Long-Term Stewardship",
    description: "We remain your property advisor long after the sale — for renovations, valuations, and more.",
    detail: "We have clients who first came to us a decade ago. We'd like to call them friends.",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [6, -6]);
  const rotateY = useTransform(x, [-80, 80], [-6, 6]);
  const springRotX = useSpring(rotateX, { stiffness: 120, damping: 18 });
  const springRotY = useSpring(rotateY, { stiffness: 120, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative p-7 rounded-2xl bg-ivory border border-amber/10 cursor-default group overflow-hidden"
      style={{
        rotateX: springRotX,
        rotateY: springRotY,
        transformStyle: "preserve-3d",
        perspective: 800,
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ boxShadow: "0 20px 60px rgba(212,165,116,0.25), 0 4px 16px rgba(62,39,35,0.12)" }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,165,116,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Icon */}
      <motion.div
        className="text-3xl text-amber mb-5"
        animate={{ rotateY: hovered ? 180 : 0, scale: hovered ? 1.1 : 1 }}
        transition={{ duration: 0.4 }}
        style={{ display: "inline-block" }}
      >
        {feature.icon}
      </motion.div>

      <h3 className="font-serif text-xl text-walnut mb-2 font-medium">{feature.title}</h3>
      <p className="font-sans text-sm text-walnut/60 leading-relaxed font-light mb-4">{feature.description}</p>

      {/* Expanded on hover */}
      <motion.div
        animate={{ height: hovered ? "auto" : 0, opacity: hovered ? 1 : 0 }}
        initial={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="overflow-hidden"
      >
        <div className="h-px w-8 bg-amber mb-4" />
        <p className="font-sans text-xs text-walnut/50 leading-relaxed italic">{feature.detail}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="section-py bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.p
              className="text-label text-amber tracking-[0.35em] mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              The Aangan Way
            </motion.p>
            <motion.h2
              className="text-display text-4xl md:text-5xl text-walnut leading-tight max-w-lg"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            >
              What makes a home <em>feel</em> like one?
            </motion.h2>
          </div>
          <motion.p
            className="font-sans text-walnut/50 text-sm max-w-xs leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Six principles that guide everything we do. Hover to learn more.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
