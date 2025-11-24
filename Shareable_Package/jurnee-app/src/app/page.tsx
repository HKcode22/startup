"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ChevronDown, Plus, Compass } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/AppStateContext";

export default function Home() {
  const router = useRouter();
  const {
    openAgent,
    progressMap,
    workspaces,
    generateWorkspaceFromPreferences,
    setActiveWorkspaceIds,
  } = useAppState();
  const [progressMinimized, setProgressMinimized] = useState(false);
  const hasProgressMap = progressMap.widgets.length > 0;
  const hasWorkspace = workspaces.length > 0;

  const handleWorkspaceGenerate = () => {
    const workspace = generateWorkspaceFromPreferences();
    setActiveWorkspaceIds([workspace.id]);
    router.push("/workspace");
  };

  return (
    <div className="space-y-8">
      <section className="glass-panel flex flex-col gap-6 p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
          The Motto
        </p>
        <h1 className="text-4xl font-semibold leading-tight">
          Your Career, Guided by Intelligence.
        </h1>
        <p className="max-w-3xl text-lg text-[var(--text-muted)]">
          Jurnee is your personal AI career agent, creating a dynamic roadmap to
          your dream job by analyzing your skills, experience, and the market in
          real-time.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => openAgent()}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--j-gold)] px-6 py-3 text-base font-semibold text-black shadow-lg"
          >
            <Sparkles className="h-4 w-4" />
            Chat with Jurnee
          </button>
          <button
            type="button"
            onClick={() => router.push("/workspace")}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] px-6 py-3 text-base"
          >
            Explore Workspace OS
          </button>
        </div>
      </section>

      <section className="glass-panel space-y-4 p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
              Progress Map
            </p>
            <h2 className="text-2xl font-semibold">
              Your Career, Guided by Intelligence
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Jurnee dissects your skills, experience, and the market in
              real-time to assemble a live roadmap.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setProgressMinimized((prev) => !prev)}
            className="flex items-center gap-2 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
          >
            <ChevronDown
              className={`h-4 w-4 transition ${progressMinimized ? "rotate-180" : ""}`}
            />
            {progressMinimized ? "Expand" : "Minimize"}
          </button>
        </div>
        {!hasProgressMap ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-soft)] p-6 text-center">
            <p className="mb-4 text-lg font-semibold">
              You don’t have any Progress Maps
            </p>
            <button
              type="button"
              onClick={() => router.push("/progress-map")}
              className="rounded-full bg-[var(--j-turquoise-strong)] px-6 py-3 font-semibold text-black shadow"
            >
              Start Your Jurnee
            </button>
          </div>
        ) : (
          !progressMinimized && (
            <div className="grid gap-6 md:grid-cols-3">
              {progressMap.goals.map((goal) => (
                <div
                  key={goal.id}
                  className="rounded-2xl border border-[var(--border-soft)] p-5"
                >
                  <p className="text-sm uppercase tracking-[0.3em] text-[var(--text-muted)]">
                    Goal
                  </p>
                  <h3 className="text-lg font-semibold">{goal.label}</h3>
                  <div className="mt-3 h-2 w-full rounded-full bg-black/10">
                    <div
                      className="h-2 rounded-full bg-[var(--j-turquoise-strong)]"
                      style={{ width: `${goal.completion}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {goal.completion}% to green
                  </p>
                </div>
              ))}
              <div className="rounded-2xl border border-[var(--border-soft)] p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--text-muted)]">
                  Status
                </p>
                <h3 className="text-lg font-semibold">Milestones</h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
                  {progressMap.milestones.map((milestone) => (
                    <li key={milestone.id} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[var(--j-gold)]" />
                      {milestone.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        )}
      </section>

      <section className="glass-panel space-y-6 p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
              Workspace Preview
            </p>
            <h2 className="text-2xl font-semibold">Your spaces & maps</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Workspaces reflect the courses you have taken, current skills, and
              the proof of work you’ve completed.
            </p>
          </div>
          <button
            type="button"
            onClick={handleWorkspaceGenerate}
            className="flex items-center gap-2 rounded-full bg-[var(--j-gold)] px-4 py-2 text-sm font-semibold text-black"
          >
            <Plus className="h-4 w-4" />
            Generate Your Workspace
          </button>
        </div>
        {!hasWorkspace ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-soft)] p-6 text-center">
            <p className="mb-4 text-lg font-semibold">
              You don’t have any workspaces
            </p>
            <button
              type="button"
              onClick={handleWorkspaceGenerate}
              className="rounded-full bg-[var(--j-turquoise-strong)] px-6 py-3 font-semibold text-black shadow"
            >
              Generate Your Workspace
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {workspaces.map((workspace) => (
              <button
                key={workspace.id}
                type="button"
                onClick={() => {
                  setActiveWorkspaceIds([workspace.id]);
                  router.push("/workspace");
                }}
                className="group rounded-3xl border border-[var(--border-soft)] bg-[var(--workspace-surface)] p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                  {workspace.company}
                </p>
                <h3 className="mt-2 text-xl font-semibold">
                  {workspace.targetRole}
                </h3>
                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  {workspace.heroStatement}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                  <Compass className="h-4 w-4" />
                  Hover to preview
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-wrap justify-between gap-4 rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-6 py-5 text-sm text-[var(--text-muted)]">
        <span>
          Pin jobs to your workspace to auto-generate Live Application
          Blueprints.
        </span>
        <Link
          href="/workspace"
          className="rounded-full border border-[var(--border-soft)] px-4 py-2 font-semibold text-[var(--text-primary)]"
        >
          Enter Workspace
        </Link>
      </section>
    </div>
  );
}
