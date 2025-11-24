"use client";

import { ThemeProvider } from "next-themes";
import { AppStateProvider } from "@/context/AppStateContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="jurnee-theme"
    >
      <AppStateProvider>{children}</AppStateProvider>
    </ThemeProvider>
  );
}
