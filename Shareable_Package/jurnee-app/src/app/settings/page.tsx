"use client";

import { useState } from "react";
import { useTheme } from "next-themes";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [aiFiles, setAiFiles] = useState(true);
  const [aiTracking, setAiTracking] = useState(false);
  const [apiKey, setApiKey] = useState("");

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
          Theme & Layout
        </p>
        <h1 className="text-2xl font-semibold">Appearance</h1>
        <div className="mt-4 flex flex-wrap gap-4">
          {(["dark", "light"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              className={`rounded-2xl border px-6 py-3 text-sm font-semibold ${theme === mode ? "bg-[var(--j-gold)] text-black" : "border-[var(--border-soft)]"}`}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          The AI agent automatically uses the opposite background color of the current workspace theme.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
          <h2 className="text-xl font-semibold">AI & Data Controls</h2>
          <label className="mt-4 flex items-center justify-between text-sm">
            Allow AI to analyze uploaded files
            <input
              type="checkbox"
              checked={aiFiles}
              onChange={(event) => setAiFiles(event.target.checked)}
            />
          </label>
          <label className="mt-3 flex items-center justify-between text-sm">
            Track study time from external platforms
            <input
              type="checkbox"
              checked={aiTracking}
              onChange={(event) => setAiTracking(event.target.checked)}
            />
          </label>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Toggle these when you connect future extensions that gather practice data or scan resumes.
          </p>
        </div>
        <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
          <h2 className="text-xl font-semibold">API Keys (Optional)</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Store keys locally. When deploying, add them as environment variables (OPENAI_API_KEY, GEMINI_API_KEY).
          </p>
          <input
            value={apiKey}
            onChange={(event) => setApiKey(event.target.value)}
            placeholder="sk-..."
            className="mt-4 w-full rounded-2xl bg-black/10 px-4 py-3 text-sm focus:outline-none"
          />
          <button
            type="button"
            className="mt-3 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
            onClick={() => navigator.clipboard.writeText(apiKey)}
          >
            Copy key
          </button>
        </div>
      </section>
    </div>
  );
}
