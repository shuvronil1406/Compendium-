import {
  siExpress,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siHuggingface,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPandas,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

type Skill = { label: string; icon?: SimpleIcon };

const GROUPS: { label: string; note: string; items: Skill[] }[] = [
  {
    label: "Frontend",
    note: "interfaces and the odd 3D canvas",
    items: [
      { label: "React", icon: siReact },
      { label: "Next.js", icon: siNextdotjs },
      { label: "TypeScript", icon: siTypescript },
      { label: "Tailwind", icon: siTailwindcss },
      { label: "Three.js", icon: siThreedotjs },
    ],
  },
  {
    label: "Backend",
    note: "APIs, data, and the boring parts that hold",
    items: [
      { label: "Node.js", icon: siNodedotjs },
      { label: "Express", icon: siExpress },
      { label: "MongoDB", icon: siMongodb },
      { label: "FastAPI", icon: siFastapi },
      { label: "Flask", icon: siFlask },
    ],
  },
  {
    label: "AI / ML",
    note: "models, evaluation, and a lot of CSV",
    items: [
      { label: "Python", icon: siPython },
      { label: "PyTorch", icon: siPytorch },
      { label: "Transformers", icon: siHuggingface },
      { label: "scikit-learn", icon: siScikitlearn },
      { label: "pandas", icon: siPandas },
    ],
  },
  {
    label: "Tools",
    note: "version control and where it lives",
    items: [
      { label: "Git", icon: siGit },
      { label: "GitHub", icon: siGithub },
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="skills-title"
            className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]"
          >
            The <em>sticker sheet.</em>
          </h2>
          <p className="max-w-[36ch] text-sm leading-relaxed text-muted">
            Only tools that show up in my repositories or in the builds on this
            page. No logo wall for its own sake.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group, groupIndex) => (
            <div
              key={group.label}
              className="relative rotate-[var(--tilt)] border border-dashed border-rule-strong/60 p-4"
              style={
                {
                  "--tilt": `${groupIndex % 2 === 0 ? -0.7 : 0.6}deg`,
                } as React.CSSProperties
              }
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl tracking-[-0.02em]">
                  {group.label}
                </h3>
                <span className="mono text-[0.625rem] text-muted">
                  0{groupIndex + 1}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {group.note}
              </p>

              <ul className="mt-5 flex flex-wrap items-center gap-3">
                {group.items.map((item, index) => (
                  <li key={item.label}>
                    <span
                      className="sticker"
                      style={
                        {
                          "--tilt": `${((index % 4) - 1.5) * 2.4}deg`,
                          "--brand": item.icon ? `#${item.icon.hex}` : "var(--signal)",
                        } as React.CSSProperties
                      }
                      title={item.label}
                    >
                      {item.icon ? (
                        <svg
                          viewBox="0 0 24 24"
                          role="img"
                          aria-label={`${item.label} logo`}
                          fill="currentColor"
                        >
                          <path d={item.icon.path} />
                        </svg>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="font-display text-2xl italic"
                        >
                          {item.label.slice(0, 2)}
                        </span>
                      )}
                      <span className="sticker-label">{item.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
