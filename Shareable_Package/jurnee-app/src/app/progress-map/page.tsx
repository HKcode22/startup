"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ResponsiveContainer, BarChart, Bar, XAxis } from "recharts";
import { Dialog } from "@headlessui/react";
import { PlusCircle } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { ProgressWidget } from "@/types/app";

function SortableWidget({
  widget,
  onSelect,
}: {
  widget: ProgressWidget;
  onSelect: (widget: ProgressWidget) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: widget.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-4 shadow-sm"
      {...attributes}
      {...listeners}
      onClick={() => onSelect(widget)}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
        {widget.title}
      </p>
      {widget.kind === "mvs" && (
        <div className="mt-4 flex items-center gap-4">
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[var(--j-turquoise-strong)]/20 text-3xl font-bold text-[var(--j-gold)]">
            {widget.mvsScore}
            <span className="text-xs text-[var(--text-muted)]">MVS</span>
          </div>
          <div className="space-y-2 text-sm text-[var(--text-muted)]">
            {widget.articles?.map((article) => (
              <p key={article.id}>{article.title}</p>
            ))}
          </div>
        </div>
      )}
      {widget.kind === "learning" && (
        <div className="mt-4 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={widget.progressSeries}>
              <XAxis dataKey="label" hide />
              <Bar dataKey="value" fill="#a8efe6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
      {widget.kind === "pinboard" && (
        <p className="mt-4 text-sm text-[var(--text-muted)]">
          Drop a widget here or pin a resource from your workspace.
        </p>
      )}
    </div>
  );
}

export default function ProgressMapPage() {
  const { progressMap, updateProgressMap } = useAppState();
  const [selectedWidget, setSelectedWidget] = useState<ProgressWidget | null>(
    null,
  );
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = progressMap.widgets.findIndex((w) => w.id === active.id);
    const newIndex = progressMap.widgets.findIndex((w) => w.id === over.id);
    updateProgressMap((prev) => ({
      ...prev,
      widgets: arrayMove(prev.widgets, oldIndex, newIndex),
    }));
  };

  const addWidget = () => {
    updateProgressMap((prev) => ({
      ...prev,
      widgets: [
        ...prev.widgets,
        {
          id: `widget-${Date.now()}`,
          title: "Pinned Insights",
          kind: "pinboard",
        },
      ],
    }));
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
          Planner StrategicTree
        </p>
        <h1 className="text-3xl font-semibold">The Progress Map</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Drag widgets to reshuffle your dashboard. Click any bubble to pop it
          open and dive deeper.
        </p>
      </header>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext items={progressMap.widgets.map((widget) => widget.id)}>
          <div className="grid gap-4 md:grid-cols-3">
            {progressMap.widgets.map((widget) => (
              <SortableWidget
                key={widget.id}
                widget={widget}
                onSelect={setSelectedWidget}
              />
            ))}
            <button
              type="button"
              onClick={addWidget}
              className="flex min-h-[200px] flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-soft)] text-sm text-[var(--text-muted)]"
            >
              <PlusCircle className="h-5 w-5" />
              Add widget
            </button>
          </div>
        </SortableContext>
      </DndContext>

      <Dialog
        open={Boolean(selectedWidget)}
        onClose={() => setSelectedWidget(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
        {selectedWidget && (
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="w-full max-w-2xl rounded-3xl bg-[var(--surface)] p-6 shadow-2xl">
              <Dialog.Title className="text-2xl font-semibold">
                {selectedWidget.title}
              </Dialog.Title>
              <p className="text-sm text-[var(--text-muted)]">
                Interactive view · Click outside to close
              </p>
              {selectedWidget.kind === "mvs" && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[var(--j-gold)]/10 text-4xl font-bold text-[var(--j-gold)]">
                      {selectedWidget.mvsScore}
                    </div>
                    <div>
                      <p className="text-sm text-[var(--text-muted)]">
                        Market Velocity Score updates hourly using mock data. In
                        production, this would stream from job + course APIs.
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {selectedWidget.articles?.map((article) => (
                      <li
                        key={article.id}
                        className="rounded-2xl border border-[var(--border-soft)] p-4"
                      >
                        <p className="font-semibold">{article.title}</p>
                        <p className="text-sm text-[var(--text-muted)]">
                          {article.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {selectedWidget.kind === "learning" && (
                <div className="mt-4 space-y-4">
                  <div className="h-44 rounded-3xl border border-[var(--border-soft)] p-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={selectedWidget.progressSeries}>
                        <XAxis dataKey="label" stroke="var(--text-muted)" />
                        <Bar dataKey="value" fill="#a8efe6" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="rounded-3xl border border-[var(--border-soft)] bg-black/5 p-4">
                    <p className="text-sm font-semibold">Mock Interview Prep</p>
                    <ul className="mt-2 space-y-1 text-sm text-[var(--text-muted)]">
                      <li>• Walk me through your latest certification milestone.</li>
                      <li>• How are you measuring time-on-task for LeetCode?</li>
                      <li>• What’s the biggest readiness gap you still see?</li>
                    </ul>
                  </div>
                </div>
              )}
            </Dialog.Panel>
          </div>
        )}
      </Dialog>
    </div>
  );
}
