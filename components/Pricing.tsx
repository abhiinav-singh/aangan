"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Discovery",
    price: "Complimentary",
    priceNote: "No commitment",
    description: "The first conversation. We listen, you share what home means to you.",
    features: [
      "2-hour intake consultation",
      "Lifestyle & preference audit",
      "Shortlist of 3 handpicked properties",
      "Initial area and market briefing",
    ],
    cta: "Begin with Discovery",
    highlighted: false,
  },
  {
    name: "Curated Search",
    price: "1.5%",
    priceNote: "of purchase value",
    description: "A dedicated advisor, a tailored search, and the patience to find the right home — not just any home.",
    features: [
      "Everything in Discovery",
      "Dedicated relationship manager",
      "Unlimited property viewings",
      "Negotiation & documentation support",
      "White-glove move-in coordination",
      "30-day post-purchase support",
    ],
    cta: "Start Your Search",
    highlighted: true,
  },
  {
    name: "Estate Advisory",
    price: "By arrangement",
    priceNote: "Ultra-premium collection",
    description: "For properties above ₹20Cr and clients who expect complete, end-to-end stewardship.",
    features: [
      "Everything in Curated Search",
      "Access to unlisted & off-market estates",
      "Legal, structural & valuation coordination",
      "Interior architect introductions",
      "Annual property review",
      "Lifetime advisory relationship",
    ],
    cta: "Enquire Privately",
    highlighted: false,
  },
];

export default function Pricing() {
  const [billingType, setBillingType] = useState<"buy" | "rent">("buy");

  return (
    <section id="pricing" className="section-py bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-14">
          <motion.p
            className="text-label text-amber tracking-[0.35em] mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.p>
          <motion.h2
            className="text-display text-4xl md:text-5xl text-walnut leading-tight mb-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            Clear. Simple. <em>Honest.</em>
          </motion.h2>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 bg-ivory rounded-full p-1 border border-amber/10 mt-4">
            {(["buy", "rent"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setBillingType(type)}
                className={`px-5 py-2 rounded-full text-label text-[0.65rem] tracking-[0.15em] transition-all duration-300 ${
                  billingType === type
                    ? "bg-walnut text-cream shadow-sm"
                    : "text-walnut/50 hover:text-walnut"
                }`}
              >
                {type === "buy" ? "To Buy" : "To Rent"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative flex flex-col p-8 rounded-2xl border ${
                plan.highlighted
                  ? "bg-walnut border-amber/30 shadow-warm-lg"
                  : "bg-ivory border-amber/10"
              }`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 }}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-amber text-walnut text-label text-[0.58rem] tracking-[0.15em]">
                    Most Chosen
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className={`text-label tracking-[0.2em] text-[0.62rem] mb-2 ${plan.highlighted ? "text-amber" : "text-warm-gray"}`}>
                  {plan.name}
                </p>
                <div className="flex items-end gap-1.5 mb-1">
                  <span className={`font-serif text-3xl ${plan.highlighted ? "text-cream" : "text-walnut"}`}>
                    {plan.price}
                  </span>
                </div>
                <p className={`text-label text-[0.58rem] tracking-[0.15em] ${plan.highlighted ? "text-amber/60" : "text-warm-gray/70"}`}>
                  {plan.priceNote}
                </p>
                <p className={`font-sans text-sm mt-4 leading-relaxed ${plan.highlighted ? "text-cream/60" : "text-walnut/55"}`}>
                  {plan.description}
                </p>
              </div>

              <hr className={`mb-6 border-0 h-px ${plan.highlighted ? "bg-amber/20" : "bg-amber/10"}`} />

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-start gap-3 text-sm ${plan.highlighted ? "text-cream/70" : "text-walnut/60"}`}>
                    <span className="text-amber mt-0.5 text-xs shrink-0">◆</span>
                    <span className="font-sans font-light leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3 px-6 rounded-full text-label text-[0.68rem] tracking-[0.15em] transition-all duration-400 hover:scale-[1.02] ${
                  plan.highlighted
                    ? "bg-amber text-walnut hover:bg-amber-light"
                    : "bg-walnut text-cream hover:bg-walnut-dark"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
