import Image from "next/image";
import type { Project } from "@/data/projects";
import { ResearchGlyph } from "@/components/ui/ResearchGlyph";
import { cn } from "@/lib/utils";

export function ProjectPreview({
  project,
  className,
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden border border-rule bg-paper-deep",
        className,
      )}
    >
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, 32vw"
          className="preview-image object-cover"
        />
      ) : (
        <ResearchGlyph />
      )}
    </div>
  );
}
