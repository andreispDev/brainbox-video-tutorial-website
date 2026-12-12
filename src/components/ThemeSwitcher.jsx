import { useEffect, useState } from "react";
import { IconCard, IconLamp, IconMoon } from "./icons";

const THEMES = [
  { id: "reading", label: "Reading room", Icon: IconLamp },
  { id: "night", label: "Night stacks", Icon: IconMoon },
  { id: "index", label: "Index card", Icon: IconCard },
];

export function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "reading");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("bb-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="flex items-center p-1 rounded-full"
      style={{ border: "1px solid var(--line)" }}
    >
      {THEMES.map((t) => {
        const on = theme === t.id;
        return (
          <button
            key={t.id}
            role="radio"
            aria-checked={on}
            aria-label={t.label}
            title={t.label}
            onClick={() => setTheme(t.id)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={
              on
                ? { backgroundColor: "var(--accent)", color: "var(--accent-ink)" }
                : { color: "var(--muted)" }
            }
          >
            <t.Icon size={16} />
          </button>
        );
      })}
    </div>
  );
}
