"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  if (!resolvedTheme) {
    return (
      <div className="h-9 w-28 rounded-full border border-[var(--border-soft)] bg-[var(--surface-elevated)] opacity-0" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface-elevated)] px-4 py-2 text-sm"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-[var(--j-gold)]" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[var(--j-gold)]" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
