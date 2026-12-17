import { useEffect, useState } from "react";
import { projects as fallbackProjects } from "../data/projects";

export function useProjects({ featuredOnly = false } = {}) {
  const initial = featuredOnly
    ? fallbackProjects.slice(0, 3)
    : fallbackProjects;

  const [projects, setProjects] = useState(initial);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const url = featuredOnly ? "/api/projects?featured=true" : "/api/projects";

    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API unavailable"))))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.projects) && data.projects.length > 0) {
          setProjects(featuredOnly ? data.projects.slice(0, 3) : data.projects);
        }
      })
      .catch(() => {
        // Keep local fallback projects when backend or Supabase is not configured yet
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [featuredOnly]);

  return { projects, loading };
}
