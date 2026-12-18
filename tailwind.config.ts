import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Noto Sans SC",
          "Noto Sans JP",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "#F5F7FA",
        surface: "#FFFFFF",
        well: "#EEF2F6",
        ink: {
          primary: "#0B1320",
          secondary: "#475569",
          muted: "#64748B",
        },
        brand: {
          DEFAULT: "#0F3D5E",
          hover: "#0A2B43",
        },
        profit: {
          DEFAULT: "#047857",
          soft: "#ECFDF5",
        },
        fee: {
          DEFAULT: "#BE123C",
          soft: "#FFF1F2",
        },
      },
      boxShadow: {
        ledger:
          "0 1px 2px rgba(11, 19, 32, 0.04), 0 8px 24px -12px rgba(11, 19, 32, 0.06)",
        whisper: "0 -4px 20px rgba(11, 19, 32, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
