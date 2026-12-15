import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { cn } from "@/lib/utils";

export function WorkRow({
  project,
  hideInlineOnDesktop = false,
  onHover,
}: {
  project: Project;
  hideInlineOnDesktop?: boolean;
  onHover?: (active: boolean) => void;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="View"
      onPointerEnter={() => onHover?.(true)}
      onPointerLeave={() => onHover?.(false)}
      onFocus={() => onHover?.(true)}
      onBlur={() => onHover?.(false)}
      className="work-row group grid grid-cols-12 gap-x-4 gap-y-6 border-t border-rule py-10 md:gap-x-6 md:py-14"
      aria-label={`${project.title}: ${project.outcome}`}
    >
      <div className="col-span-12 flex items-baseline justify-between md:col-span-2 md:block">
        <span className="coord block">{project.index}</span>
        {project.coordinates ? (
          <span className="coord mt-1.5 block text-[0.625rem] opacity-85">
            {project.coordinates}
          </span>
        ) : null}
      </div>

      <div
        className={cn(
          "col-span-12 min-w-0",
          hideInlineOnDesktop ? "md:col-span-9" : "md:col-span-5",
        )}
      >
        <p className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
          <span
            className={project.isRiskAlert ? "signal-dot" : "moss-dot"}
            aria-hidden="true"
          />
          <span className={project.isRiskAlert ? "text-signal-ink" : "text-moss"}>
            {project.category}
          </span>
          <span aria-hidden="true" className="text-contour">
            /
          </span>
          <span>{project.status}</span>
        </p>

        <h3 className="display-md transition-transform duration-500 ease-[var(--ease)] group-hover:translate-x-1.5">
          {project.title}
        </h3>

        <p className="mt-3.5 max-w-[46ch] text-[1.02rem] leading-relaxed text-ink-soft">
          {project.outcome}
        </p>

        <dl className="mt-6 grid max-w-2xl grid-cols-1 gap-x-6 gap-y-2 border-t border-rule pt-3.5 text-[0.875rem] sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-muted">Role</dt>
            <dd className="mt-0.5 text-ink-soft">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Stack</dt>
            <dd className="mt-0.5 text-ink-soft">
              {project.stack.slice(0, 4).join(" · ")}
            </dd>
          </div>
        </dl>

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
          Read case study
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-moss transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.5}
          />
        </span>
      </div>

      <div
        className={cn(
          "col-span-12 md:col-span-4 md:col-start-9",
          hideInlineOnDesktop && "md:hidden",
        )}
      >
        <div className="work-preview">
          <ProjectPreview project={project} />
        </div>
      </div>
    </Link>
  );
}
