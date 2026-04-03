/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      colors: {
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "oklch(var(--card) / <alpha-value>)",
          foreground: "oklch(var(--card-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "oklch(var(--popover) / <alpha-value>)",
          foreground: "oklch(var(--popover-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground) / <alpha-value>)",
        },
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        rose: {
          DEFAULT: "oklch(var(--rose) / <alpha-value>)",
          dark: "oklch(var(--rose-dark) / <alpha-value>)",
          light: "oklch(var(--rose-light) / <alpha-value>)",
        },
        blush: {
          DEFAULT: "oklch(var(--blush) / <alpha-value>)",
          light: "oklch(var(--blush-light) / <alpha-value>)",
        },
        maroon: {
          DEFAULT: "oklch(var(--maroon) / <alpha-value>)",
          dark: "oklch(var(--maroon-dark) / <alpha-value>)",
          light: "oklch(var(--maroon-light) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "oklch(var(--gold) / <alpha-value>)",
          light: "oklch(var(--gold-light) / <alpha-value>)",
        },
        "text-dark": "oklch(var(--text-dark) / <alpha-value>)",
        "text-light": "oklch(var(--text-light) / <alpha-value>)",
        "warm-gray": "oklch(var(--warm-gray) / <alpha-value>)",
        "footer-bg": "oklch(var(--footer-bg) / <alpha-value>)",
        "dark-brown": "oklch(var(--text-dark) / <alpha-value>)",
        "gold-light": "oklch(var(--gold-light) / <alpha-value>)",
        "blush-deep": "oklch(var(--blush) / <alpha-value>)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        rose: "0 4px 24px -4px oklch(0.68 0.14 5 / 0.25)",
        pink: "0 4px 24px -4px oklch(0.82 0.08 5 / 0.20)",
        card: "0 2px 20px -2px oklch(0.68 0.14 5 / 0.10)",
        gold: "0 4px 24px -4px oklch(0.82 0.08 5 / 0.25)",
        maroon: "0 4px 24px -4px oklch(0.68 0.14 5 / 0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
