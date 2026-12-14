import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nocturne palette (DESIGN.md §2).
        ink: "#131714",
        moss: "#1D2620",
        ivory: "#F3EFE8",
        sand: "#EAE5DB",
        stone2: "#E4DED3",
        bronze: "#B8935A",
        // Bronze for text on light grounds (5.4:1 on ivory). Plain bronze is for
        // fills and for text on ink.
        "bronze-ink": "#7A5C2C",
        text: "#161916",
        muted: "#5B574F",
        "muted-dark": "#A7A296",
        "body-dark": "#B4AFA3",
        // Legacy names, remapped so older markup still lands in the palette.
        primary: "#161916",
        "primary-dark": "#000000",
        "primary-light": "#3A3F3A",
        accent: "#B8935A",
        "accent-dark": "#7A5C2C",
        "accent-light": "#D4B98A",
        surface: "#EAE5DB",
        "surface-alt": "#E4DED3",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "Georgia", "serif"],
      },
    },
  },
  // Blog posts render markdown inside `prose`; without the plugin those classes
  // compile to nothing and articles lose paragraph spacing and list bullets.
  plugins: [typography],
};
export default config;
