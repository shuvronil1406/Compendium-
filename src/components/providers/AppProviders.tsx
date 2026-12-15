"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type ThemeName = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
};

type MotionContextValue = {
  reduceMotion: boolean;
  toggleMotion: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const MotionContext = createContext<MotionContextValue | null>(null);

function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  const dark = theme === "dark";
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

/**
 * Theme lives on <html> (set by the boot script before paint), so the DOM is
 * the store. useSyncExternalStore keeps React in step without a mount effect.
 */
const themeListeners = new Set<() => void>();

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

function notifyTheme() {
  themeListeners.forEach((listener) => listener());
}

function getThemeSnapshot(): ThemeName {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getThemeServerSnapshot(): ThemeName {
  return "dark";
}

/**
 * Same idea for motion: the class on <html> and localStorage are the store.
 * A user who already prefers reduced motion gets the right state after
 * hydration, without a server/client mismatch on the toggle.
 */
const motionListeners = new Set<() => void>();
let motionMedia: MediaQueryList | null = null;

function notifyMotion() {
  motionListeners.forEach((listener) => listener());
}

function handleSystemMotionChange() {
  if (window.localStorage.getItem("motion")) return;
  const next = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.toggle("reduce-motion", next);
  notifyMotion();
}

function subscribeMotion(listener: () => void) {
  motionListeners.add(listener);
  if (!motionMedia) {
    motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionMedia.addEventListener("change", handleSystemMotionChange);
  }
  return () => {
    motionListeners.delete(listener);
  };
}

function getMotionSnapshot(): boolean {
  const stored = window.localStorage.getItem("motion");
  if (stored === "reduced") return true;
  if (stored === "full") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getMotionServerSnapshot(): boolean {
  return false;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const reduceMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (window.localStorage.getItem("theme")) return;
      applyTheme(media.matches ? "dark" : "light");
      notifyTheme();
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const setTheme = useCallback((next: ThemeName) => {
    applyTheme(next);
    window.localStorage.setItem("theme", next);
    notifyTheme();
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
    const next = getThemeSnapshot();
    window.localStorage.setItem("theme", next);
    notifyTheme();
  }, [theme]);

  const toggleMotion = useCallback(() => {
    const next = !reduceMotion;
    document.documentElement.classList.toggle("reduce-motion", next);
    window.localStorage.setItem("motion", next ? "reduced" : "full");
    notifyMotion();
  }, [reduceMotion]);

  const themeValue = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [setTheme, theme, toggleTheme],
  );
  const motionValue = useMemo(
    () => ({ reduceMotion, toggleMotion }),
    [reduceMotion, toggleMotion],
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <MotionContext.Provider value={motionValue}>
        {children}
      </MotionContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside AppProviders");
  return context;
}

export function useMotionPreference() {
  const context = useContext(MotionContext);
  if (!context) {
    throw new Error("useMotionPreference must be used inside AppProviders");
  }
  return context;
}
