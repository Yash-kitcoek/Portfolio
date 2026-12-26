import { useLayoutEffect, useState } from "react";
import { Palette, X } from "lucide-react";

// The colours for each id are in styles.css, under [data-theme="..."].
const themes = [
  { id: "amber", label: "Amber" },
  { id: "violet", label: "Violet" },
  { id: "blue", label: "Blue" },
  { id: "green", label: "Green" },
  { id: "rose", label: "Rose" },
];

// localStorage throws when the visitor blocks site data; the picker still works without it.
function readSaved() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

export function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => themes.find((t) => t.id === readSaved())?.id ?? "amber");

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Not saved: the choice lasts until the page is reloaded.
    }
  }, [theme]);

  return (
    <div className="fixed bottom-20 right-5 sm:bottom-24 sm:right-8 z-40 flex flex-col items-end gap-3">
      {open && (
        <div id="theme-panel" className="glass-strong rounded-2xl p-4">
          <p className="text-sm font-medium mb-3">Change the colour</p>
          <div className="grid gap-1">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                aria-pressed={theme === t.id}
                className={`flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-white/10 ${theme === t.id ? "bg-white/10 text-foreground" : "text-muted-foreground"}`}
              >
                <span
                  data-theme={t.id}
                  className="w-6 h-6 rounded-full"
                  style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
                />
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close colour picker" : "Change site colour"}
        aria-expanded={open}
        aria-controls="theme-panel"
        className="w-11 h-11 sm:w-12 sm:h-12 grid place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow"
      >
        {open ? <X className="w-5 h-5" /> : <Palette className="w-5 h-5" />}
      </button>
    </div>
  );
}
