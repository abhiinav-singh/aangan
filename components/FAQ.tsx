"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How many properties do you list at any given time?",
    a: "Never more than ten. We maintain scarcity deliberately — because attention is finite and every listing deserves ours fully. Each property on our roster has been personally visited and approved.",
  },
  {
    q: "Do you work with first-time buyers?",
    a: "Yes, and we especially love working with them. First-time buyers arrive without preconceptions — which means they're often the most open to finding what they truly want rather than what they think they should want.",
  },
  {
    q: "What areas do you cover?",
    a: "Our core market is Mumbai (South Mumbai, Bandra, Juhu, Versova), Pune (Koregaon Park, Aundh), and Goa (Assagao, Siolim). We do occasionally facilitate searches in other cities for long-standing clients.",
  },
  {
    q: "Is the initial consultation really free?",
    a: "Completely. Our Discovery conversation has no conditions attached. If we don't think we're the right fit for each other, we'll tell you — and if we know someone better suited, we'll refer you to them.",
  },
  {
    q: "How long does the typical search take?",
    a: "Between six and fourteen weeks, for most clients. Some searches take longer — particularly for very specific requirements or off-market properties. We never rush. The right home is worth the wait.",
  },
  {
    q: "Do you handle rentals?",
    a: "Yes — though our rental work is exclusively for long-term stays (12 months or more) in properties we consider exceptional. We don't work with short-term or vacation rentals.",
  },
  {
    q: "How is your fee structured?",
    a: "Our fee for Curated Search is 1.5% of the purchase value, paid at closing. There are no hidden fees, no retainers, and no surprise charges. We don't earn anything until you find your home.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-py bg-cream overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-14">
          <motion.p
            className="text-label text-amber tracking-[0.35em] mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Questions
          </motion.p>
          <motion.h2
            className="text-display text-4xl md:text-5xl text-walnut leading-tight"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            <em>Honest</em> answers to the questions we&apos;re asked most.
          </motion.h2>
        </div>

        <div className="flex flex-col gap-0 divide-y divide-amber/10">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <button
                className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                id={`faq-btn-${i}`}
                aria-controls={`faq-panel-${i}`}
              >
                <span className="font-serif text-lg text-walnut group-hover:text-amber transition-colors duration-300 leading-snug">
                  {faq.q}
                </span>
                <motion.span
                  className="text-amber text-xl shrink-0 mt-0.5"
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-7 pr-12">
                      <p className="font-sans text-sm text-walnut/60 leading-relaxed font-light">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
