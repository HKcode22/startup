"use client";

import { createContext, useContext, useState } from "react";
import { v4 as uuid } from "uuid";
import { usePersistentState } from "@/hooks/usePersistentState";
import {
  AgentAnchor,
  AgentMessage,
  AppStateShape,
  Job,
  JobSearchPreferences,
  Workspace,
  WorkspaceNoteBlock,
} from "@/types/app";
import { defaultAppState } from "@/data/mockData";

type AppContextValue = AppStateShape & {
  hydrated: boolean;
  agentThinking: boolean;
  updateProfile: (updates: Partial<AppStateShape["profile"]>) => void;
  uploadFile: (file: File) => Promise<void>;
  setActiveWorkspaceIds: (ids: string[]) => void;
  createWorkspace: (workspace: Workspace) => void;
  generateWorkspaceFromPreferences: () => Workspace;
  updateWorkspaceNotes: (
    workspaceId: string,
    notes: WorkspaceNoteBlock[],
  ) => void;
  updateProgressMap: (
    updater: (prev: AppStateShape["progressMap"]) => AppStateShape["progressMap"],
  ) => void;
  pinJobToWorkspace: (job: Job, workspaceId?: string) => void;
  setJobPreferences: (updates: Partial<JobSearchPreferences>) => void;
  openAgent: (anchor?: AgentAnchor) => void;
  minimizeAgent: () => void;
  closeAgent: () => void;
  toggleAgentAnchor: () => void;
  sendAgentMessage: (text: string, context?: string) => Promise<void>;
};

