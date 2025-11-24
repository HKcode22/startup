"use client";

import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";

export default function DashboardTicker() {
  const { workspaces, progressMap } = useAppState();

  const summary = useMemo(() => {
    const goalsGreen = progressMap.goals.filter((goal) => goal.completion >= 70)
      .length;
    return {
      workspaces: workspaces.length,
      goals: goalsGreen,
      widgets: progressMap.widgets.length,
    };
  }, [workspaces.length, progressMap]);

  return (
    <div className="hidden items-center gap-5 rounded-full border border-[var(--border-soft)] bg-[var(--surface-elevated)] px-5 py-2 text-sm text-[var(--text-muted)] md:flex">
      <span>{summary.workspaces} workspaces</span>
      <span>•</span>
      <span>{summary.goals} goals green</span>
      <span>•</span>
      <span>{summary.widgets} widgets</span>
    </div>
  );
}
