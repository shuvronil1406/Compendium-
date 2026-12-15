import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal, ParallaxImage } from "@/components/motion/Reveal";
import { ResearchGlyph } from "@/components/ui/ResearchGlyph";
import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Case study not found" };
  }

  return {
    title: `${project.shortTitle} — ${project.category}`,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${project.title} — ${project.category}`,
      description: project.summary,
      url: `${siteConfig.url}/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.category}`,
      description: project.summary,
    },
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.5rem)] leading-[1.06] tracking-[-0.025em]">
      {children}
    </h2>
  );
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <article>
      <header className="shell pt-8 pb-10 md:pt-12 md:pb-14">
        <Link
          href="/#work"
          className="link-line inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="coord">{project.index}</span>
          <span className="inline-flex items-center gap-2 border border-rule px-2.5 py-0.5 text-xs font-medium text-ink">
            <span
              className={project.isRiskAlert ? "signal-dot" : "moss-dot"}
              aria-hidden="true"
            />
            {project.status}
          </span>
          {project.coordinates ? (
            <span className="coord">{project.coordinates}</span>
          ) : null}
        </div>

        <h1 className="display-lg mt-5 max-w-[16ch] text-balance">
          {project.title}
        </h1>

        <p className="mt-6 max-w-[54ch] text-[clamp(1.05rem,1.6vw,1.3rem)] leading-relaxed text-ink-soft">
          {project.outcome}
        </p>

        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-5 border-t border-rule pt-5 md:gap-x-6">
          <div className="col-span-6 md:col-span-3">
            <p className="mb-1 text-xs font-medium text-muted">Role</p>
            <p className="text-sm text-ink-soft">{project.role}</p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="mb-1 text-xs font-medium text-muted">Category</p>
            <p className="text-sm text-ink-soft">{project.category}</p>
          </div>
          <div className="col-span-12 md:col-span-3">
            <p className="mb-1 text-xs font-medium text-muted">Stack</p>
            <p className="text-sm leading-relaxed text-ink-soft">
              {project.stack.join(" · ")}
            </p>
          </div>
          <div className="col-span-12 md:col-span-2 md:col-start-11">
            <p className="mb-1 text-xs font-medium text-muted">Repository</p>
            <div className="flex flex-col items-start gap-1">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  className="link-line inline-flex items-center gap-1 text-sm text-ink"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 text-moss"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="shell">
        {project.image ? (
          <Reveal>
            <figure>
              <ParallaxImage className="relative aspect-[16/9] w-full border border-rule">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1440px) 92vw, 1320px"
                  className="scale-105 object-cover"
                />
              </ParallaxImage>
              <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-muted">
                <span>{project.image.caption}</span>
                <span className="coord">{project.index}</span>
              </figcaption>
            </figure>
          </Reveal>
        ) : (
          <Reveal>
            <figure>
              <div className="aspect-[16/8] w-full border border-rule">
                <ResearchGlyph />
              </div>
              <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-muted">
                <span>
                  32-task matrix (8 categories × 4 age bands). No public product
                  screenshot.
                </span>
                <span className="coord">{project.index}</span>
              </figcaption>
            </figure>
          </Reveal>
        )}
      </div>

      <div className="shell section-pad">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 md:gap-x-6">
          <aside className="col-span-12 md:col-span-3">
            <div className="md:sticky md:top-[calc(var(--header-height)+2rem)]">
              <p className="border-b border-rule pb-3 text-sm font-medium text-ink">
                Summary
              </p>
              <dl className="mt-1">
                <div className="border-b border-rule py-3">
                  <dt className="mb-1 text-xs font-medium text-muted">Role</dt>
                  <dd className="text-sm text-ink-soft">{project.role}</dd>
                </div>
                <div className="border-b border-rule py-3">
                  <dt className="mb-1 text-xs font-medium text-muted">
                    Status
                  </dt>
                  <dd className="text-sm text-ink-soft">{project.status}</dd>
                </div>
                {project.team ? (
                  <div className="border-b border-rule py-3">
                    <dt className="mb-1 text-xs font-medium text-muted">
                      Scope
                    </dt>
                    <dd className="text-sm text-ink-soft">{project.team}</dd>
                  </div>
                ) : null}
                <div className="border-b border-rule py-3">
                  <dt className="mb-1 text-xs font-medium text-muted">Stack</dt>
                  <dd className="text-sm leading-relaxed text-ink-soft">
                    {project.stack.join(" / ")}
                  </dd>
                </div>
                <div className="border-b border-rule py-3">
                  <dt className="mb-1 text-xs font-medium text-muted">Links</dt>
                  <dd className="flex flex-col items-start gap-1.5">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="link-line inline-flex items-center gap-1 text-sm text-ink"
                      >
                        {link.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-moss"
                          strokeWidth={1.5}
                        />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-muted">
                All figures and capabilities are drawn directly from the source
                repository.
              </p>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <p className="max-w-[54ch] font-display text-[clamp(1.45rem,2.5vw,2.1rem)] leading-[1.28] tracking-[-0.02em] text-ink">
              {project.caseStudy.lede}
            </p>

            <div className="mt-12 space-y-12">
              {project.caseStudy.sections.map((section) => (
                <Reveal key={section.heading}>
                  <section>
                    <SectionTitle>{section.heading}</SectionTitle>
                    <div className="prose-editorial mt-4 max-w-[62ch]">
                      {section.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <nav aria-label="Next case study" className="border-t border-rule">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group shell flex flex-wrap items-end justify-between gap-6 py-10 md:py-16"
        >
          <div>
            <p className="coord mb-3">Next · {nextProject.index}</p>
            <p className="display-md max-w-[20ch] transition-transform duration-500 group-hover:translate-x-1.5">
              {nextProject.title}
            </p>
          </div>
          <span className="mb-2 inline-flex items-center gap-2 text-sm text-muted">
            Read next
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 text-moss transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </span>
        </Link>
      </nav>
    </article>
  );
}
