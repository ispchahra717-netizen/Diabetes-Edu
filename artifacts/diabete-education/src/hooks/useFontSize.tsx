import { createContext, useContext, useState, useEffect, ReactNode } from "react";

const MIN = 14;
const MAX = 26;
const STEP = 2;
const DEFAULT = 16;
const KEY = "app-font-size";

interface FontSizeContextType {
  fontSize: number;
  increase: () => void;
  decrease: () => void;
}

const FontSizeContext = createContext<FontSizeContextType>({
  fontSize: DEFAULT,
  increase: () => {},
  decrease: () => {},
});

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState<number>(() => {
    const stored = localStorage.getItem(KEY);
    return stored ? Number(stored) : DEFAULT;
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem(KEY, String(fontSize));
  }, [fontSize]);

  const increase = () => setFontSize((s) => Math.min(s + STEP, MAX));
  const decrease = () => setFontSize((s) => Math.max(s - STEP, MIN));

  return (
    <FontSizeContext.Provider value={{ fontSize, increase, decrease }}>
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  return useContext(FontSizeContext);
}
