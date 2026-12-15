import { cn } from "@/lib/utils";

export function ResearchGlyph({ className }: { className?: string }) {
  const columns = 8;
  const rows = 4;
  const active = new Set([0, 5, 10, 15, 16, 21, 26, 31, 3, 12, 20, 29]);

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-paper-deep",
        className,
      )}
      role="img"
      aria-label="A 32-task benchmark matrix: 8 categories across 4 cognitive-age bands."
    >
      <div className="absolute inset-4 border border-rule" />
      <div
        className="relative grid gap-5"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: columns * rows }).map((_, index) => (
          <span
            key={index}
            className={cn(
              "size-3 rounded-full",
              active.has(index) ? "bg-moss" : "bg-ink/20",
            )}
          />
        ))}
      </div>
      <span className="coord absolute bottom-4 left-4 text-[0.625rem]">
        8 × 4 · 32 tasks
      </span>
      <span className="coord absolute right-4 bottom-4 text-[0.625rem]">
        L0–L3
      </span>
    </div>
  );
}
