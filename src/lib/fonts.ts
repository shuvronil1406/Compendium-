import localFont from "next/font/local";

export const boska = localFont({
  src: [
    {
      path: "../assets/fonts/Boska-Variable.woff2",
      weight: "200 900",
      style: "normal",
    },
    {
      path: "../assets/fonts/Boska-Italic-Variable.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--font-boska",
  fallback: ["Fraunces", "Georgia", "Times New Roman", "serif"],
  display: "swap",
  preload: true,
});

export const switzer = localFont({
  src: [
    {
      path: "../assets/fonts/Switzer-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../assets/fonts/Switzer-Italic-Variable.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-switzer",
  fallback: ["Schibsted Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
  display: "swap",
  preload: true,
});

export const martianMono = localFont({
  src: [
    {
      path: "../assets/fonts/MartianMono-Variable.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  variable: "--font-martian",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
  display: "swap",
  preload: true,
});
