"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  MessageCircle,
  Minimize2,
  RefreshCcw,
  User2,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";

export default function JurneeAgentDock() {
  const {
    agent,
    openAgent,
    closeAgent,
    minimizeAgent,
    toggleAgentAnchor,
    sendAgentMessage,
    agentThinking,
  } = useAppState();
  const { theme } = useTheme();
  const [input, setInput] = useState("");

  const panelStyle =
    theme === "dark"
      ? "bg-[var(--agent-surface)] text-white"
      : "bg-[var(--agent-surface)] text-black";

  const anchorClass =
    agent.anchor === "sidebar"
      ? "fixed inset-y-6 right-6 w-[360px]"
      : agent.anchor === "avatar"
        ? "fixed bottom-6 right-6 w-64"
        : "fixed bottom-6 right-6 w-[360px]";

  const send = async () => {
    if (!input.trim()) return;
    await sendAgentMessage(input, "workspace");
    setInput("");
  };

  return (
    <div className={anchorClass}>
      <AnimatePresence>
        {agent.isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`pointer-events-auto rounded-3xl shadow-2xl ${panelStyle}`}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-black/50">
                  AI Career Agent
                </p>
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4" />
                  <span className="font-semibold">Jurnee</span>
                  {agentThinking && (
                    <RefreshCcw className="h-4 w-4 animate-spin text-black/50" />
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <button
                  type="button"
                  className="rounded-full border border-white/40 p-2"
                  onClick={toggleAgentAnchor}
                >
                  {agent.anchor === "avatar" ? (
                    <User2 className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  className="rounded-full border border-white/40 p-2"
                  onClick={minimizeAgent}
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="rounded-full border border-white/40 p-2"
                  onClick={closeAgent}
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>
            {!agent.minimized && (
              <>
                <div className="max-h-80 space-y-3 overflow-y-auto px-5">
                  {agent.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`rounded-2xl px-4 py-3 text-sm ${message.sender === "user" ? "bg-black/5" : "bg-white/10"}`}
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-black/50">
                        {message.sender === "user" ? "You" : "Jurnee"}
                      </p>
                      <p className="whitespace-pre-line">{message.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-2 px-5 pb-5">
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") send();
                    }}
                    placeholder="Ask about goals, jobs, or workspace"
                    className="flex-1 rounded-2xl bg-black/5 px-4 py-3 text-sm focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={send}
                    className="rounded-2xl bg-[var(--j-gold)] px-4 py-3 text-sm font-semibold text-black"
                  >
                    Send
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        className="pointer-events-auto mt-3 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--j-gold)] text-black shadow-xl"
        onClick={() => openAgent()}
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}
