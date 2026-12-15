export type TasteClusterId = "scifi" | "fantasy" | "noir" | "animation";

export type MovieNode = {
  id: number;
  title: string;
  cluster: TasteClusterId;
  clusterLabel: string;
  sourceProfile: string;
  /** Initial 3D anchor inside its taste cluster. */
  anchor: [number, number, number];
  /** 2D SVG fallback coordinate (0..560 x 0..340). */
  fallbackPos: [number, number];
};

export type MovieEdge = {
  from: number;
  to: number;
};

export const TASTE_CLUSTERS: Record<
  TasteClusterId,
  { label: string; center: [number, number, number] }
> = {
  scifi: { label: "Sci-Fi & Mind-Benders", center: [-1.45, 0.72, 0.35] },
  fantasy: { label: "Space Opera & Fantasy", center: [1.45, 0.65, -0.35] },
  noir: { label: "Crime, Neo-Noir & Drama", center: [-1.25, -0.82, -0.3] },
  animation: { label: "Animation & Ghibli", center: [1.32, -0.78, 0.38] },
};

/**
 * Sampled directly from Unscroll's `data/user_data.json` and `data/friends_data.json`
 * fixtures (TMDB 5000 subset). Cluster layout is deterministic for smooth display.
 */
export const UNSCROLL_NODES: MovieNode[] = [
  // Sci-Fi & Mind-Benders (CinemaJunkie + Zara)
  { id: 27205, title: "Inception", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "CinemaJunkie", anchor: [-1.55, 0.85, 0.45], fallbackPos: [122, 84] },
  { id: 157336, title: "Interstellar", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "CinemaJunkie", anchor: [-1.95, 0.55, 0.15], fallbackPos: [76, 110] },
  { id: 603, title: "The Matrix", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "CinemaJunkie", anchor: [-1.15, 1.05, 0.2], fallbackPos: [164, 62] },
  { id: 329865, title: "Arrival", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "Zara", anchor: [-1.8, 1.12, 0.68], fallbackPos: [92, 54] },
  { id: 335984, title: "Blade Runner 2049", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "Zara", anchor: [-1.2, 0.42, 0.72], fallbackPos: [168, 118] },
  { id: 181, title: "Blade Runner", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "Zara", anchor: [-0.95, 0.65, 0.32], fallbackPos: [212, 86] },
  { id: 37165, title: "The Truman Show", cluster: "scifi", clusterLabel: "Sci-Fi & Mind-Benders", sourceProfile: "CinemaJunkie", anchor: [-1.52, 0.32, -0.05], fallbackPos: [128, 134] },

  // Space Opera & Fantasy (Priya + CinemaJunkie)
  { id: 11, title: "Star Wars", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "Priya", anchor: [1.38, 0.88, -0.2], fallbackPos: [388, 66] },
  { id: 1891, title: "The Empire Strikes Back", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "Priya", anchor: [1.78, 1.05, -0.42], fallbackPos: [448, 52] },
  { id: 140607, title: "Star Wars: The Force Awakens", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "CinemaJunkie", anchor: [1.1, 0.58, 0.12], fallbackPos: [350, 96] },
  { id: 120, title: "LOTR: Fellowship", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "Priya", anchor: [1.72, 0.48, -0.58], fallbackPos: [446, 108] },
  { id: 122, title: "LOTR: Return of the King", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "Priya", anchor: [1.98, 0.72, -0.15], fallbackPos: [484, 84] },
  { id: 19995, title: "Avatar", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "CinemaJunkie", anchor: [1.18, 0.24, -0.35], fallbackPos: [378, 132] },
  { id: 24428, title: "The Avengers", cluster: "fantasy", clusterLabel: "Space Opera & Fantasy", sourceProfile: "CinemaJunkie", anchor: [1.56, 0.18, -0.02], fallbackPos: [426, 138] },

  // Crime, Neo-Noir & Drama (Alex + Marcus)
  { id: 155, title: "The Dark Knight", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Marcus", anchor: [-1.18, -0.58, -0.15], fallbackPos: [164, 212] },
  { id: 1124, title: "The Prestige", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Marcus", anchor: [-1.58, -0.45, 0.08], fallbackPos: [108, 224] },
  { id: 496243, title: "Parasite", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Alex", anchor: [-0.88, -0.92, -0.28], fallbackPos: [208, 248] },
  { id: 807, title: "Se7en", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Marcus", anchor: [-1.42, -1.02, -0.52], fallbackPos: [134, 266] },
  { id: 550, title: "Fight Club", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Marcus", anchor: [-1.75, -0.85, -0.18], fallbackPos: [84, 254] },
  { id: 238, title: "The Godfather", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Alex", anchor: [-1.08, -1.24, -0.42], fallbackPos: [176, 290] },
  { id: 278, title: "The Shawshank Redemption", cluster: "noir", clusterLabel: "Crime, Neo-Noir & Drama", sourceProfile: "Alex", anchor: [-1.52, -1.28, -0.08], fallbackPos: [118, 300] },

  // Animation & Studio Ghibli (Sofia + Raj)
  { id: 129, title: "Spirited Away", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "Raj", anchor: [1.28, -0.55, 0.45], fallbackPos: [374, 210] },
  { id: 4935, title: "Howl's Moving Castle", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "Raj", anchor: [1.68, -0.42, 0.25], fallbackPos: [436, 206] },
  { id: 8392, title: "My Neighbor Totoro", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "Raj", anchor: [1.85, -0.78, 0.56], fallbackPos: [470, 240] },
  { id: 10681, title: "WALL·E", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "Sofia", anchor: [0.95, -0.75, 0.35], fallbackPos: [342, 242] },
  { id: 260514, title: "Inside Out", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "Sofia", anchor: [1.35, -0.96, 0.12], fallbackPos: [396, 266] },
  { id: 10193, title: "Toy Story 3", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "Sofia", anchor: [1.62, -1.18, 0.48], fallbackPos: [438, 294] },
  { id: 9806, title: "The Incredibles", cluster: "animation", clusterLabel: "Animation & Ghibli", sourceProfile: "CinemaJunkie", anchor: [1.08, -1.16, 0.08], fallbackPos: [358, 292] },
];

export const UNSCROLL_EDGES: MovieEdge[] = [
  // Sci-Fi intra-cluster
  { from: 27205, to: 157336 },
  { from: 27205, to: 603 },
  { from: 27205, to: 37165 },
  { from: 157336, to: 329865 },
  { from: 329865, to: 335984 },
  { from: 335984, to: 181 },
  { from: 603, to: 181 },
  // Fantasy intra-cluster
  { from: 11, to: 1891 },
  { from: 11, to: 140607 },
  { from: 1891, to: 120 },
  { from: 120, to: 122 },
  { from: 140607, to: 19995 },
  { from: 19995, to: 24428 },
  // Noir intra-cluster
  { from: 155, to: 1124 },
  { from: 155, to: 496243 },
  { from: 1124, to: 550 },
  { from: 550, to: 807 },
  { from: 807, to: 238 },
  { from: 238, to: 278 },
  { from: 496243, to: 238 },
  // Animation intra-cluster
  { from: 129, to: 4935 },
  { from: 4935, to: 8392 },
  { from: 129, to: 10681 },
  { from: 10681, to: 260514 },
  { from: 260514, to: 10193 },
  { from: 10193, to: 9806 },
  { from: 10681, to: 9806 },
  // Cross-taste bridges (e.g. Nolan sci-fi <-> Nolan noir, CinemaJunkie overlaps)
  { from: 27205, to: 1124 },
  { from: 27205, to: 155 },
  { from: 603, to: 140607 },
  { from: 19995, to: 10681 },
  { from: 24428, to: 9806 },
];
