"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "12", suffix: "+", label: "Years curating homes" },
  { value: "340", suffix: "", label: "Families placed" },
  { value: "₹2,400", suffix: "Cr", label: "Portfolio value" },
  { value: "98", suffix: "%", label: "Client satisfaction" },
];

function StatCounter({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  return (
    <motion.div
      className="flex flex-col items-center md:items-start gap-1"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="flex items-end gap-0.5">
        <span className="text-display text-5xl md:text-6xl text-walnut">{value}</span>
        <span className="text-display text-3xl text-amber mb-1">{suffix}</span>
      </div>
      <p className="text-label text-warm-gray text-[0.6rem] tracking-[0.2em]">{label}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" ref={ref} className="section-py bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Label */}
        <motion.p
          className="text-label text-amber tracking-[0.35em] mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          About Aangan
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.h2
              className="text-display text-4xl md:text-5xl text-walnut leading-tight mb-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              We don&apos;t just sell homes.
              <br />
              <em className="text-amber">We introduce you to them.</em>
            </motion.h2>

            {[
              "Aangan was born from a belief that the perfect home isn't found — it's recognized. Like meeting someone you already know.",
              "Every property in our curated collection has been walked, studied, and understood before it reaches you. We look for the light at 5 PM, the way the monsoon air moves through the rooms, the quality of the silence.",
              "We work with a small number of families each year — intentionally. Because great matches take time.",
            ].map((para, i) => (
              <motion.p
                key={i}
                className="font-sans text-walnut/65 text-base leading-relaxed font-light mb-5 last:mb-0"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 }}
              >
                {para}
              </motion.p>
            ))}

            <motion.a
              href="#team"
              className="inline-flex items-center gap-3 mt-10 text-walnut group"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <span className="text-label text-[0.68rem] tracking-[0.2em] border-b border-amber pb-0.5 group-hover:text-amber transition-colors duration-300">
                Meet the team
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          </div>

          {/* Right — image */}
          <div className="relative h-[480px] md:h-[560px] overflow-hidden rounded-2xl shadow-warm-lg">
            <motion.div className="absolute inset-0 will-change-transform" style={{ y: imageY }}>
              <Image
                src="/room-living.png"
                alt="Aangan — luxury interior curation"
                fill
                className="img-cover"
                quality={80}
              />
              <div className="absolute inset-0 room-overlay-living" />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="absolute bottom-6 left-6 glass rounded-xl p-4 shadow-glass"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-label text-amber text-[0.58rem] tracking-[0.2em] mb-1">Est. 2012</p>
              <p className="font-serif text-walnut text-lg">Mumbai, India</p>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <hr className="hr-warm my-16" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
