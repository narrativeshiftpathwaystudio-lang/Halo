import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#1a3a5c",
          100: "#163352",
          200: "#122c47",
          300: "#0e253c",
          400: "#0b1f3a",
          500: "#08192f",
          600: "#061425",
          700: "#040e1a",
          800: "#020810",
          900: "#010305",
        },
        emerald: {
          DEFAULT: "#1F7A6C",
          50: "#4db8a7",
          100: "#43ae9d",
          200: "#3aa493",
          300: "#309a89",
          400: "#27907f",
          500: "#1f7a6c",
          600: "#196459",
          700: "#134e45",
          800: "#0d3832",
          900: "#07221e",
        },
        gold: {
          DEFAULT: "#D4AF37",
          50: "#f5e17a",
          100: "#f2da68",
          200: "#efd356",
          300: "#eccc44",
          400: "#e9c532",
          500: "#d4af37",
          600: "#b8962a",
          700: "#9c7d1d",
          800: "#806410",
          900: "#644b03",
        },
      },
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Garamond", "EB Garamond", "Georgia", "serif"],
      },
      backgroundImage: {
        "navy-emerald": "linear-gradient(135deg, #0B1F3A 0%, #0d2d2a 50%, #1F7A6C 100%)",
        "navy-deep": "linear-gradient(180deg, #0B1F3A 0%, #061425 100%)",
        "gold-glow": "radial-gradient(ellipse at center, rgba(212,175,55,0.3) 0%, transparent 70%)",
        "emerald-glow": "radial-gradient(ellipse at center, rgba(31,122,108,0.4) 0%, transparent 70%)",
        "stage-complete": "linear-gradient(135deg, rgba(31,122,108,0.2) 0%, rgba(212,175,55,0.1) 100%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212,175,55,0.4), 0 0 40px rgba(212,175,55,0.15)",
        "gold-sm": "0 0 10px rgba(212,175,55,0.3)",
        emerald: "0 0 20px rgba(31,122,108,0.5), 0 0 40px rgba(31,122,108,0.2)",
        glass: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-hover": "0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float 6s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "unlock": "unlock 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "butterfly": "butterfly 1.2s ease-in-out forwards",
        "particle-drift": "particleDrift linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(212,175,55,0.3)" },
          "50%": { boxShadow: "0 0 25px rgba(212,175,55,0.6), 0 0 50px rgba(212,175,55,0.2)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        unlock: {
          "0%": { transform: "scale(0.8) translateY(10px)", opacity: "0" },
          "60%": { transform: "scale(1.05) translateY(-3px)", opacity: "1" },
          "100%": { transform: "scale(1) translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        butterfly: {
          "0%": { transform: "scale(0) rotate(-15deg)", opacity: "0" },
          "50%": { transform: "scale(1.2) rotate(5deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
        particleDrift: {
          "0%": { transform: "translateY(100vh) translateX(0)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-10vh) translateX(50px)", opacity: "0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
