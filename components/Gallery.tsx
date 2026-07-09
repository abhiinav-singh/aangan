"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  { src: "/hero-interior.png", alt: "Golden hour interior view", span: "col-span-2 row-span-2", label: "Living Room — Golden Hour" },
  { src: "/room-kitchen.png", alt: "Copper kitchen details", span: "col-span-1 row-span-1", label: "Kitchen" },
  { src: "/room-bedroom.png", alt: "Blue-hour bedroom", span: "col-span-1 row-span-1", label: "Primary Suite" },
  { src: "/gallery-detail1.png", alt: "Walnut detail with ceramic", span: "col-span-1 row-span-1", label: "Interior Details" },
  { src: "/room-garden.png", alt: "Private garden", span: "col-span-2 row-span-1", label: "The Garden" },
  { src: "/house-exterior.png", alt: "Full exterior at golden hour", span: "col-span-1 row-span-1", label: "The Property" },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-py bg-walnut overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.p
              className="text-label text-amber tracking-[0.35em] mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Gallery
            </motion.p>
            <motion.h2
              className="text-display text-4xl md:text-5xl text-cream leading-tight"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            >
              Light, space, <em className="text-amber">story.</em>
            </motion.h2>
          </div>
          <motion.p
            className="font-sans text-cream/40 text-sm max-w-xs"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Click any image to view full screen.
          </motion.p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[600px] md:h-[700px]">
          {galleryItems.map((item, i) => (
            <motion.button
              key={i}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${item.span} focus:outline-none focus:ring-2 focus:ring-amber`}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.06 }}
              onClick={() => setSelected(i)}
              aria-label={`View ${item.label} full screen`}
            >
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <Image src={item.src} alt={item.alt} fill className="img-cover" quality={75} />
              </motion.div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-walnut/0 group-hover:bg-walnut/40 transition-all duration-500" />
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              >
                <p className="text-label text-amber tracking-[0.2em] text-[0.6rem]">{item.label}</p>
                <div className="w-8 h-px bg-amber mt-2" />
              </motion.div>
            </motion.button>
          ))}
        </div>

        {/* Infinite marquee strip */}
        <div className="mt-12 overflow-hidden border-t border-amber/10 pt-8">
          <div className="flex gap-12 marquee-track whitespace-nowrap">
            {[...Array(4)].map((_, repeat) =>
              ["4200 sqft", "5 Bedrooms", "Private Garden", "4 Bathrooms", "Rooftop Terrace", "3-Car Garage", "Home Office", "Chef's Kitchen"].map((tag, j) => (
                <span key={`${repeat}-${j}`} className="text-label text-amber/40 text-[0.65rem] tracking-[0.25em] shrink-0">
                  {tag} &nbsp;&nbsp; ·
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-walnut-dark/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative w-[90vw] h-[85vh] max-w-5xl rounded-2xl overflow-hidden shadow-warm-lg"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryItems[selected].src}
                alt={galleryItems[selected].alt}
                fill
                className="img-cover"
                quality={90}
              />
              <button
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass-dark flex items-center justify-center text-cream hover:bg-walnut transition-colors duration-300"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
              >
                ✕
              </button>
              <div className="absolute bottom-6 left-6">
                <p className="text-label text-amber text-[0.6rem] tracking-[0.25em]">{galleryItems[selected].label}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
