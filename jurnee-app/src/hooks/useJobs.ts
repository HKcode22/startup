"use client";

import { useEffect, useState } from "react";
import { Job, JobSearchPreferences } from "@/types/app";

export function useJobs(preferences: JobSearchPreferences) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const { query, location, radius, companyFocus, mode } = preferences;

  useEffect(() => {
    const controller = new AbortController();
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          query,
          location,
          radius: String(radius),
          companyFocus,
          mode,
        });
        const response = await fetch(`/api/jobs?${params}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Job search failed");
        const payload = await response.json();
        setJobs(payload.jobs);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.error(error);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
    return () => controller.abort();
  }, [query, location, radius, companyFocus, mode]);

  return { jobs, loading };
}
