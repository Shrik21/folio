"use client";

import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import { Sun, Moon, Monitor } from "lucide-react";

const options = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [open, setOpen] = useState(false);

  /* Avoid hydration mismatch — render a placeholder until mounted */
  if (!mounted) {
    return (
      <button
        type="button"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-raised"
        aria-label="Toggle theme"
        disabled
      >
        <Monitor className="h-4 w-4" />
      </button>
    );
  }

  const current = options.find((o) => o.value === theme) ?? options[2];
  const CurrentIcon = current.Icon;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        className="inline-flex h-9 items-center gap-2 rounded-lg px-2 text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
        aria-label={`Theme: ${current.label}. Click to change.`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <CurrentIcon className="h-4 w-4" />
        {!compact && <span className="text-sm">{current.label}</span>}
      </button>

      {open && (
        <>
          {/* Backdrop to close on outside click */}
          <div className="fixed inset-0 z-40" aria-hidden="true" onClick={() => setOpen(false)} />
          <ul
            role="listbox"
            aria-label="Theme options"
            className="absolute right-0 top-full z-50 mt-1 min-w-36 rounded-lg border border-border bg-surface p-1 shadow-lg"
          >
            {options.map(({ value, label, Icon }) => (
              <li key={value} role="option" aria-selected={theme === value}>
                <button
                  type="button"
                  onClick={() => {
                    setTheme(value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                    theme === value
                      ? "bg-accent-muted text-accent font-medium"
                      : "text-foreground hover:bg-surface-raised"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
