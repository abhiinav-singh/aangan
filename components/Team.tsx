"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Abhishek Gupta",
    title: "Architect & BCA Student",
    age: "20 years",
    specialty: "Spatial Design, Residential Architecture",
    bio: "At just 20, Abhishek blends architectural instinct with a technologist's eye. Currently pursuing his BCA, he believes the best homes are designed at the intersection of code and craft — functional, beautiful, and unmistakably personal.",
    img: "/team-person1.jpg",
    imgPosition: "object-top",
    joined: "2023",
    tag: "Rising Talent",
  },
  {
    name: "Comatozze",
    title: "Creative Director",
    age: "25 years",
    specialty: "Interior Aesthetics, Brand Experience",
    bio: "Comatozze brings a rare creative sensibility to every space she touches. With a background spanning visual art and interior aesthetics, she approaches each home as a living canvas — layered, intentional, and quietly stunning.",
    img: "/team-person2.jpg",
    imgPosition: "object-top",
    joined: "2021",
    tag: "Creative Lead",
  },
  {
    name: "Samay Raina",
    title: "Founder, Latent",
    age: "30 years",
    specialty: "Vision & Strategy, Community Building",
    bio: "Samay founded Latent with the belief that great spaces, like great ideas, deserve the right stage. He brings an unconventional clarity to everything he builds — asking the questions others skip, and finding the answers nobody expected.",
    img: "/team-person3.jpg",
    imgPosition: "object-top",
    joined: "2019",
    tag: "Founder",
  },
];

export default function Team() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="team" className="section-py bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          className="text-label text-amber tracking-[0.35em] mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          The People
        </motion.p>
        <motion.h2
          className="text-display text-4xl md:text-5xl text-walnut leading-tight mb-16 max-w-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          The people who find <em>your home.</em>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              {/* Image — fixed height with face-centered crop */}
              <div className="relative h-80 overflow-hidden rounded-2xl mb-5 bg-cream">
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className={`object-cover ${member.imgPosition}`}
                    quality={85}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-walnut/60 via-transparent to-transparent" />
                </motion.div>

                {/* Tag badge — top left */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-2.5 py-1 rounded-full glass text-label text-[0.55rem] tracking-[0.15em] text-walnut">
                    {member.tag}
                  </span>
                </div>

                {/* Age badge — top right */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-walnut/60 text-label text-[0.55rem] tracking-[0.1em] text-cream/80">
                    {member.age}
                  </span>
                </div>

                {/* Hover badge */}
                <motion.div
                  className="absolute bottom-4 left-4 right-4 glass rounded-xl px-4 py-2.5"
                  initial={{ y: 10, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-label text-amber text-[0.55rem] tracking-[0.2em]">Since {member.joined}</p>
                  <p className="font-sans text-walnut text-xs font-medium">{member.specialty}</p>
                </motion.div>
              </div>

              {/* Info */}
              <h3 className="font-serif text-xl text-walnut font-medium mb-0.5">{member.name}</h3>
              <p className="text-label text-warm-gray text-[0.62rem] tracking-[0.2em] mb-3">{member.title}</p>

              {/* Expandable bio */}
              <AnimatePresence>
                {expanded === i && (
                  <motion.p
                    className="font-sans text-sm text-walnut/60 leading-relaxed italic"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    {member.bio}
                  </motion.p>
                )}
              </AnimatePresence>

              <button className="mt-3 flex items-center gap-2 text-amber text-label text-[0.62rem] tracking-[0.2em] hover:gap-3 transition-all duration-300">
                {expanded === i ? "Close" : "Read more"}
                <span className={`transition-transform duration-300 ${expanded === i ? "rotate-90" : ""}`}>→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
