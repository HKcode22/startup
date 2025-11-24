"use client";

import { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { useAppState } from "@/context/AppStateContext";
import { WorkspaceNoteBlock } from "@/types/app";
import { Minus, Plus } from "lucide-react";

type Props = {
  workspaceId: string;
  blocks: WorkspaceNoteBlock[];
};

export default function WorkspaceNotesEditor({ workspaceId, blocks }: Props) {
  const { updateWorkspaceNotes } = useAppState();
  const [localBlocks, setLocalBlocks] = useState(blocks);

  useEffect(() => {
    setLocalBlocks(blocks);
  }, [blocks]);

  const persist = (nextBlocks = localBlocks) => {
    updateWorkspaceNotes(workspaceId, nextBlocks);
  };

  const handleChange = (id: string, field: "title" | "body", value: string) => {
    setLocalBlocks((prev) =>
      prev.map((block) =>
        block.id === id ? { ...block, [field]: value } : block,
      ),
    );
  };

  const addBlock = (type: WorkspaceNoteBlock["type"]) => {
    const newBlock: WorkspaceNoteBlock =
      type === "divider"
        ? { id: uuid(), type }
        : {
            id: uuid(),
            type,
            title: type === "heading" ? "New Section" : undefined,
            body: type === "text" ? "Jot your plan..." : undefined,
          };
    setLocalBlocks((prev) => {
      const next = [...prev, newBlock];
      persist(next);
      return next;
    });
  };

  const removeBlock = (id: string) => {
    const next = localBlocks.filter((block) => block.id !== id);
    setLocalBlocks(next);
    persist(next);
  };

  return (
    <div className="space-y-4 rounded-3xl border border-[var(--border-soft)] bg-[var(--workspace-surface)] p-6">
      {localBlocks.map((block) => {
        if (block.type === "divider") {
          return (
            <div key={block.id} className="flex items-center gap-2">
              <div className="h-px flex-1 bg-[var(--border-soft)]" />
              <button
                type="button"
                className="rounded-full border border-[var(--border-soft)] p-1"
                onClick={() => removeBlock(block.id)}
              >
                <Minus className="h-3 w-3" />
              </button>
              <div className="h-px flex-1 bg-[var(--border-soft)]" />
            </div>
          );
        }

        return (
          <div key={block.id} className="space-y-2">
            {block.type === "heading" ? (
              <input
                value={block.title ?? ""}
                onChange={(event) =>
                  handleChange(block.id, "title", event.target.value)
                }
                onBlur={() => persist()}
                className="w-full bg-transparent text-xl font-semibold focus:outline-none"
              />
            ) : (
              <textarea
                value={block.body ?? ""}
                onChange={(event) =>
                  handleChange(block.id, "body", event.target.value)
                }
                onBlur={() => persist()}
                rows={4}
                className="w-full resize-none rounded-2xl bg-black/5 p-4 text-sm focus:outline-none"
              />
            )}
            <button
              type="button"
              className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]"
              onClick={() => removeBlock(block.id)}
            >
              Remove
            </button>
          </div>
        );
      })}
      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => addBlock("heading")}
          className="flex items-center gap-2 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
        >
          <Plus className="h-4 w-4" /> Heading
        </button>
        <button
          type="button"
          onClick={() => addBlock("text")}
          className="flex items-center gap-2 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
        >
          <Plus className="h-4 w-4" /> Paragraph
        </button>
        <button
          type="button"
          onClick={() => addBlock("divider")}
          className="flex items-center gap-2 rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm"
        >
          <Plus className="h-4 w-4" /> Divider
        </button>
      </div>
    </div>
  );
}
