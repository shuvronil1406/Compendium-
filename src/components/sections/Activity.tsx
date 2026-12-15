import { ArrowUpRight } from "lucide-react";
import { ActivityHeatmap } from "@/components/ui/ActivityHeatmap";
import { Reveal } from "@/components/motion/Reveal";
import {
  computeStreaks,
  getGithubActivity,
  getLeetcodeActivity,
} from "@/lib/activity";
import { social } from "@/data/social";

function formatUpdated(value: string | null): string {
  if (!value) return "not captured yet";
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export async function Activity() {
  const [github, leetcode] = await Promise.all([
    getGithubActivity(),
    getLeetcodeActivity(),
  ]);
  const githubStreaks = computeStreaks(github.days);
  const leetcodeStreaks = computeStreaks(leetcode.days);
  const linkedin = social.links.find((link) => link.label === "LinkedIn");

  return (
    <section
      id="activity"
      aria-labelledby="activity-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="activity-title"
            className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]"
          >
            The <em>paper trail.</em>
          </h2>
          <p className="max-w-[38ch] text-sm leading-relaxed text-muted">
            Pulled server-side and cached. If an API is down or a token is
            missing, the committed snapshot is shown instead.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="paper-cut paper-shadow h-full rotate-[-0.5deg] p-5 sm:p-6">
              <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-cream-ink/20 pb-3">
                <h3 className="font-display text-2xl text-cream-ink">GitHub</h3>
                <span className="mono text-[0.625rem] text-cream-ink/70">
                  @{github.login} · {github.source}
                </span>
              </header>

              <div className="mt-5">
                <ActivityHeatmap
                  days={github.days}
                  label="GitHub contributions"
                  tone="paper"
                />
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-cream-ink/20 pt-3">
                <div>
                  <dt className="text-[0.625rem] text-cream-ink/70">Total</dt>
                  <dd className="mono mt-0.5 text-lg text-cream-ink">
                    {github.total}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] text-cream-ink/70">Streak</dt>
                  <dd className="mono mt-0.5 text-lg text-cream-ink">
                    {githubStreaks.current}d
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] text-cream-ink/70">Longest</dt>
                  <dd className="mono mt-0.5 text-lg text-cream-ink">
                    {githubStreaks.longest}d
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-[0.625rem] text-cream-ink/70">
                Last updated {formatUpdated(github.lastUpdated)}.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="paper-cut-dark ink-panel paper-shadow h-full rotate-[0.6deg] p-5 sm:p-6">
              <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
                <h3 className="font-display text-2xl text-ink">LeetCode</h3>
                <span className="mono text-[0.625rem] text-muted">
                  {leetcode.username === "TODO"
                    ? "username needed"
                    : `@${leetcode.username}`}{" "}
                  · {leetcode.source}
                </span>
              </header>

              <div className="mt-5">
                <ActivityHeatmap
                  days={leetcode.days}
                  label="LeetCode submissions"
                  tone="ink"
                />
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-rule pt-3">
                <div>
                  <dt className="text-[0.625rem] text-muted">Solved</dt>
                  <dd className="mono mt-0.5 text-lg text-ink">
                    {leetcode.solved}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] text-muted">Streak</dt>
                  <dd className="mono mt-0.5 text-lg text-ink">
                    {leetcode.streak || leetcodeStreaks.current}d
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] text-muted">Active days</dt>
                  <dd className="mono mt-0.5 text-lg text-ink">
                    {leetcode.activeDays}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-[0.625rem] text-muted">
                Last updated {formatUpdated(leetcode.lastUpdated)}. Unofficial
                endpoint; it may break without notice.
              </p>
            </article>
          </Reveal>
        </div>

        {linkedin ? (
          <Reveal className="mt-6">
            <a
              href={linkedin.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="Open"
              className="link-line inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              LinkedIn profile
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
