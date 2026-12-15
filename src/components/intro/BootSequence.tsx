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
    const timer = window.setTimeout(() => setDone(true), 12000);
    return () => window.clearTimeout(timer);
  }, [done, reduceMotion]);

  // Let the hero (and anything else) start its entrance as the intro fades.
  const reveal = useCallback(() => {
    const root = document.documentElement;
    if (root.classList.contains("boot-revealed")) return;
    root.classList.add("boot-revealed");
    window.dispatchEvent(new Event("boot:reveal"));
  }, []);

  useEffect(() => {
    if (!done) return;
    reveal();
    document.documentElement.classList.add("boot-done");
    window.dispatchEvent(new Event("boot:done"));
  }, [done, reveal]);

  const finish = useCallback(() => {
    const timeline = timelineRef.current;
    reveal();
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
  }, [reveal]);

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
        // Quote card: 4.5s total (0.0s -> 4.5s)
        .to(
          quoteRef.current,
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: "power2.out" },
          0,
        )
        .to(
          quoteRef.current,
          { scale: 1.015, duration: 3.65, ease: "none" },
          0.85,
        )
        .to(
          quoteRef.current,
          { autoAlpha: 0, y: -6, duration: 0.7, ease: "power2.inOut" },
          3.8,
        )
        // Welcome card: 1.5s total after a brief black beat (4.7s -> 6.2s)
        .to(
          welcomeRef.current,
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
          4.7,
        )
        .to(
          welcomeRef.current,
          { scale: 1.015, duration: 1.0, ease: "none" },
          5.2,
        )
        .to(
          welcomeRef.current,
          { autoAlpha: 0, y: -4, duration: 0.45, ease: "power2.inOut" },
          5.75,
        )
        // Start the page reveal while the black curtain dissolves.
        .call(reveal, [], 6.15)
        .to(
          rootRef.current,
          { autoAlpha: 0, duration: 0.85, ease: "power2.inOut" },
          6.15,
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
