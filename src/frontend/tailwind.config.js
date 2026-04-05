/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        cormorant: ["Cormorant Garamond", "Georgia", "serif"],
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
        wine: {
          DEFAULT: "oklch(var(--wine) / <alpha-value>)",
          dark: "oklch(var(--wine-dark) / <alpha-value>)",
          light: "oklch(var(--wine-light) / <alpha-value>)",
          pale: "oklch(var(--wine-pale) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "oklch(var(--gold) / <alpha-value>)",
          dark: "oklch(var(--gold-dark) / <alpha-value>)",
          light: "oklch(var(--gold-light) / <alpha-value>)",
        },
        rose: {
          dust: "oklch(var(--rose-dust) / <alpha-value>)",
          pale: "oklch(var(--rose-pale) / <alpha-value>)",
          /* legacy compat */
          DEFAULT: "oklch(var(--wine) / <alpha-value>)",
          dark: "oklch(var(--wine-dark) / <alpha-value>)",
          light: "oklch(var(--rose-dust) / <alpha-value>)",
        },
        ivory: "oklch(var(--ivory) / <alpha-value>)",
        "footer-bg": "oklch(var(--footer-bg) / <alpha-value>)",
        "text-rich": "oklch(var(--text-rich) / <alpha-value>)",
        "text-muted": "oklch(var(--text-muted) / <alpha-value>)",
        /* Legacy aliases */
        blush: {
          DEFAULT: "oklch(var(--rose-pale) / <alpha-value>)",
          light: "oklch(var(--ivory) / <alpha-value>)",
        },
        maroon: {
          DEFAULT: "oklch(var(--wine) / <alpha-value>)",
          dark: "oklch(var(--wine-dark) / <alpha-value>)",
          light: "oklch(var(--wine-light) / <alpha-value>)",
        },
        "text-dark": "oklch(var(--text-rich) / <alpha-value>)",
        "text-light": "oklch(var(--ivory) / <alpha-value>)",
        "warm-gray": "oklch(var(--text-muted) / <alpha-value>)",
        "rose-dark": "oklch(var(--wine-dark) / <alpha-value>)",
        "rose-light": "oklch(var(--rose-dust) / <alpha-value>)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        wine: "0 4px 28px -4px oklch(0.35 0.12 8 / 0.30)",
        gold: "0 4px 28px -4px oklch(0.82 0.09 75 / 0.40)",
        card: "0 2px 20px -2px oklch(0.35 0.12 8 / 0.08), 0 1px 4px oklch(0.35 0.12 8 / 0.04)",
        luxury: "0 8px 40px -8px oklch(0.35 0.12 8 / 0.25), 0 2px 8px oklch(0.35 0.12 8 / 0.06)",
        /* legacy compat */
        rose: "0 4px 24px -4px oklch(0.35 0.12 8 / 0.25)",
        pink: "0 4px 24px -4px oklch(0.78 0.08 10 / 0.20)",
        maroon: "0 4px 24px -4px oklch(0.35 0.12 8 / 0.25)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, oklch(0.82 0.09 75), oklch(0.65 0.10 68))",
        "wine-gradient": "linear-gradient(135deg, oklch(0.35 0.12 8), oklch(0.22 0.09 8))",
        "ivory-gradient": "linear-gradient(135deg, oklch(0.97 0.012 60), oklch(0.93 0.018 40))",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
