import { cn } from "@/lib/utils";

/** Irregular hand-drawn pen underline for notebook emphasis words. */
export function HandUnderline({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none block h-[0.28em] w-full overflow-visible text-moss",
        className,
      )}
    >
      <path
        d="M2 10.5 C46 4.5, 98 11.2, 148 6.4 C178 3.6, 202 7.8, 218 5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Small hand-sketched topographic ridge doodle for margin annotations. */
export function ContourDoodle({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 44"
      className={cn("h-9 w-20 text-contour", className)}
    >
      <path
        d="M4 34 C18 22, 30 28, 44 16 C56 6, 70 14, 92 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M10 38 C24 29, 38 34, 52 24 C64 16, 74 22, 90 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.48"
      />
      <circle cx="52" cy="14" r="2.2" fill="var(--signal)" />
    </svg>
  );
}

/** Loose hand-drawn arrow that points down-right toward the next section. */
export function HandArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 90"
      className={cn("h-20 w-24 text-muted", className)}
    >
      <path
        d="M8 8 C30 12, 52 26, 62 46 C70 62, 84 70, 104 72"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M92 60 C98 66, 103 70, 106 73 C100 76, 94 80, 89 84"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn circle scribble for circling a word or a stamp. */
export function CircleScribble({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 90"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 h-full w-full text-signal", className)}
    >
      <path
        d="M104 10 C54 4, 12 24, 10 46 C8 70, 58 84, 108 80 C158 76, 194 58, 188 36 C182 14, 140 4, 94 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}
