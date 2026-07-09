"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Tour", href: "#tour" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60);
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-600 ${
          scrolled ? "glass shadow-warm py-3" : "bg-transparent py-5"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="#hero" className="group flex items-center gap-2.5">
            <svg width="28" height="28" viewBox="0 0 80 80" fill="none">
              <path
                d="M10 70 L10 35 Q10 10 40 10 Q70 10 70 35 L70 70"
                stroke="#3E2723"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <line x1="10" y1="70" x2="70" y2="70" stroke="#D4A574" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span
              className="text-display text-2xl text-walnut tracking-[0.15em] uppercase group-hover:tracking-[0.2em] transition-all duration-500"
            >
              Aangan
            </span>
            <span
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontSize: "12px",
                letterSpacing: "0.04em",
                opacity: 0.45,
                color: "inherit",
                lineHeight: 1,
                marginTop: "6px",
                userSelect: "none",
              }}
            >
              by Abhinav
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`text-label text-[0.65rem] relative group transition-colors duration-300 ${
                    activeLink === link.href ? "text-amber" : "text-walnut/60 hover:text-walnut"
                  }`}
                  onClick={() => setActiveLink(link.href)}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-amber transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-walnut text-cream text-label text-[0.65rem] hover:bg-walnut-dark transition-all duration-300 hover:shadow-warm"
            >
              Book a Visit
            </a>

            {/* Hamburger */}
            <button
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-amber/10 transition-colors duration-300"
            >
              <span
                className={`block w-5 h-px bg-walnut transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`block h-px bg-walnut transition-all duration-300 ${
                  menuOpen ? "opacity-0 w-0" : "w-4"
                }`}
              />
              <span
                className={`block w-5 h-px bg-walnut transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: "#FAF7F2" }}
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.07 + 0.1, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    className="text-display text-4xl text-walnut hover:text-amber transition-colors duration-300"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.p
              className="absolute bottom-12 text-label text-amber tracking-[0.3em] text-[0.6rem]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              +91 63067606xx
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
