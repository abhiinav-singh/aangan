import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: "#F5E6D3",
        "cream-light": "#FAF7F2",
        walnut: "#3E2723",
        "walnut-dark": "#2C1810",
        amber: "#D4A574",
        "amber-light": "#E8C49A",
        "amber-dark": "#B8834A",
        sage: "#8FAF8F",
        "sage-dark": "#5A7A5A",
        "blue-dusk": "#2C3E50",
        "blue-dusk-light": "#3D5166",
        charcoal: "#1A1A1A",
        ivory: "#FAF7F2",
        terracotta: "#C4622D",
        "warm-gray": "#9E8E7E",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-right": "slideRight 0.8s ease forwards",
        "draw-line": "drawLine 1.5s ease forwards",
        shimmer: "shimmer 2s infinite",
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        marquee: "marquee 30s linear infinite",
        "marquee-reverse": "marquee 30s linear infinite reverse",
        "spin-slow": "spin 8s linear infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "particle-float": "particleFloat 4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        particleFloat: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)", opacity: "0.7" },
          "50%": { transform: "translateY(-40px) rotate(180deg)", opacity: "1" },
        },
      },
      backgroundImage: {
        "golden-gradient":
          "linear-gradient(135deg, #F5E6D3 0%, #E8C49A 30%, #D4A574 60%, #B8834A 100%)",
        "walnut-gradient":
          "linear-gradient(135deg, #3E2723 0%, #5D4037 50%, #3E2723 100%)",
        "cream-radial":
          "radial-gradient(ellipse at center, #FAF7F2 0%, #F5E6D3 60%, #E8C49A 100%)",
        "hero-overlay":
          "linear-gradient(to bottom, rgba(62,39,35,0.15) 0%, rgba(62,39,35,0.4) 100%)",
        "room-vignette":
          "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        "blue-dusk-gradient":
          "linear-gradient(135deg, #1a252f 0%, #2C3E50 50%, #3d5166 100%)",
        "sage-gradient":
          "linear-gradient(135deg, #5A7A5A 0%, #8FAF8F 50%, #b8d4b8 100%)",
      },
      boxShadow: {
        warm: "0 8px 32px rgba(212, 165, 116, 0.25), 0 2px 8px rgba(62, 39, 35, 0.1)",
        "warm-lg":
          "0 20px 60px rgba(212, 165, 116, 0.3), 0 8px 24px rgba(62, 39, 35, 0.15)",
        glass:
          "0 8px 32px rgba(62, 39, 35, 0.08), inset 0 0 0 1px rgba(255,255,255,0.2)",
        "glass-dark":
          "0 8px 32px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.05)",
        editorial:
          "0 1px 3px rgba(62, 39, 35, 0.06), 0 4px 16px rgba(62, 39, 35, 0.08)",
        card: "0 4px 24px rgba(62, 39, 35, 0.12), 0 1px 4px rgba(62, 39, 35, 0.08)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
        editorial: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },
      blur: {
        xs: "2px",
        "4xl": "72px",
      },
    },
  },
  plugins: [],
};

export default config;
