"use client";

import { useState } from "react";
import type { ActivityDay } from "@/lib/activity";

const CELL = 11;
const GAP = 3;

function weekday(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

function monthLabel(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleString("en", {
    month: "short",
    timeZone: "UTC",
  });
}

export function ActivityHeatmap({
  days,
  label,
}: {
  days: ActivityDay[];
  label: string;
}) {
  const [active, setActive] = useState<ActivityDay | null>(null);

  const weeks: (ActivityDay | null)[][] = [];
  let week: (ActivityDay | null)[] = [];
  if (days.length) {
    const firstDow = weekday(days[0].date);
    for (let i = 0; i < firstDow; i += 1) week.push(null);
    for (const day of days) {
      week.push(day);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length) {
      while (week.length < 7) week.push(null);
      weeks.push(week);
    }
  } else {
    for (let i = 0; i < 52; i += 1) weeks.push(new Array(7).fill(null));
  }

  const max = Math.max(1, ...days.map((day) => day.count));
  const width = Math.max(1, weeks.length) * (CELL + GAP);
  const height = 7 * (CELL + GAP) + 14;

  const monthMarks: { x: number; label: string }[] = [];
  let lastMonth = "";
  weeks.forEach((column, index) => {
    const firstDay = column.find(Boolean);
    if (!firstDay) return;
    const month = monthLabel(firstDay.date);
    if (month !== lastMonth) {
      lastMonth = month;
      monthMarks.push({ x: index * (CELL + GAP), label: month });
    }
  });

  return (
    <figure>
      <svg
        role="img"
        aria-label={`${label}: ${days.reduce((sum, day) => sum + day.count, 0)} recorded contributions over the last year`}
        viewBox={`0 0 ${Math.max(width, 40)} ${height}`}
        className="block h-auto w-full overflow-visible"
        onMouseLeave={() => setActive(null)}
      >
        {monthMarks.map((mark, index) =>
          index % 2 === 0 ? (
            <text
              key={`${mark.label}-${mark.x}`}
              x={mark.x}
              y={8}
              className="fill-[var(--muted)]"
              style={{ fontSize: 7, fontFamily: "var(--font-mono)" }}
            >
              {mark.label}
            </text>
          ) : null,
        )}
        {weeks.map((column, x) =>
          column.map((day, y) => {
            if (!day) {
              return (
                <rect
                  key={`empty-${x}-${y}`}
                  x={x * (CELL + GAP)}
                  y={y * (CELL + GAP) + 14}
                  width={CELL}
                  height={CELL}
                  rx={1.5}
                  fill="var(--moss)"
                  opacity={0.06}
                />
              );
            }
            const ratio = day.count / max;
            const fill = ratio >= 0.66 ? "var(--signal)" : "var(--moss)";
            const opacity =
              day.count === 0 ? 0.13 : 0.32 + Math.min(0.68, ratio * 0.68);
            return (
              <rect
                key={day.date}
                x={x * (CELL + GAP)}
                y={y * (CELL + GAP) + 14}
                width={CELL}
                height={CELL}
                rx={1.5}
                fill={fill}
                opacity={opacity}
                onMouseEnter={() => setActive(day)}
                onFocus={() => setActive(day)}
                tabIndex={-1}
              >
                <title>{`${day.date}: ${day.count}`}</title>
              </rect>
            );
          }),
        )}
      </svg>
      <figcaption
        aria-live="polite"
        className="mono mt-2 min-h-4 text-[0.625rem] text-muted"
      >
        {active
          ? `${active.date} · ${active.count} ${active.count === 1 ? "entry" : "entries"}`
          : days.length
            ? "Hover a square for a date and count."
            : "No snapshot yet. Set the env vars to fetch real activity."}
      </figcaption>
    </figure>
  );
}
