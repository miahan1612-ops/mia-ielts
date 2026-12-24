import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Light, cool background tones
        paper: { DEFAULT: "#F3F3FA", 100: "#FAFAFE", 200: "#ECECF5", 300: "#E0E0EC" },
        // Lavender / periwinkle – primary accent
        lav: { 50: "#F4F3FF", 100: "#E8E6FF", 200: "#D3CFFF", 300: "#B6B0FB", 400: "#938BF3", 500: "#7066E6", 600: "#5A50CF" },
        // Neutral greys for secondary text
        mute: { 100: "#EEEEF4", 200: "#DCDCE7", 300: "#BABACB", 400: "#8D8DA3", 500: "#6A6A80" },
        // Charcoal – text, dark panels, navigation
        ink: { 500: "#565670", 600: "#43435A", 700: "#30303F", 800: "#24242F", 900: "#18181F" },
        // Warm peach / orange – secondary accent (progress panels, streak)
        peach: { 50: "#FFF4EC", 100: "#FFE6D4", 200: "#FFCDA9", 300: "#FFB27E", 400: "#F99A5B", 500: "#E9803C", 800: "#6B3A1E", 900: "#4A2714" },
        // Soft yellow – highlights
        lemon: { 100: "#FFF6CC", 200: "#FFEA94", 300: "#FFDB5C" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(24,24,31,0.04), 0 4px 16px rgba(24,24,31,0.05)",
        lift: "0 2px 4px rgba(24,24,31,0.05), 0 12px 32px rgba(24,24,31,0.09)",
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } },
        pop: { "0%": { transform: "scale(1)" }, "50%": { transform: "scale(1.04)" }, "100%": { transform: "scale(1)" } },
        shake: { "0%,100%": { transform: "none" }, "25%": { transform: "translateX(-4px)" }, "75%": { transform: "translateX(4px)" } },
      },
      animation: {
        "fade-up": "fade-up .35s ease-out both",
        pop: "pop .3s ease-out",
        shake: "shake .3s ease-in-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
