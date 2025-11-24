"use client";

import dynamic from "next/dynamic";
import Sidebar from "@/components/layout/Sidebar";
import ThemeToggle from "@/components/common/ThemeToggle";
import JurneeAgentDock from "@/components/agent/JurneeAgentDock";

const DashboardTicker = dynamic(
  () => import("@/components/layout/DashboardTicker"),
  { ssr: false },
);

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[var(--surface)] text-[var(--text-primary)]">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[var(--border-soft)] px-8 py-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
              Calm Career OS
            </p>
            <h1 className="text-xl font-semibold">Jurnee Control Room</h1>
          </div>
          <div className="flex items-center gap-4">
            <DashboardTicker />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto px-8 py-8">{children}</main>
      </div>
      <JurneeAgentDock />
    </div>
  );
}
