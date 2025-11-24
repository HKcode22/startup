"use client";

import { Dialog } from "@headlessui/react";
import { X } from "lucide-react";
import { Workspace } from "@/types/app";

type Props = {
  open: boolean;
  onClose: () => void;
  workspaces: Workspace[];
};

export default function CompareModal({ open, onClose, workspaces }: Props) {
  if (workspaces.length < 2) return null;
  const [a, b] = workspaces;
  const overlap = a.skills.filter((skill) => b.skills.includes(skill));
  const aOnly = a.skills.filter((skill) => !overlap.includes(skill));
  const bOnly = b.skills.filter((skill) => !overlap.includes(skill));

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-3xl rounded-3xl bg-[var(--surface)] p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-2xl font-semibold">
              Compare Workspaces
            </Dialog.Title>
            <button
              type="button"
              className="rounded-full border border-[var(--border-soft)] p-2"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[a, b].map((workspace) => (
              <div
                key={workspace.id}
                className="rounded-2xl border border-[var(--border-soft)] p-4"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                  {workspace.company}
                </p>
                <h3 className="text-lg font-semibold">{workspace.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">
                  {workspace.targetRole}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                Overlapping Skills
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {overlap.length === 0 && (
                  <span className="text-sm text-[var(--text-muted)]">
                    No overlap yet.
                  </span>
                )}
                {overlap.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                  {a.title} only
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {aOnly.length === 0 && (
                    <span className="text-sm text-[var(--text-muted)]">None</span>
                  )}
                  {aOnly.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
                  {b.title} only
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {bOnly.length === 0 && (
                    <span className="text-sm text-[var(--text-muted)]">None</span>
                  )}
                  {bOnly.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
