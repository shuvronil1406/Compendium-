export const profile = {
  name: "Shuvronil",
  fullName: "Shuvronil Ganguly",
  identity: "Full-stack products, powered by AI.",
  currently: {
    label: "Currently",
    text: "Designing benchmark tasks and running evaluations for cognitive-age-aware LLM guardrails.",
  },
  bio: [
    "I'm Shuvronil Ganguly, a third-year B.Tech CSE (AI) student in India. I build full-stack web products with machine learning and language models inside them.",
    "I usually start from a messy constraint — 16,894 historical landslide rows across North-East India, 4,800 movies that need to collapse into one group shortlist, or a benchmark paper whose original items are behind a clinical gate — and work until the data pipeline, backend, and interface all hold together.",
    "Outside code, I shoot and edit video. Cutting footage teaches the same thing as editing an interface: leave only what carries weight.",
  ],
  location: "India",
  coordinates: "22.8°–27.9°N · 90.7°–95.0°E",
  education: "Third-year B.Tech, Computer Science & Engineering (AI)",
  contactNote:
    "Write if you want to talk about full-stack engineering, AI workflows, or any of the builds below.",
  skills: [
    {
      label: "Full-stack",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
      ],
    },
    {
      label: "AI & ML pipelines",
      items: [
        "Python",
        "Tool-calling orchestration",
        "OpenRouter",
        "XGBoost",
        "scikit-learn",
        "Flask",
        "FastAPI",
        "Leaflet",
      ],
    },
    {
      label: "Evaluation & testing",
      items: [
        "Benchmark design",
        "Playwright",
        "Guardrail harnesses",
        "Cost guards",
        "pytest",
      ],
    },
  ],
} as const;

export type Profile = typeof profile;
