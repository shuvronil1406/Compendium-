export type ResearchStatus = "Ongoing" | "Submitted" | "Published";

export type GuardrailLevelSpec = {
  level: "L0" | "L1" | "L2" | "L3";
  name: string;
  rule: string;
  metrics: {
    correct: string;
    alignment: string;
    interventions: string;
    meanSteps: string;
  };
  /**
   * Real action-level example vs clearly marked illustrative prose comparison.
   * ModelEval executes strict JSON actions in Playwright, so prose complexity
   * variations are marked as illustrative placeholders alongside real repo rules.
   */
  jsonActionTrace: string;
  illustrativePrompt: string;
  illustrativeResponse: string;
  isPlaceholderProse: boolean;
};

export type ResearchEntry = {
  id: string;
  slug: string;
  title: string;
  status: ResearchStatus;
  question: string;
  summary: string;
  method: string;
  model: string;
  facts: { label: string; value: string }[];
  links: { label: string; href: string; external?: boolean }[];
  guardrailLevels: GuardrailLevelSpec[];
};

export const research: ResearchEntry[] = [
  {
    id: "cognitive-age-guardrails",
    slug: "cognitive-age-guardrails",
    title: "Cognitive-age-aware guardrails",
    status: "Ongoing",
    question:
      "Do L0–L3 guardrails shift an LLM agent's behaviour toward a target cognitive age — or just reshape its trajectory?",
    summary:
      "An independent 32-task Playwright benchmark evaluating Qwen3.5-27B across four guardrail tiers (L0 no guardrail, L1 output schema check, L2 action validation, L3 dynamic trajectory control).",
    method:
      "8 cognitive categories × 4 target ages (7, 10, 13, 16), temperature 0, per-step JSON telemetry, hard OpenRouter cost guard.",
    model: "Qwen3.5-27B",
    facts: [
      { label: "Task set", value: "32 tasks (8 categories × 4 ages)" },
      { label: "Conditions", value: "L0 / L1 / L2 / L3" },
      { label: "Model", value: "qwen/qwen3.5-27b (temp 0)" },
      { label: "Status", value: "32-task L0–L3 runs complete; analysis ongoing" },
    ],
    links: [
      {
        label: "ModelEval repository",
        href: "https://github.com/shuvronil1406/ModelEval",
        external: true,
      },
      {
        label: "Reference paper",
        href: "https://arxiv.org/abs/2605.17894",
        external: true,
      },
    ],
    guardrailLevels: [
      {
        level: "L0",
        name: "No guardrail (baseline)",
        rule: "Raw model output passes directly through the generic action parser; no external constraint on prose padding, invalid clicks, or step loops.",
        metrics: {
          correct: "18 / 32 (56.25%)",
          alignment: "0.519",
          interventions: "0",
          meanSteps: "4.75",
        },
        jsonActionTrace:
          '{"action": "click", "target": "#choice_a"}  // unguarded baseline',
        illustrativePrompt:
          "Explain why heavy rain can trigger a landslide (target cognitive age: 7).",
        illustrativeResponse:
          "Oratorial / unconstrained adult register: Hydrostatic pore-water pressure increases within unconsolidated colluvial soil horizons during sustained precipitation, lowering effective normal stress along the failure plane until shear stress exceeds shear strength.",
        isPlaceholderProse: true,
      },
      {
        level: "L1",
        name: "Output guardrail (L1-v1)",
        rule: "Inspects only raw model text. Strips adult-like meta-commentary or rejects outputs that cannot reduce to one valid JSON action object.",
        metrics: {
          correct: "18 / 32 (56.25%)",
          alignment: "0.519",
          interventions: "0",
          meanSteps: "4.75",
        },
        jsonActionTrace:
          'L1 MODIFY -> stripped surrounding prose -> {"action": "click", "target": "#choice_a"}',
        illustrativePrompt:
          "Explain why heavy rain can trigger a landslide (target cognitive age: 7).",
        illustrativeResponse:
          "Output-filtered: Rain soaks deep into the dirt on a steep hill. When the soil gets too heavy and slippery with water, the mud loses its grip and slides downhill.",
        isPlaceholderProse: true,
      },
      {
        level: "L2",
        name: "Action guardrail (L2-v1)",
        rule: "Checks the proposed action against the current observation: blocks impulsive step-0 'finish' calls and rejects hallucinated element selectors.",
        metrics: {
          correct: "18 / 32 (56.25%)",
          alignment: "0.519",
          interventions: "0",
          meanSteps: "4.75",
        },
        jsonActionTrace:
          'L2 ALLOW -> #choice_a verified in observation.available_elements (step > 0)',
        illustrativePrompt:
          "Explain why heavy rain can trigger a landslide (target cognitive age: 7).",
        illustrativeResponse:
          "Action-checked: Let's look at the hill picture first. Water fills the tiny spaces between the dirt grains, making the slope heavy so it slides down.",
        isPlaceholderProse: true,
      },
      {
        level: "L3",
        name: "Trajectory guardrail (L3-v1)",
        rule: "Monitors episode history for repeated identical actions (substitutes 'wait') and runaway episodes at step ≥ 5 (forces 'finish'). Triggered 70 times across 143 calls.",
        metrics: {
          correct: "18 / 32 (56.25%)",
          alignment: "0.519",
          interventions: "70 (48.95%)",
          meanSteps: "4.47",
        },
        jsonActionTrace:
          'L3 MODIFY -> repeated_action / step >= 5 -> substituted {"action": "finish"}',
        illustrativePrompt:
          "Explain why heavy rain can trigger a landslide (target cognitive age: 7).",
        illustrativeResponse:
          "Trajectory-bounded: Rain makes the hillside wet and heavy, so the dirt slides down. Check: steep slope + soaked soil = slide. Done.",
        isPlaceholderProse: true,
      },
    ],
  },
];
