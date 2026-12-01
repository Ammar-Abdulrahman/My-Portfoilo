"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Palette = "blue" | "green";
export type Mode = "dark" | "light";

type ThemeContextValue = {
  palette: Palette;
  mode: Mode;
  setPalette: (palette: Palette) => void;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
  togglePalette: () => void;
};

const STORAGE_KEY = "portfolio-theme";

const ThemeContext = createContext<ThemeContextValue | null>(null);

const getStoredTheme = (): { palette: Palette; mode: Mode } => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { palette: "blue", mode: "dark" };
    const parsed = JSON.parse(raw) as { palette?: Palette; mode?: Mode };
    return {
      palette: parsed.palette === "green" ? "green" : "blue",
      mode: parsed.mode === "light" ? "light" : "dark",
    };
  } catch {
    return { palette: "blue", mode: "dark" };
  }
};

const applyThemeAttrs = (palette: Palette, mode: Mode) => {
  const root = document.documentElement;
  root.setAttribute("data-palette", palette);
  root.setAttribute("data-mode", mode);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ palette, mode }));
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [palette, setPaletteState] = useState<Palette>("blue");
  const [mode, setModeState] = useState<Mode>("dark");

  useEffect(() => {
    const stored = getStoredTheme();
    setPaletteState(stored.palette);
    setModeState(stored.mode);
    applyThemeAttrs(stored.palette, stored.mode);
  }, []);

  useEffect(() => {
    applyThemeAttrs(palette, mode);
  }, [palette, mode]);

  const setPalette = useCallback((next: Palette) => {
    setPaletteState(next);
  }, []);

  const setMode = useCallback((next: Mode) => {
    setModeState(next);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const togglePalette = useCallback(() => {
    setPaletteState((prev) => (prev === "blue" ? "green" : "blue"));
  }, []);

  const value = useMemo(
    () => ({
      palette,
      mode,
      setPalette,
      setMode,
      toggleMode,
      togglePalette,
    }),
    [palette, mode, setPalette, setMode, toggleMode, togglePalette],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
