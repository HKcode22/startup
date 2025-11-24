"use client";

import { useEffect, useState } from "react";

export function usePersistentState<T>(key: string, fallback: T) {
  const [hydrated, setHydrated] = useState(false);
  const [value, setValue] = useState<T>(fallback);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(key);
    if (stored) {
      try {
        setValue(JSON.parse(stored));
      } catch {
        setValue(fallback);
      }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value, hydrated]);

  return { value, setValue, hydrated } as {
    value: T;
    setValue: React.Dispatch<React.SetStateAction<T>>;
    hydrated: boolean;
  };
}
