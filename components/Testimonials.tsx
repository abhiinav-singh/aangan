"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The first time I walked into the home Aangan found for us, I cried. I didn't expect to. But it was exactly right.",
    author: "Meera Krishnamurthy",
    title: "Author, Mumbai",
    rating: 5,
  },
  {
    quote: "They spent six months understanding us before they showed us a single property. And then they showed us the one.",
    author: "Rahul & Priya Sharma",
    title: "Founders, Dharavi Labs",
    rating: 5,
  },
  {
    quote: "In fifteen years of buying real estate, I've never felt like the agent truly understood what I was looking for. Aangan did.",
    author: "Vikram Mehta",
    title: "CEO, Mehta Capital",
    rating: 5,
  },
  {
    quote: "We were skeptical of yet another luxury broker. But Aangan is something different — quieter, more thoughtful. More honest.",
    author: "Ananya Iyer",
    title: "Architect, Studio Ila",
    rating: 5,
  },
  {
    quote: "The way they described our home — before we even saw it — was uncanny. They knew us better than we knew ourselves.",
    author: "Kabir & Sana Nair",
    title: "Documentary Filmmakers",
    rating: 5,
  },
  {
    quote: "Not a single moment of pressure. Just a slow, careful, utterly beautiful process. Our home is everything we hoped for.",
    author: "Dr. Laila Fernandes",
    title: "Cardiologist, Breach Candy",
    rating: 5,
  },
];

const marqueeQuotes = [
  '"Felt like home before we even moved in."',
  '"Six months of patience, then perfection."',
  '"Quieter. More honest. Different."',
  '"The right home finds you, eventually."',
  '"They understand what a home really means."',
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-py bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.p
          className="text-label text-amber tracking-[0.35em] mb-4 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          What our families say
        </motion.p>
        <motion.h2
          className="text-display text-4xl md:text-5xl text-walnut text-center leading-tight mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          Words from <em>home</em>.
        </motion.h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="relative p-7 rounded-2xl bg-ivory border border-amber/10 group hover:shadow-warm transition-shadow duration-500"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.08 }}
            >
              {/* Quote mark */}
              <div className="text-5xl text-amber/20 font-serif leading-none mb-4 select-none">&ldquo;</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-amber text-xs">★</span>
                ))}
              </div>

              <p className="font-serif text-base text-walnut/80 leading-relaxed italic mb-6">{t.quote}</p>

              <hr className="hr-warm mb-5" />

              <div>
                <p className="font-sans font-medium text-walnut text-sm">{t.author}</p>
                <p className="text-label text-warm-gray text-[0.6rem] tracking-[0.15em] mt-0.5">{t.title}</p>
              </div>

              {/* Hover accent */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-amber origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee quotes strip */}
      <div className="mt-20 overflow-hidden border-t border-amber/10 border-b py-6">
        <div className="flex gap-16 marquee-track whitespace-nowrap" style={{ animationDuration: "28s" }}>
          {[...Array(3)].map((_, r) =>
            marqueeQuotes.map((q, i) => (
              <span key={`${r}-${i}`} className="text-display text-xl text-walnut/20 shrink-0 italic">
                {q} &nbsp;&nbsp; ·
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
