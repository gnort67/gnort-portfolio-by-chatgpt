import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content } from "../data/content";

const themes = ["lime", "blue", "violet", "orange", "rose", "cyan", "amber", "green"];
const fonts = [
  { id: "be", label: "Be Vietnam Pro", value: "'Be Vietnam Pro', sans-serif" },
  { id: "inter", label: "Inter", value: "Inter, sans-serif" },
  { id: "space", label: "Space Grotesk", value: "'Space Grotesk', sans-serif" }
];

const randomDailyTheme = () => {
  const day = Math.floor(Date.now() / 86400000);
  return themes[day % themes.length];
};

const initial = {
  mode: localStorage.getItem("gnort-mode") || "system",
  theme: localStorage.getItem("gnort-theme") || randomDailyTheme(),
  font: localStorage.getItem("gnort-font") || "be",
  scale: Number(localStorage.getItem("gnort-scale") || 1),
  lang: localStorage.getItem("gnort-lang") || "en"
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(initial);
  const t = content[settings.lang];

  useEffect(() => {
    Object.entries(settings).forEach(([key, value]) => localStorage.setItem(`gnort-${key}`, value));
    document.documentElement.dataset.mode = settings.mode;
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.style.setProperty("--font-family", fonts.find(f => f.id === settings.font)?.value);
    document.documentElement.style.setProperty("--font-scale", settings.scale);
  }, [settings]);

  const update = (key, value) => setSettings(s => ({ ...s, [key]: value }));
  const daily = () => update("theme", randomDailyTheme());

  const value = useMemo(() => ({ settings, update, daily, t, themes, fonts }), [settings, t]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);