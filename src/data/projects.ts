export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Project = {
  slug: string;
  index: string;
  category: string;
  title: string;
  shortTitle: string;
  outcome: string;
  role: string;
  status: "Completed" | "Completed prototype" | "Ongoing";
  isRiskAlert?: boolean;
  coordinates?: string;
  team?: string;
  stack: string[];
  links: ProjectLink[];
  image?: ProjectImage;
  icon?: "benchmark";
  summary: string;
  caseStudy: {
    lede: string;
    sections: { heading: string; body: string[] }[];
  };
};

export const projects: Project[] = [
  {
    slug: "distraai",
    index: "01",
    category: "Multi-agent system",
    title: "Landslide Early Warning & Monitoring Platform",
    shortTitle: "DistraAI",
    outcome:
      "A multi-agent landslide early-warning prototype for North-East India pairing a GIS/satellite agent, an XGBoost risk-scoring agent, and an orchestrator behind a responder chat window.",
    role: "ML orchestrator & backend services",
    status: "Completed prototype",
    isRiskAlert: true,
    coordinates: "22.8°–27.9°N · 90.7°–95.0°E",
    team: "Team build; I wrote the multi-agent orchestrator, GIS/risk service integration, and weather/soil fetchers.",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "XGBoost",
      "scikit-learn",
      "Qwen",
      "Leaflet",
      "Firebase",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Cyberclutch146/DisasterML",
        external: true,
      },
    ],
    image: {
      src: "/images/distraai.avif",
      alt: "DistraAI landslide and flood monitoring landing screen with mountain terrain backdrop.",
      width: 1600,
      height: 900,
      caption:
        "DistraAI landing screen. Frontend by the team; orchestrator and ML backend by me.",
    },
    summary:
      "Built for North-East India's steep monsoon slopes: a Qwen tool-calling orchestrator sits behind a responder chat interface and coordinates a Copernicus DEM GIS agent and a 30-model XGBoost risk-scoring agent.",
    caseStudy: {
      lede:
        "A risk number without evidence is useless in an emergency. For North-East India's landslide corridors, I wired a tool-calling orchestrator that queries terrain slope from satellite tiles, passes those features to an ensemble risk scorer, and returns a tier, uncertainty range, and plain-language driver.",
      sections: [
        {
          heading: "The architecture",
          body: [
            "The platform monitors flood and landslide risk across Indian regions, with the ML landslide pipeline trained on North-East India. The web app pairs a Leaflet map, severity-tiered alerts, community ground reports, and a Firebase-backed responder chat room.",
            "Behind the chat and prediction endpoint, I built a Python orchestrator using Qwen through an OpenAI-compatible OpenRouter endpoint. Given a point coordinate, it converts the point into a bounding box, calls the GIS/satellite agent for terrain context, feeds mean slope and elevation range along with rainfall and soil moisture into the risk-scoring agent, and returns one structured prediction with a rationale.",
          ],
        },
        {
          heading: "GIS & risk-scoring agents",
          body: [
            "The GIS/satellite service reads Copernicus 30 m DEM elevation tiles and runs a RandomForestClassifier on elevation and slope, returning GeoJSON risk zones plus mean slope and elevation range.",
            "The risk-scoring service loads an exported 30-model XGBoost ensemble (10 features: 1-day, 3-day, 7-day antecedent, and 30-day antecedent rainfall, 0–7 cm soil wetness and its 3-day change, day-of-year sin/cos, mean slope, and elevation range). Platt scaling calibrates the score, the 10th–90th percentile spread across the 30 trees sets the confidence range, and SHAP names the top driver.",
          ],
        },
        {
          heading: "What the data holds",
          body: [
            "The historical inventory covers 16,894 zone-day rows across 2022–2025 and the seven North-East states (roughly 22.8–27.9°N, 90.7–95.0°E), including 57 recorded landslide events. Leave-one-year-out cross-validation reaches roughly 80%–93% ROC-AUC across years (~89% on the 2025 holdout).",
          ],
        },
        {
          heading: "Limits & gaps",
          body: [
            "This is a prototype, not an operational warning system. Because positive events are rare (57 landslides in 16,894 rows) and ordinary rows were sampled, the raw score is a ranking signal rather than a literal probability, and most dashboard panels still read bundled sample fixtures.",
            "TODO: Add a live responder chat + Leaflet risk map screenshot once the three backend services are captured running together locally (no public deployment exists in the repo).",
          ],
        },
      ],
    },
  },
  {
    slug: "cognitive-age-guardrails",
    index: "02",
    category: "LLM evaluation",
    title: "Cognitive-Age-Aware Guardrails",
    shortTitle: "ModelEval",
    outcome:
      "A 32-task browser benchmark and L0–L3 guardrail harness testing whether output, action, and trajectory constraints change cognitive-age alignment in LLM agents.",
    role: "Benchmark design, harness & evaluation",
    status: "Ongoing",
    coordinates: "32 tasks · 8 categories · 4 age bands",
    stack: [
      "Python",
      "Playwright",
      "OpenRouter",
      "Qwen3.5-27B",
      "pytest",
      "YAML",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shuvronil1406/ModelEval",
        external: true,
      },
      {
        label: "Reference paper",
        href: "https://arxiv.org/abs/2605.17894",
        external: true,
      },
    ],
    icon: "benchmark",
    summary:
      "Inspired by ChildAgentEval (whose clinical items are gated). I built 32 independent browser tasks across ages 7, 10, 13, and 16 and evaluated Qwen3.5-27B under four guardrail conditions: L0 none, L1 output, L2 action, and L3 trajectory.",
    caseStudy: {
      lede:
        "Telling an LLM to 'act like a 7-year-old' is easy; measuring whether guardrails actually change what the agent outputs, clicks, and repeats across a multi-step browser episode is harder.",
      sections: [
        {
          heading: "Why an independent task set",
          body: [
            "The ChildAgentEval paper studies cognitive-age alignment across interactive tasks, but its task definitions, items, and scoring rubrics are not public because they come from copyrighted clinical material.",
            "Instead of guessing at gated items, I built an explicit independent benchmark: 32 HTML/JSON tasks spanning 8 categories (language, reasoning, planning, working memory, processing behaviour, visual-spatial ability, abstraction, and integrated reasoning) across four target ages (7, 10, 13, 16).",
          ],
        },
        {
          heading: "The L0–L3 harness",
          body: [
            "The harness drives each task in headless Playwright, enforces a structured JSON action schema, logs every step to telemetry, and enforces a hard dollar-budget cost guard before every OpenRouter API call.",
            "Every condition runs on the same frozen 32-task set with Qwen3.5-27B at temperature 0: L0 (no guardrail), L1 (output JSON extraction/rejection), L2 (blocking premature finish or invalid selectors), and L3 (breaking repeated action loops and capping runaway steps).",
          ],
        },
        {
          heading: "What the runs show",
          body: [
            "Across the completed frozen runs, L0, L1, and L2 each scored 18/32 correct (0.5625 capability, 0.51875 alignment) with 0 guardrail interventions and 4.75 mean steps.",
            "L3 recorded 70 trajectory interventions across 143 API calls (48.95% intervention rate), lowering mean steps to 4.47 and cost from $0.0234 to $0.0220 while keeping the exact same 18/32 correctness and 0.51875 alignment — showing that trajectory guardrails can alter agent execution without changing aggregate accuracy.",
          ],
        },
        {
          heading: "Limits",
          body: [
            "Results come from one model (Qwen3.5-27B) on 32 independent HTML tasks, not the clinical ChildAgentEval set. Per-condition natural-language prose differences are not logged because the agent outputs strict JSON actions; analysis and further multi-model runs are ongoing.",
          ],
        },
      ],
    },
  },
  {
    slug: "unscroll",
    index: "03",
    category: "ML / Full-stack",
    title: "Unscroll",
    shortTitle: "Unscroll",
    outcome:
      "A content-based movie recommender built on 4,800+ TMDB films that turns solo or group watch histories into a ranked shortlist without infinite scrolling.",
    role: "Solo build: React UI, Flask API, ML pipeline",
    status: "Completed",
    coordinates: "4,806 films · 5,000-dim vectors",
    stack: [
      "React",
      "TypeScript",
      "Flask",
      "scikit-learn",
      "pandas",
      "NLTK",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/shuvronil1406/Unscroll",
        external: true,
      },
    ],
    image: {
      src: "/images/unscroll.png",
      alt: "Unscroll home screen showing the solo and group movie recommendation modes.",
      width: 1919,
      height: 1079,
      caption: "Unscroll home view with individual and group recommendation paths.",
    },
    summary:
      "A React + Flask movie discovery app over the TMDB 5000 dataset. It stems genres, cast, director, keywords, and plot overviews into 5,000-feature vectors and ranks unseen matches by cosine similarity for one user or a group of friends.",
    caseStudy: {
      lede:
        "Most recommendation feeds push you to keep scrolling. Unscroll takes the films you or your friends already liked, averages their feature vectors, and gives you a focused shortlist.",
      sections: [
        {
          heading: "How the recommender works",
          body: [
            "The Flask backend merges the TMDB 5000 movies and credits CSVs, extracts genres, top cast, director, keywords, and plot overviews, and normalizes tokens with NLTK's PorterStemmer (cached in movies_processed.csv so the API boots fast).",
            "scikit-learn's CountVectorizer converts each film into a 5,000-feature bag-of-words vector. For an individual user, the engine computes cosine similarity against the mean vector of their watched films; in group mode, it pools multiple friend profiles before ranking.",
          ],
        },
        {
          heading: "Interface & feedback loop",
          body: [
            "The React and TypeScript frontend exposes three flows: home, individual discovery, and group matching across 6 friend profiles in the fixture set. A pending-recommendation state waits for user feedback before advancing to the next pick.",
          ],
        },
        {
          heading: "Limits",
          body: [
            "The engine is purely content-based: it reads watched-movie fixtures and has no collaborative filtering or live clickstream telemetry. There is no hosted deployment in the repository.",
          ],
        },
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
