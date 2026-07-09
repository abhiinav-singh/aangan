"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "The Conversation",
    duration: "Week 1",
    description: "We begin not with property listings but with questions. What is home to you? Where do you feel most yourself? What do you leave behind when you leave a place?",
  },
  {
    number: "02",
    title: "The Research",
    duration: "Weeks 2–4",
    description: "Our team quietly begins its work — scouting, visiting, filtering. Most of what we find doesn't make it to you. That's the point.",
  },
  {
    number: "03",
    title: "The Shortlist",
    duration: "Week 4–6",
    description: "We present three properties. Never more. Each one is accompanied by a written brief — why we think this home is right for you.",
  },
  {
    number: "04",
    title: "The Viewing",
    duration: "Week 6–8",
    description: "We visit each property together — not a rushed tour, but an unhurried walk through. We are silent when you need silence. Present when you need perspective.",
  },
  {
    number: "05",
    title: "The Negotiation",
    duration: "Week 8–10",
    description: "We negotiate on your behalf with complete discretion. You will always know where things stand. Nothing is done without your explicit approval.",
  },
  {
    number: "06",
    title: "Coming Home",
    duration: "After closing",
    description: "On your first evening, we leave a small welcome basket and our number. The relationship doesn't end with the keys. It begins.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="section-py bg-ivory overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.p
            className="text-label text-amber tracking-[0.35em] mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            The Process
          </motion.p>
          <motion.h2
            className="text-display text-4xl md:text-5xl text-walnut leading-tight"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            Finding the right home takes time. <em>We take it.</em>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line track */}
          <div className="absolute left-[22px] md:left-[26px] top-0 bottom-0 w-px bg-amber/15" />
          {/* Animated fill */}
          <motion.div
            className="absolute left-[22px] md:left-[26px] top-0 w-px bg-amber origin-top"
            style={{ height: lineHeight }}
          />

          {/* Steps */}
          <div className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="relative flex gap-8 md:gap-12 pb-14 last:pb-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.07 }}
              >
                {/* Node */}
                <div className="relative shrink-0">
                  <motion.div
                    className="w-12 h-12 rounded-full bg-ivory border border-amber/30 flex items-center justify-center z-10 relative"
                    whileInView={{ borderColor: "rgba(212,165,116,0.7)", backgroundColor: "#FAF7F2" }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 + 0.2 }}
                  >
                    <span className="text-display text-base text-amber">{step.number}</span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="pt-2.5 flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-serif text-xl text-walnut font-medium">{step.title}</h3>
                    <span className="text-label text-[0.58rem] text-warm-gray tracking-[0.2em] px-2.5 py-1 rounded-full border border-amber/15">
                      {step.duration}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-walnut/55 leading-relaxed font-light">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