const AppStateContext = createContext<AppContextValue | undefined>(undefined);
const STORAGE_KEY = "jurnee-app-state-v1";

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const { value, setValue, hydrated } = usePersistentState<AppStateShape>(
    STORAGE_KEY,
    defaultAppState,
  );
  const [agentThinking, setAgentThinking] = useState(false);

  const setState = (updater: (prev: AppStateShape) => AppStateShape) => {
    setValue((prev) => updater(prev));
  };

  const updateProfile = (updates: Partial<AppStateShape["profile"]>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }));
  };

  const uploadFile = async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/files", {
      method: "POST",
      body: form,
    });
    if (!response.ok) throw new Error("Unable to analyze file");
    const payload = await response.json();
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        files: [...prev.profile.files, payload.file],
      },
    }));
  };

  const setActiveWorkspaceIds = (ids: string[]) => {
    const unique = Array.from(new Set(ids)).slice(0, 2);
    const fallback = value.workspaces[0]?.id;
    if (unique.length === 0 && fallback) unique.push(fallback);
    setState((prev) => ({
      ...prev,
      activeWorkspaceIds: unique,
    }));
  };

  const createWorkspace = (workspace: Workspace) => {
    setState((prev) => ({
      ...prev,
      workspaces: [...prev.workspaces, workspace],
      activeWorkspaceIds: [workspace.id, ...prev.activeWorkspaceIds].slice(0, 2),
    }));
  };

  const generateWorkspaceFromPreferences = () => {
    const { profile, jobPreferences } = value;
    const id = `ws-${uuid()}`;
    const workspace: Workspace = {
      id,
      title: jobPreferences.query || "New Workspace",
      targetRole: jobPreferences.query || "AI Explorer",
      company: "Custom Track",
      heroStatement: `Designed for ${profile.fullName} near ${jobPreferences.location}.`,
      notes: [
        { id: uuid(), type: "heading", title: "Workspace drafted by Jurnee" },
        {
          id: uuid(),
          type: "text",
          body: "Answer Jurnee's questions to enrich this blueprint.",
        },
      ],
      resources: [],
      certificates: [],
      courses: [],
      pinnedJobs: [],
      liveBlueprints: [],
      hasProgressMap: false,
      skills: ["Storytelling"],
    };
    createWorkspace(workspace);
    return workspace;
  };

  const updateWorkspaceNotes = (
    workspaceId: string,
    notes: WorkspaceNoteBlock[],
  ) => {
    setState((prev) => ({
      ...prev,
      workspaces: prev.workspaces.map((workspace) =>
        workspace.id === workspaceId ? { ...workspace, notes } : workspace,
      ),
    }));
  };

  const updateProgressMap = (
    updater: (prev: AppStateShape["progressMap"]) => AppStateShape["progressMap"],
  ) => {
    setState((prev) => ({
      ...prev,
      progressMap: updater(prev.progressMap),
    }));
  };

  const pinJobToWorkspace = (job: Job, workspaceId?: string) => {
    const target = workspaceId || value.activeWorkspaceIds[0] || value.workspaces[0]?.id;
    if (!target) return;
    const blueprint = {
      id: uuid(),
      jobId: job.id,
      role: job.title,
      company: job.company,
      createdAt: new Date().toISOString(),
      modules: [
        {
          id: uuid(),
          title: "Readiness Gap Analysis",
          bulletPoints: job.requiredSkills.map((skill) => `Level-up ${skill} stories.`),
        },
        {
          id: uuid(),
          title: "Resume Keywords",
          bulletPoints: job.keywords,
        },
        {
          id: uuid(),
          title: "Q&A Prep",
          bulletPoints: [
            "Tell me about a recent launch",
            "How do you align stakeholders?",
            "What metrics define success?",
          ],
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      workspaces: prev.workspaces.map((workspace) =>
        workspace.id === target
          ? {
              ...workspace,
              pinnedJobs: [...new Set([...workspace.pinnedJobs, job.id])],
              liveBlueprints: [...workspace.liveBlueprints, blueprint],
              notes: [
                ...workspace.notes,
                {
                  id: uuid(),
                  type: "heading",
                  title: `Blueprint · ${job.company}`,
                },
                {
                  id: uuid(),
                  type: "text",
                  body: `We pinned ${job.title}. Jurnee will keep this module fresh.`,
                },
              ],
            }
          : workspace,
      ),
    }));
  };

  const setJobPreferences = (updates: Partial<JobSearchPreferences>) => {
    setState((prev) => ({
      ...prev,
      jobPreferences: { ...prev.jobPreferences, ...updates },
    }));
  };

  const openAgent = (anchor?: AgentAnchor) => {
    setState((prev) => ({
      ...prev,
      agent: {
        ...prev.agent,
        isOpen: true,
        minimized: false,
        anchor: anchor ?? prev.agent.anchor,
      },
    }));
  };

  const minimizeAgent = () => {
    setState((prev) => ({
      ...prev,
      agent: { ...prev.agent, minimized: !prev.agent.minimized },
    }));
  };

  const closeAgent = () => {
    setState((prev) => ({
      ...prev,
      agent: { ...prev.agent, isOpen: false },
    }));
  };

  const toggleAgentAnchor = () => {
    const anchors: AgentAnchor[] = ["floating", "sidebar", "avatar"];
    setState((prev) => {
      const index = anchors.indexOf(prev.agent.anchor);
      const next = anchors[(index + 1) % anchors.length];
      return { ...prev, agent: { ...prev.agent, anchor: next } };
    });
  };

  const sendAgentMessage = async (text: string, context?: string) => {
    if (!text.trim()) return;
    const payload: AgentMessage = {
      id: uuid(),
      sender: "user",
      text,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      agent: { ...prev.agent, messages: [...prev.agent.messages, payload] },
    }));

    setAgentThinking(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          context,
          workspaceId: value.activeWorkspaceIds[0],
        }),
      });
      const data = await response.json();
      const reply: AgentMessage = {
        id: uuid(),
        sender: "jurnee",
        text: data.reply,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        agent: { ...prev.agent, messages: [...prev.agent.messages, reply] },
      }));
    } finally {
      setAgentThinking(false);
    }
  };

  const contextValue: AppContextValue = {
    ...value,
    hydrated,
    agentThinking,
    updateProfile,
    uploadFile,
    setActiveWorkspaceIds,
    createWorkspace,
    generateWorkspaceFromPreferences,
    updateWorkspaceNotes,
    updateProgressMap,
    pinJobToWorkspace,
    setJobPreferences,
    openAgent,
    minimizeAgent,
    closeAgent,
    toggleAgentAnchor,
    sendAgentMessage,
  };

  return (
    <AppStateContext.Provider value={contextValue}>
      {children}
    </AppStateContext.Provider>
  );
}

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return context;
};
