"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  CirclePlus,
  LampDesk,
  Search,
  Sparkles,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import WorkspaceNotesEditor from "@/components/workspace/WorkspaceNotesEditor";
import CompareModal from "@/components/workspace/CompareModal";
import JobsMap from "@/components/workspace/JobsMap";
import JobCard from "@/components/workspace/JobCard";
import { useJobs } from "@/hooks/useJobs";
import type { CompanyFocus, Workspace } from "@/types/app";

const filters = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "courses", label: "Courses" },
] as const;

type FilterId = (typeof filters)[number]["id"];

const companyFilters: CompanyFocus[] = [
  "all",
  "startups",
  "faang",
  "non-faang",
];

export default function WorkspacePage() {
  const {
    workspaces,
    activeWorkspaceIds,
    setActiveWorkspaceIds,
    generateWorkspaceFromPreferences,
    jobPreferences,
    setJobPreferences,
    openAgent,
  } = useAppState();
  const [resourceFilter, setResourceFilter] = useState<FilterId>("projects");
  const [compareOpen, setCompareOpen] = useState(false);
  const [swap, setSwap] = useState(false);

  const activeWorkspaces = useMemo(
    () =>
      activeWorkspaceIds
        .map((id) => workspaces.find((workspace) => workspace.id === id))
        .filter((workspace): workspace is Workspace => Boolean(workspace)),
    [activeWorkspaceIds, workspaces],
  );

  const currentWorkspace = activeWorkspaces[0] ?? workspaces[0];

  const { jobs, loading } = useJobs(jobPreferences);

  const currentResources = currentWorkspace
    ? currentWorkspace[
        resourceFilter === "projects"
          ? "resources"
          : resourceFilter === "certificates"
            ? "certificates"
            : "courses"
      ]
    : [];

  const addWorkspaceTab = () => {
    if (activeWorkspaces.length >= 2) return;
    const workspace = generateWorkspaceFromPreferences();
    setActiveWorkspaceIds([workspace.id, ...activeWorkspaceIds]);
  };

  if (!currentWorkspace) {
    return (
      <div className="rounded-3xl border border-dashed border-[var(--border-soft)] p-12 text-center">
        <p className="mb-4 text-lg font-semibold">
          You don’t have any workspaces yet.
        </p>
        <button
          type="button"
          className="rounded-full bg-[var(--j-gold)] px-6 py-3 text-sm font-semibold text-black"
          onClick={addWorkspaceTab}
        >
          Generate Your Workspace
        </button>
      </div>
    );
  }

  const layoutClasses = swap
    ? "grid gap-6 lg:grid-cols-[40%_1fr]"
    : "grid gap-6 lg:grid-cols-[60%_1fr]";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <LampDesk className="h-5 w-5 text-[var(--j-gold)]" />
        <div className="flex flex-wrap items-center gap-2">
          {activeWorkspaces.map((workspace) => (
            <button
              key={workspace!.id}
              type="button"
              onClick={() => setActiveWorkspaceIds([workspace!.id])}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${workspace!.id === currentWorkspace.id ? "bg-[var(--j-gold)] text-black" : "border border-[var(--border-soft)]"}`}
            >
              {workspace!.title}
            </button>
          ))}
          {activeWorkspaces.length < 2 && (
            <button
              type="button"
              onClick={addWorkspaceTab}
              className="rounded-full border border-dashed border-[var(--border-soft)] px-4 py-2 text-sm"
            >
              <CirclePlus className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setSwap((prev) => !prev)}
          className="ml-auto flex items-center gap-2 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
        >
          <ArrowLeftRight className="h-4 w-4" />
          Swap Panels
        </button>
        {activeWorkspaces.length === 2 && (
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="flex items-center gap-2 rounded-full bg-[var(--j-turquoise-strong)] px-4 py-2 text-sm font-semibold text-black"
          >
            Compare
          </button>
        )}
      </div>

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        workspaces={activeWorkspaces}
      />

      <div className={layoutClasses}>
        <section className={swap ? "order-2" : "order-1"}>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
              {currentWorkspace.company}
            </p>
            <h1 className="text-3xl font-semibold">{currentWorkspace.title}</h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {currentWorkspace.heroStatement}
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setResourceFilter(filter.id)}
                className={`flex h-14 w-14 items-center justify-center rounded-full border ${resourceFilter === filter.id ? "border-[var(--j-gold)] bg-[var(--j-gold)]/20" : "border-[var(--border-soft)]"}`}
              >
                {filter.label[0]}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4">
            {currentResources.map((resource) => (
              <div
                key={resource.id}
                className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                      {resource.type}
                    </p>
                    <h3 className="text-lg font-semibold">{resource.title}</h3>
                  </div>
                  <span className="rounded-full bg-[var(--j-turquoise)]/40 px-3 py-1 text-xs font-semibold">
                    {resource.difficulty}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {resource.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {resource.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-black/10 px-3 py-1 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h2 className="text-xl font-semibold">Notion-like Notes</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Editable blocks generated by Jurnee. Adjust headers, add dividers,
              and keep track of AI prompts.
            </p>
            <div className="mt-4">
              <WorkspaceNotesEditor
                workspaceId={currentWorkspace.id}
                blocks={currentWorkspace.notes}
              />
            </div>
          </div>

          {currentWorkspace.liveBlueprints.length > 0 && (
            <div className="mt-6 space-y-4">
              <h2 className="text-xl font-semibold">Live Application Blueprints</h2>
              {currentWorkspace.liveBlueprints.map((blueprint) => (
                <div
                  key={blueprint.id}
                  className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                        {blueprint.company}
                      </p>
                      <h3 className="text-lg font-semibold">{blueprint.role}</h3>
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      Created {new Date(blueprint.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    {blueprint.modules.map((module) => (
                      <div
                        key={module.id}
                        className="rounded-2xl border border-[var(--border-soft)] bg-black/5 p-4"
                      >
                        <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                          {module.title}
                        </p>
                        <ul className="mt-2 space-y-1 text-sm">
                          {module.bulletPoints.map((point) => (
                            <li key={point}>• {point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className={`space-y-4 ${swap ? "order-1" : "order-2"}`}>
          <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Search className="h-4 w-4" />
              <input
                value={jobPreferences.query}
                onChange={(event) =>
                  setJobPreferences({ query: event.target.value })
                }
                placeholder="Role or skill keyword"
                className="flex-1 rounded-full bg-black/10 px-4 py-2 text-sm focus:outline-none"
              />
              <input
                value={jobPreferences.location}
                onChange={(event) =>
                  setJobPreferences({ location: event.target.value })
                }
                placeholder="Location"
                className="rounded-full bg-black/10 px-4 py-2 text-sm focus:outline-none"
              />
              <input
                type="number"
                value={jobPreferences.radius}
                onChange={(event) =>
                  setJobPreferences({ radius: Number(event.target.value) })
                }
                className="w-20 rounded-full bg-black/10 px-3 py-2 text-sm focus:outline-none"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {companyFilters.map((focus) => (
                <button
                  key={focus}
                  type="button"
                  onClick={() =>
                    setJobPreferences({ companyFocus: focus })
                  }
                  className={`rounded-full px-4 py-2 ${jobPreferences.companyFocus === focus ? "bg-[var(--j-gold)] text-black" : "border border-[var(--border-soft)]"}`}
                >
                  {focus.toString().toUpperCase()}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  setJobPreferences({
                    mode: jobPreferences.mode === "ai" ? "manual" : "ai",
                  })
                }
                className="ml-auto rounded-full border border-[var(--border-soft)] px-4 py-2"
              >
                Mode: {jobPreferences.mode === "ai" ? "AI" : "Manual"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setJobPreferences({
                    view: jobPreferences.view === "list" ? "map" : "list",
                  })
                }
                className="rounded-full border border-[var(--border-soft)] px-4 py-2"
              >
                {jobPreferences.view === "list" ? "Map View" : "List View"}
              </button>
            </div>
          </div>

          {jobPreferences.view === "map" ? (
            <JobsMap jobs={jobs} />
          ) : (
            <div className="space-y-4">
              {loading && <p className="text-sm text-[var(--text-muted)]">Searching...</p>}
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} workspaces={workspaces} />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => openAgent("sidebar")}
            className="flex items-center gap-2 rounded-full bg-[var(--j-turquoise-strong)] px-4 py-2 text-sm font-semibold text-black"
          >
            <Sparkles className="h-4 w-4" />
            Ask Jurnee about these jobs
          </button>
        </section>
      </div>
    </div>
  );
}
