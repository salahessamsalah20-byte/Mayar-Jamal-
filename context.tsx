import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { dict } from "./i18n";
import type { Dict, Lang } from "./i18n";

type Theme = "light" | "dark";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; theme: Theme; setTheme: (t: Theme) => void; t: Dict };

const AppCtx = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(AppCtx);

// Smooth cross-fade when the whole UI changes (theme / language)
function transition(fn: () => void) {
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition) d.startViewTransition(() => flushSync(fn));
  else fn();
}

const read = <T extends string>(key: string, fallback: T, allowed: T[]): T => {
  try {
    const v = localStorage.getItem(key) as T | null;
    if (v && allowed.includes(v)) return v;
  } catch {
    /* ignore */
  }
  return fallback;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => read<Lang>("miar-lang", "ar", ["ar", "en"]));
  const [theme, setThemeState] = useState<Theme>(() => read<Theme>("miar-theme", "light", ["light", "dark"]));
  const t = dict[lang];

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.docTitle;
    try { localStorage.setItem("miar-lang", lang); } catch { /* ignore */ }
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", theme === "dark" ? "#08080a" : "#fbfbfd");
    try { localStorage.setItem("miar-theme", theme); } catch { /* ignore */ }
  }, [theme]);

  const setLang = useCallback((l: Lang) => transition(() => setLangState(l)), []);
  const setTheme = useCallback((th: Theme) => transition(() => setThemeState(th)), []);

  const value = useMemo(() => ({ lang, setLang, theme, setTheme, t }), [lang, setLang, theme, setTheme, t]);
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
