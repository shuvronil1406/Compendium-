"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const { reduceMotion } = useMotionPreference();
  const year = new Date().getFullYear();

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-rule">
      <div className="shell py-12 md:py-16">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-6">
          <div className="col-span-12 md:col-span-5">
            <p className="font-display text-2xl tracking-[-0.02em]">
              {siteConfig.fullName}
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Full-stack products, powered by AI.
            </p>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="mb-3 text-sm font-medium text-ink">Elsewhere</p>
            <div className="flex flex-col items-start gap-2 text-sm">
              <a
                href="https://github.com/shuvronil1406"
                target="_blank"
                rel="noreferrer"
                className="link-line text-ink-soft"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/shuvronil-ganguly"
                target="_blank"
                rel="noreferrer"
                className="link-line text-ink-soft"
              >
                LinkedIn
              </a>
              <a
                href="https://x.com/Shuvronil_1406"
                target="_blank"
                rel="noreferrer"
                className="link-line text-ink-soft"
              >
                X
              </a>
            </div>
          </div>

          <div className="col-span-6 md:col-span-2">
            <p className="mb-3 text-sm font-medium text-ink">Sections</p>
            <div className="flex flex-col items-start gap-2 text-sm">
              <Link href="/#work" className="link-line text-ink-soft">
                Work
              </Link>
              <Link href="/#research" className="link-line text-ink-soft">
                Research
              </Link>
              <Link href="/#about" className="link-line text-ink-soft">
                About
              </Link>
              <Link href="/#contact" className="link-line text-ink-soft">
                Contact
              </Link>
            </div>
          </div>

          <div className="col-span-12 flex items-end justify-between border-t border-rule pt-5 md:col-span-2 md:border-0 md:pt-0">
            <p className="coord">© {year}</p>
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={backToTop}
                className="inline-flex size-11 items-center justify-center border border-rule text-ink transition-colors hover:border-rule-strong hover:bg-wash"
                aria-label="Back to top"
              >
                <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </button>
            </Magnetic>
          </div>
        </div>

        <details className="group mt-10 border-t border-rule pt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-xs text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            <span className="mono inline-block transition-transform group-open:rotate-90">
              +
            </span>
            Colophon
          </summary>
          <div className="mt-4 grid grid-cols-12 gap-x-4 gap-y-4 md:gap-x-6">
            <p className="col-span-12 max-w-2xl text-sm leading-relaxed text-muted md:col-span-7">
              Set in Boska, Switzer, and Martian Mono. Built with Next.js,
              GSAP, and React Three Fiber. Project descriptions are written from
              the source repositories.
            </p>
            <p className="col-span-12 text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
              Ink <span className="coord text-ink">#0E1210</span>, paper{" "}
              <span className="coord text-ink">#EDE6D6</span>, signal{" "}
              <span className="coord text-signal">#E8503A</span>, marigold{" "}
              <span className="coord text-marigold">#E9B23A</span>.
            </p>
          </div>
        </details>
      </div>
    </footer>
  );
}
