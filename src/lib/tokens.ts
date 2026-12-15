/**
 * Single source of truth for the "tabletop scrapbook" visual system.
 * Dark ink is the primary design; light is a warm-paper alternate, not an inversion.
 * Tailwind maps these CSS variables in src/app/globals.css via @theme inline.
 */
export type ThemeName = "light" | "dark";

export const tokens = {
  color: {
    dark: {
      paper: "#0E1210",
      "paper-deep": "#161B18",
      ink: "#EDE6D6",
      "ink-soft": "#CFC9BA",
      moss: "#5F7D55",
      "moss-soft": "rgba(95, 125, 85, 0.16)",
      muted: "#8C917F",
      contour: "#4C554A",
      signal: "#E8503A",
      "signal-ink": "#F0705C",
      marigold: "#E9B23A",
      teal: "#5FB0A8",
      cream: "#EDE6D6",
      "cream-deep": "#E3DAC5",
      "cream-ink": "#1B1D17",
      rule: "rgba(237, 230, 214, 0.13)",
      "rule-strong": "rgba(237, 230, 214, 0.3)",
      wash: "#1C221E",
      shadow: "rgba(0, 0, 0, 0.55)",
      "on-accent": "#0E1210",
    },
    light: {
      paper: "#EDE4CF",
      "paper-deep": "#E2D6BB",
      ink: "#171B16",
      "ink-soft": "#34382F",
      moss: "#3F5B3A",
      "moss-soft": "rgba(63, 91, 58, 0.13)",
      muted: "#5E5E4C",
      contour: "#8A8B74",
      signal: "#C53B26",
      "signal-ink": "#A62F1C",
      marigold: "#9C6B08",
      teal: "#2E736D",
      cream: "#F5EEDD",
      "cream-deep": "#E9DFC9",
      "cream-ink": "#1B1D17",
      rule: "rgba(23, 27, 22, 0.15)",
      "rule-strong": "rgba(23, 27, 22, 0.32)",
      wash: "#E5DAC1",
      shadow: "rgba(40, 32, 20, 0.24)",
      "on-accent": "#EDE6D6",
    },
  },
  radius: "2px",
  layout: {
    max: "90rem",
    gutter: "clamp(1.25rem, 4vw, 4rem)",
    sectionPad: "clamp(5rem, 10vw, 9rem)",
    headerHeight: "4.25rem",
  },
  motion: {
    duration: "0.7s",
    ease: "cubic-bezier(0.22, 1, 0.36, 1)",
    revealDistance: 24,
  },
  grainOpacity: 0.05,
} as const;

export type ThemePalette = typeof tokens.color.dark;

export function getPalette(theme: ThemeName): ThemePalette {
  return tokens.color[theme] as ThemePalette;
}

function declarations(values: Record<string, string>): string {
  return Object.entries(values)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** CSS injected once in the root layout. No-JS users still get the dark design. */
export function themeCss(): string {
  const dark = declarations(tokens.color.dark);
  const light = declarations(tokens.color.light);
  const layout = declarations({
    "shell-max": tokens.layout.max,
    gutter: tokens.layout.gutter,
    "section-pad": tokens.layout.sectionPad,
    "header-height": tokens.layout.headerHeight,
    radius: tokens.radius,
    "grain-opacity": String(tokens.grainOpacity),
    ease: tokens.motion.ease,
    "motion-duration": tokens.motion.duration,
  });

  return [
    `:root{${dark}${layout}}`,
    `:root.light{${light}}`,
    `@media (prefers-color-scheme: light){:root:not(.dark){${light}}}`,
  ].join("");
}
