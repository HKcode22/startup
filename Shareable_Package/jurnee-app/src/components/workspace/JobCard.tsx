"use client";

import { useState } from "react";
import { Job, Workspace } from "@/types/app";
import { useAppState } from "@/context/AppStateContext";

type Props = {
  job: Job;
  workspaces: Workspace[];
};

export default function JobCard({ job, workspaces }: Props) {
  const { pinJobToWorkspace } = useAppState();
  const [workspaceId, setWorkspaceId] = useState(workspaces[0]?.id ?? "");

  return (
    <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
            {job.company}
          </p>
          <h3 className="text-xl font-semibold">{job.title}</h3>
          <p className="text-sm text-[var(--text-muted)]">{job.location}</p>
        </div>
        <span className="rounded-full bg-black/10 px-3 py-1 text-xs font-semibold">
          {job.companyFocus.toUpperCase()}
        </span>
      </div>
      <p className="mt-3 text-sm text-[var(--text-muted)]">{job.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {job.requiredSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-[var(--j-turquoise)]/30 px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
          >
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <select
          value={workspaceId}
          onChange={(event) => setWorkspaceId(event.target.value)}
          className="rounded-full border border-[var(--border-soft)] bg-transparent px-4 py-2"
        >
          {workspaces.map((workspace) => (
            <option key={workspace.id} value={workspace.id}>
              {workspace.title}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => pinJobToWorkspace(job, workspaceId)}
          className="rounded-full bg-[var(--j-gold)] px-4 py-2 font-semibold text-black"
        >
          Pin to Workspace
        </button>
        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[var(--border-soft)] px-4 py-2"
        >
          View role
        </a>
      </div>
    </div>
  );
}
