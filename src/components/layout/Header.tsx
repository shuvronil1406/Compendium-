"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="shell flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Shuvronil — home"
          className="group inline-flex min-h-11 items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-moss transition-transform duration-500 group-hover:scale-125"
          />
          <span className="font-display text-[1.25rem] leading-none tracking-[-0.02em]">
            Shuvronil
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const active =
              item.label === "Work" && pathname.startsWith("/work");
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.18} className="hidden sm:inline-flex">
            <MotionToggle />
          </Magnetic>
          <Magnetic strength={0.18}>
            <ThemeToggle />
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center border border-rule text-ink transition-colors hover:border-rule-strong hover:bg-wash md:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          "border-t border-rule bg-paper md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="shell flex flex-col py-4"
        >
          {navItems.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex min-h-14 items-center justify-between border-b border-rule py-2"
            >
              <span className="flex items-baseline gap-3">
                <span className="coord">0{idx + 1}</span>
                <span className="font-display text-3xl tracking-[-0.03em]">
                  {item.label}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          ))}
          <div className="flex items-center justify-between gap-4 pt-5">
            <p className="text-sm text-muted">Motion preference</p>
            <MotionToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
