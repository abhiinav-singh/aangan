"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "buy",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    `w-full bg-transparent border-b py-3 font-sans text-sm text-walnut placeholder:text-walnut/30 outline-none transition-all duration-300 ${
      focused === field ? "border-amber" : "border-walnut/15"
    }`;

  return (
    <section id="contact" className="section-py bg-walnut overflow-hidden relative">
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(212,165,116,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <motion.p
              className="text-label text-amber tracking-[0.35em] mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Begin Here
            </motion.p>
            <motion.h2
              className="text-display text-4xl md:text-5xl text-cream leading-tight mb-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            >
              Let&apos;s find your home, <em className="text-amber">together.</em>
            </motion.h2>

            <motion.p
              className="font-sans text-cream/50 text-base leading-relaxed mb-12 max-w-md"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Every great search begins with a conversation. Tell us a little about yourself, and we&apos;ll be in touch within one working day.
            </motion.p>

            {/* Contact details */}
            {[
              { icon: "◎", label: "Phone", value: "+91 63067606xx" },
              { icon: "◈", label: "Email", value: "abhinav19090@gmail.com" },
              { icon: "◇", label: "Office", value: "Kanpur, Uttar Pradesh" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-4 mb-5"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                <span className="text-amber text-lg w-5">{item.icon}</span>
                <div>
                  <p className="text-label text-cream/30 text-[0.58rem] tracking-[0.2em]">{item.label}</p>
                  <p className="font-sans text-cream/70 text-sm">{item.value}</p>
                </div>
              </motion.div>
            ))}

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/916306760600"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-full border border-amber/20 text-amber text-label text-[0.65rem] tracking-[0.15em] hover:bg-amber/10 transition-all duration-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Message on WhatsApp
            </motion.a>
          </div>

          {/* Right — Form */}
          <motion.div
            className="glass-dark rounded-2xl p-8 md:p-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    className={inputClass("name")}
                    required
                  />
                </div>
                <div>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Email address"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className={inputClass("email")}
                    required
                  />
                </div>
                <div>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="Phone number"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    onFocus={() => setFocused("phone")}
                    onBlur={() => setFocused(null)}
                    className={inputClass("phone")}
                  />
                </div>

                {/* Interest selector */}
                <div className="flex gap-3">
                  {["buy", "rent", "explore"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormState({ ...formState, interest: type })}
                      className={`flex-1 py-2 rounded-full text-label text-[0.6rem] tracking-[0.15em] capitalize border transition-all duration-300 ${
                        formState.interest === type
                          ? "bg-amber border-amber text-walnut"
                          : "border-cream/10 text-cream/40 hover:border-amber/30"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div>
                  <textarea
                    id="contact-message"
                    placeholder="Tell us about your ideal home..."
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className={`${inputClass("message")} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-amber text-walnut text-label text-[0.68rem] tracking-[0.15em] hover:bg-amber-light transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                >
                  Send →
                </button>
              </form>
            ) : (
              <motion.div
                className="flex flex-col items-center justify-center py-12 text-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-4xl text-amber mb-5">◎</div>
                <h3 className="font-serif text-2xl text-cream mb-3">Thank you, {formState.name.split(" ")[0]}.</h3>
                <p className="font-sans text-cream/50 text-sm leading-relaxed">
                  We&apos;ve received your note and will be in touch within one working day. Good things take their time.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
