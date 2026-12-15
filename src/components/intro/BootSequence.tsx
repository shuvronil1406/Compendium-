"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { nextQuote, type Quote } from "@/data/quotes";

gsap.registerPlugin(useGSAP);

let cachedQuote: Quote | null = null;
const quoteListeners = new Set<() => void>();

function subscribeQuote(listener: () => void) {
  quoteListeners.add(listener);
  return () => {
    quoteListeners.delete(listener);
  };
}

function getQuoteSnapshot(): Quote | null {
  if (typeof window === "undefined") return null;
  if (!cachedQuote) cachedQuote = nextQuote();
  return cachedQuote;
}

function getQuoteServerSnapshot(): Quote | null {
  return null;
}

export function BootSequence() {
  const { reduceMotion } = useMotionPreference();
  const [done, setDone] = useState(false);
  const quote = useSyncExternalStore(
    subscribeQuote,
    getQuoteSnapshot,
    getQuoteServerSnapshot,
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Keep the page still and out of the tab order while the intro is up.
  useEffect(() => {
    if (reduceMotion || done) return;

    const root = document.documentElement;
    root.classList.add("boot-lock");

    const regions = [
      document.querySelector("header"),
      document.getElementById("main"),
      document.querySelector("footer"),
    ].filter((element): element is HTMLElement => Boolean(element));

    regions.forEach((element) => element.setAttribute("inert", ""));

    return () => {
      root.classList.remove("boot-lock");
      regions.forEach((element) => element.removeAttribute("inert"));
    };
  }, [done, reduceMotion]);

  // If anything goes wrong, never leave the site behind a curtain.
  useEffect(() => {
    if (reduceMotion || done) return;
    const timer = window.setTimeout(() => setDone(true), 9000);
    return () => window.clearTimeout(timer);
  }, [done, reduceMotion]);

  // Let the hero (and anything else) start its entrance after the intro.
  useEffect(() => {
    if (!done) return;
    document.documentElement.classList.add("boot-done");
    window.dispatchEvent(new Event("boot:done"));
  }, [done]);

  const finish = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline) {
      setDone(true);
      return;
    }
    timeline.kill();
    timelineRef.current = null;
    gsap.to(rootRef.current, {
      autoAlpha: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => setDone(true),
    });
  }, []);

  useGSAP(
    () => {
      if (reduceMotion || !quote || !rootRef.current) return;

      const timeline = gsap.timeline({
        onComplete: () => setDone(true),
      });
      timelineRef.current = timeline;

      gsap.set(quoteRef.current, { autoAlpha: 0, y: 10, scale: 0.985 });
      gsap.set(welcomeRef.current, { autoAlpha: 0, y: 10, scale: 0.985 });

      timeline
        // Quote card: 3.0s total (0.0s -> 3.0s)
        .to(
          quoteRef.current,
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: "power2.out" },
          0,
        )
        .to(
          quoteRef.current,
          { scale: 1.015, duration: 2.15, ease: "none" },
          0.85,
        )
        .to(
          quoteRef.current,
          { autoAlpha: 0, y: -6, duration: 0.7, ease: "power2.inOut" },
          2.3,
        )
        // Welcome card: 1.5s total after a brief black beat (3.2s -> 4.7s)
        .to(
          welcomeRef.current,
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
          3.2,
        )
        .to(
          welcomeRef.current,
          { scale: 1.015, duration: 1.0, ease: "none" },
          3.7,
        )
        .to(
          welcomeRef.current,
          { autoAlpha: 0, y: -4, duration: 0.45, ease: "power2.inOut" },
          4.25,
        )
        // Dissolve from black into the site
        .to(
          rootRef.current,
          { autoAlpha: 0, duration: 0.85, ease: "power2.inOut" },
          4.65,
        );

      return () => {
        timeline.kill();
        timelineRef.current = null;
      };
    },
    { dependencies: [quote, reduceMotion], scope: rootRef },
  );

  useEffect(() => {
    if (reduceMotion) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finish, reduceMotion]);

  if (reduceMotion || done) return null;

  return (
    <div
      ref={rootRef}
      className="boot"
      role="dialog"
      aria-modal="true"
      aria-label="Site introduction"
      onClick={finish}
    >
      <div className="boot-inner shell">
        <div className="boot-stage">
          <div ref={quoteRef} className="boot-quote">
            {quote ? (
              <blockquote>
                <p className="boot-quote-text">{quote.text}</p>
                <cite className="boot-quote-author">— {quote.author}</cite>
              </blockquote>
            ) : null}
          </div>

          <div ref={welcomeRef} className="boot-welcome">
            <p className="boot-welcome-title">
              Welcome<span className="boot-accent">.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
