import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        cyber: {
          dark: "#0A1020",
          darker: "#050A15",
          deepnavy: "#09142a",
          navy: "#0f1e3c",
          accent: "#4F46E5",
          purple: "#6366F1",
          gold: "#FFD700",
          blue: "#3B82F6",
          green: "#10B981",
          light: "#F8FAFC",
          muted: "#64748B",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["Roboto Mono", "monospace"],
        playfair: ["Playfair Display", "serif"],
        poppins: ["Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 5px theme('colors.cyber.accent'), 0 0 20px theme('colors.cyber.accent')",
        'neon-gold': "0 0 5px theme('colors.cyber.gold'), 0 0 20px theme('colors.cyber.gold')",
        'neon-soft': "0 0 10px rgba(79, 70, 229, 0.2)",
        'professional': "0 10px 30px -5px rgba(0, 0, 0, 0.3)",
        'card': "0 4px 20px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        'navy': "0 4px 20px rgba(5, 10, 25, 0.4)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { 
            boxShadow: "0 0 5px theme('colors.cyber.accent'), 0 0 20px theme('colors.cyber.accent')",
            opacity: "1"
          },
          "50%": { 
            boxShadow: "0 0 2px theme('colors.cyber.accent'), 0 0 10px theme('colors.cyber.accent')",
            opacity: "0.9"
          },
        },
        "matrix-fade": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        "theme-toggle": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "shimmer": {
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 3s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
        "matrix-fade": "matrix-fade 0.5s ease-out forwards",
        "soft-pulse": "soft-pulse 3s ease-in-out infinite",
        "theme-toggle": "theme-toggle 0.5s ease-in-out",
        "shimmer": "shimmer 1.5s infinite"
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'noise': "url('/noise.png')",
        'navy-gradient': 'linear-gradient(135deg, #0A1020 0%, #0f1e3c 100%)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
