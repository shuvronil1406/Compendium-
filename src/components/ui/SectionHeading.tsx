import type { ReactNode } from "react";
import { RevealWords } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Segment = {
  text: string;
  italic?: boolean;
  className?: string;
};

type SectionHeadingProps = {
  kicker: string;
  title?: ReactNode;
  segments?: Segment[];
  note?: ReactNode;
  meta?: string;
  id?: string;
  className?: string;
};

export function SectionHeading({
  kicker,
  title,
  segments,
  note,
  meta,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-12 gap-x-4 gap-y-5 md:gap-x-6",
        className,
      )}
    >
      <div className="col-span-12 md:col-span-3">
        <p className="section-kicker">{kicker}</p>
        {meta ? <p className="coord mt-1.5">{meta}</p> : null}
      </div>
      <div className="col-span-12 md:col-span-5">
        {segments ? (
          <RevealWords
            id={id}
            segments={segments}
            className="display-md text-balance"
          />
        ) : (
          <h2 id={id} className="display-md text-balance">
            {title}
          </h2>
        )}
      </div>
      {note ? (
        <div className="col-span-12 md:col-span-4">
          <div className="max-w-sm text-[0.95rem] leading-relaxed text-muted">
            {note}
          </div>
        </div>
      ) : null}
    </div>
  );
}
