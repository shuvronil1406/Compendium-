export type NerCity = {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
  /** Illustrative exposure term, not a model output. */
  exposure: number;
  reason: string;
};

/**
 * Eight North-East India cities used for the terrain field notes.
 * Coordinates are real; the risk numbers are ILLUSTRATIVE because the
 * rainfall dataset and risk-agent outputs are not committed in this repo.
 */
export const NER_CITIES: NerCity[] = [
  {
    id: "guwahati",
    name: "Guwahati",
    state: "Assam",
    lat: 26.1445,
    lon: 91.7362,
    exposure: 0.42,
    reason: "Valley edge with steep flanking hills and heavy monsoon runoff.",
  },
  {
    id: "shillong",
    name: "Shillong",
    state: "Meghalaya",
    lat: 25.5788,
    lon: 91.8933,
    exposure: 0.55,
    reason: "High rainfall plateau with shallow, saturated soil on the escarpment.",
  },
  {
    id: "imphal",
    name: "Imphal",
    state: "Manipur",
    lat: 24.817,
    lon: 93.9368,
    exposure: 0.38,
    reason: "Valley basin ringed by hills; localised slope failures after long rain.",
  },
  {
    id: "aizawl",
    name: "Aizawl",
    state: "Mizoram",
    lat: 23.7271,
    lon: 92.7176,
    exposure: 0.62,
    reason: "Very steep ridge settlement with high antecedent-rain exposure.",
  },
  {
    id: "agartala",
    name: "Agartala",
    state: "Tripura",
    lat: 23.8315,
    lon: 91.2868,
    exposure: 0.46,
    reason: "Low relief but heavy monsoon totals and clay-rich soils.",
  },
  {
    id: "itanagar",
    name: "Itanagar",
    state: "Arunachal Pradesh",
    lat: 27.0844,
    lon: 93.6053,
    exposure: 0.58,
    reason: "Himalayan foothill slopes with rapid elevation change.",
  },
  {
    id: "kohima",
    name: "Kohima",
    state: "Nagaland",
    lat: 25.6751,
    lon: 94.1086,
    exposure: 0.5,
    reason: "Ridge-top city with cut slopes and seasonal road failures.",
  },
  {
    id: "silchar",
    name: "Silchar",
    state: "Assam",
    lat: 24.8333,
    lon: 92.7789,
    exposure: 0.35,
    reason: "Floodplain setting; landslide exposure sits on the surrounding hills.",
  },
];

/** Illustrative risk curve: rainfall drives the score, exposure shifts the base. */
export function riskFor(city: NerCity, rainfall: number): number {
  const rain = Math.max(0, Math.min(100, rainfall)) / 100;
  return Math.max(0.04, Math.min(0.98, city.exposure * 0.55 + rain * 0.62 - 0.08));
}

export function riskLabel(risk: number): "Low" | "Watch" | "High" {
  if (risk >= 0.66) return "High";
  if (risk >= 0.4) return "Watch";
  return "Low";
}

export function riskColor(risk: number): string {
  if (risk >= 0.66) return "#E8503A";
  if (risk >= 0.4) return "#E9B23A";
  return "#5FB0A8";
}

/** Theme-aware colour for HTML surfaces. */
export function riskCssColor(risk: number): string {
  if (risk >= 0.66) return "var(--signal)";
  if (risk >= 0.4) return "var(--marigold)";
  return "var(--teal)";
}
