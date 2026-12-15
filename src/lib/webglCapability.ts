"use client";

import { useEffect, useState, type RefObject } from "react";
import { useMotionPreference } from "@/components/providers/AppProviders";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

export function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!context) return false;
    const lose = context.getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function isLowPowerDevice(): boolean {
  const nav = navigator as NavigatorWithMemory;
  return (
    (typeof nav.hardwareConcurrency === "number" &&
      nav.hardwareConcurrency <= 2) ||
    (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2)
  );
}

export type WebGLTier = "off" | "standard" | "high";

export type SceneCapability = {
  status: "pending" | "ready" | "off";
  tier: WebGLTier;
  nearViewport: boolean;
  inViewport: boolean;
  tabVisible: boolean;
};

export function useSceneCapability(
  containerRef: RefObject<HTMLElement | null>,
  options?: { delayMs?: number; rootMargin?: string },
): SceneCapability {
  const { reduceMotion } = useMotionPreference();
  const [status, setStatus] = useState<"pending" | "ready" | "off">("pending");
  const [tier, setTier] = useState<WebGLTier>("off");
  const [nearViewport, setNearViewport] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const delayMs = options?.delayMs ?? 280;
  const rootMargin = options?.rootMargin ?? "220px 0px";

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin },
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInViewport(visible);
      },
      { threshold: 0.01 },
    );

    nearObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      nearObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [containerRef, rootMargin]);

  useEffect(() => {
    if (reduceMotion) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
      const id = window.setTimeout(() => {
        setTier("off");
        setStatus("off");
      }, 0);
      return () => window.clearTimeout(id);
    }

    let frame = 0;
    const timer = window.setTimeout(() => {
      frame = window.requestAnimationFrame(() => {
        if (isLowPowerDevice() || !supportsWebGL()) {
          setTier("off");
          setStatus("off");
          return;
        }
        const cores = navigator.hardwareConcurrency ?? 4;
        setTier(cores >= 8 ? "high" : "standard");
        setStatus("ready");
      });
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [delayMs, reduceMotion]);

  if (reduceMotion) {
    return {
      status: "off",
      tier: "off",
      nearViewport,
      inViewport: false,
      tabVisible,
    };
  }

  return {
    status,
    tier,
    nearViewport,
    inViewport,
    tabVisible,
  };
}
