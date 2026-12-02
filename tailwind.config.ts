import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#09245A",
          blue: "#0F3D91",
          royal: "#1E40AF",
          sky: "#3B82F6",
          ice: "#F4F7FB",
          cream: "#FAF8F3",
          mint: "#ECF4FA",
          orange: "#F97316",
          amber: "#F59E0B",
          orchid: "#4F46E5",
          emerald: "#10B981",
          crimson: "#DC2626",
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "Segoe UI",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        display: [
          "Poppins",
          "Segoe UI",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        serif: [
          "Georgia",
          "Cambria",
          "Times New Roman",
          "Times",
          "serif",
        ],
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-12px) translateX(6px)" },
        },
        shimmerSweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        marqueeScroll: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.18)", opacity: "0" },
          "100%": { transform: "scale(1.18)", opacity: "0" },
        },
        slideUpFade: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "float-delayed": "floatSlow 7.5s ease-in-out 1.5s infinite",
        shimmer: "shimmerSweep 2.4s ease-in-out infinite",
        marquee: "marqueeScroll 32s linear infinite",
        "pulse-ring": "pulseRing 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite",
        "slide-up": "slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      boxShadow: {
        glass: "0 10px 40px -10px rgba(9, 36, 90, 0.14)",
        card: "0 12px 32px -12px rgba(15, 61, 145, 0.16)",
        glow: "0 10px 28px -6px rgba(249, 115, 22, 0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
