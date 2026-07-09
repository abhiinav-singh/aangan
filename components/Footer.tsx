"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const footerLinks = {
  Properties: ["Current Listings", "Off-Market", "Coming Soon", "Price History"],
  Services: ["Curated Search", "Estate Advisory", "Property Management", "Valuation"],
  Company: ["About Aangan", "Our Team", "Our Process", "Press"],
  Connect: ["Contact Us", "WhatsApp", "Instagram", "LinkedIn"],
};

export default function Footer() {
  return (
    <footer id="footer" className="bg-walnut-dark text-cream overflow-hidden">
      {/* Top divider glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <svg width="28" height="28" viewBox="0 0 80 80" fill="none">
                <path d="M10 70 L10 35 Q10 10 40 10 Q70 10 70 35 L70 70" stroke="#D4A574" strokeWidth="2" fill="none" strokeLinecap="round" />
                <line x1="10" y1="70" x2="70" y2="70" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-display text-2xl text-cream tracking-[0.15em] uppercase">Aangan</span>
            </div>
            <p className="font-sans text-cream/40 text-sm leading-relaxed max-w-xs mb-8">
              Luxury real estate, curated with the care of someone who believes the right home changes everything.
            </p>

            {/* Newsletter */}
            <p className="text-label text-amber text-[0.62rem] tracking-[0.2em] mb-3">Stay in the know</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent border-b border-cream/15 py-2 font-sans text-sm text-cream placeholder:text-cream/25 outline-none focus:border-amber transition-colors duration-300"
                id="footer-email"
              />
              <button
                type="submit"
                className="text-amber text-label text-[0.65rem] tracking-[0.15em] hover:text-amber-light transition-colors duration-300 shrink-0"
              >
                Join →
              </button>
            </form>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-label text-amber text-[0.62rem] tracking-[0.25em] mb-5">{category}</p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-cream/40 text-sm hover:text-cream/80 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-cream/5 mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-cream/25 text-xs">
            © {new Date().getFullYear()} Aangan Realty Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms", "RERA Registration"].map((item) => (
              <a key={item} href="#" className="font-sans text-cream/25 text-xs hover:text-cream/50 transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Large footer wordmark */}
      <div className="overflow-hidden border-t border-cream/5">
        <motion.p
          className="text-display text-[clamp(4rem,15vw,12rem)] text-cream/[0.03] leading-none tracking-tight px-6 py-4 select-none"
          initial={{ x: "-10%" }}
          whileInView={{ x: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Aangan
        </motion.p>
      </div>
    </footer>
  );
}
