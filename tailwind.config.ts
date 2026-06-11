import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./public/**/*.html"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary-fixed": "#ffddb5",
        "on-secondary-fixed": "#2a1800",
        "surface-dim": "#e7d7c8",
        "surface-container": "#fbebdb",
        "surface-container-low": "#fff1e5",
        "on-secondary-container": "#795420",
        "on-primary-container": "#694200",
        "tertiary": "#006684",
        "surface": "#fff8f4",
        "on-primary-fixed": "#2a1800",
        "background": "#fff8f4",
        "primary": "#845400",
        "on-error": "#ffffff",
        "secondary-container": "#ffcb8b",
        "surface-container-high": "#f5e6d6",
        "on-background": "#221a11",
        "tertiary-fixed-dim": "#66d3ff",
        "on-tertiary": "#ffffff",
        "on-tertiary-fixed": "#001f2a",
        "inverse-surface": "#382f24",
        "error": "#ba1a1a",
        "inverse-on-surface": "#feeede",
        "on-tertiary-container": "#005168",
        "on-secondary-fixed-variant": "#62400c",
        "tertiary-fixed": "#bde9ff",
        "surface-container-highest": "#f0e0d0",
        "secondary-fixed": "#ffddb6",
        "surface-variant": "#f0e0d0",
        "surface-bright": "#fff8f4",
        "inverse-primary": "#ffb958",
        "tertiary-container": "#0bc9ff",
        "on-tertiary-fixed-variant": "#004d64",
        "error-container": "#ffdad6",
        "on-secondary": "#ffffff",
        "on-surface-variant": "#534433",
        "on-error-container": "#93000a",
        "outline": "#857460",
        "on-surface": "#221a11",
        "secondary-fixed-dim": "#f0be7f",
        "primary-container": "#ffa808",
        "surface-container-lowest": "#ffffff",
        "outline-variant": "#d8c3ac",
        "secondary": "#7d5722",
        "primary-fixed-dim": "#ffb958",
        "surface-tint": "#845400",
        "on-primary": "#ffffff",
        "on-primary-fixed-variant": "#643f00"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      spacing: {
        "xl": "32px",
        "md": "16px",
        "xs": "4px",
        "base": "8px",
        "sm": "8px",
        "gutter": "16px",
        "lg": "24px"
      },
      fontFamily: {
        "headline-lg": ["var(--font-arimo)", "sans-serif"],
        "headline-md": ["var(--font-arimo)", "sans-serif"],
        "label-md": ["var(--font-bodoni)", "serif"],
        "body-md": ["var(--font-domine)", "serif"],
        "body-lg": ["var(--font-domine)", "serif"]
      },
      fontSize: {
        "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "label-md": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "500" }],
        "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }]
      }
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ],
};
export default config;
