"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProjectRow } from "@/components/projects/project-row";
import { EmptyState } from "@/components/ui/empty-state";
import { projectStatuses, statusLabels } from "@/lib/content/status";
import type { Project } from "@/lib/content/schema";

type DomainOption = { key: string; label: string };

export function ProjectsExplorer({
  projects,
  domainOptions,
}: {
  projects: Project[];
  domainOptions: DomainOption[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");
  const [status, setStatus] = useState("all");

  // Read the URL after mount so a shared link restores its filters without
  // causing a hydration mismatch.
  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      setDomain(params.get("domain") ?? "all");
      setStatus(params.get("status") ?? "all");
    };

    const frame = window.requestAnimationFrame(sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  function updateUrl(next: { q: string; domain: string; status: string }) {
    const params = new URLSearchParams();
    if (next.domain !== "all") params.set("domain", next.domain);
    if (next.status !== "all") params.set("status", next.status);
    if (next.q.trim().length > 0) params.set("q", next.q.trim());
    const search = params.toString();
    router.replace(search ? `?${search}` : window.location.pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (domain !== "all" && project.domain !== domain) return false;
      if (status !== "all" && project.status !== status) return false;
      if (needle.length === 0) return true;
      const haystack = [project.title, project.summary, ...project.tags].join(" ").toLowerCase();
      return haystack.includes(needle);
    });
  }, [projects, query, domain, status]);

  const active = query.trim().length > 0 || domain !== "all" || status !== "all";

  function clear() {
    setQuery("");
    setDomain("all");
    setStatus("all");
    updateUrl({ q: "", domain: "all", status: "all" });
  }

  return (
    <div>
      <div className="grid gap-6 border-b border-twilight/70 pb-7 lg:grid-cols-12 lg:items-end">
        <div className="field lg:col-span-4">
          <label className="field__label" htmlFor="project-search">
            Search
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            placeholder="Title, summary or tag"
            className="field__control"
            onChange={(event) => {
              const value = event.target.value;
              setQuery(value);
              updateUrl({ q: value, domain, status });
            }}
          />
        </div>

        <div className="lg:col-span-6">
          <div className="field">
            <span className="field__label" id="domain-filter-label">
              Domain
            </span>
            <div
              role="group"
              aria-labelledby="domain-filter-label"
              className="flex flex-wrap gap-x-5 gap-y-2 pt-2"
            >
              <button
                type="button"
                aria-pressed={domain === "all"}
                className="filter-tab"
                onClick={() => {
                  setDomain("all");
                  updateUrl({ q: query, domain: "all", status });
                }}
              >
                All
              </button>
              {domainOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={domain === option.key}
                  className="filter-tab"
                  onClick={() => {
                    setDomain(option.key);
                    updateUrl({ q: query, domain: option.key, status });
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="field lg:col-span-2">
          <label className="field__label" htmlFor="status-filter">
            Status
          </label>
          <select
            id="status-filter"
            className="field__control"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              updateUrl({ q: query, domain, status: event.target.value });
            }}
          >
            <option value="all">Any status</option>
            {projectStatuses.map((value) => (
              <option key={value} value={value}>
                {statusLabels[value]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
        <p role="status" aria-live="polite" className="meta">
          {filtered.length === 0
            ? "No projects match these filters."
            : `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`}
        </p>
        {active ? (
          <button type="button" onClick={clear} className="link text-[0.875rem]">
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="mt-3 border-b border-twilight/70">
        {filtered.length > 0 ? (
          filtered.map((project) => <ProjectRow key={project.slug} project={project} />)
        ) : (
          <div className="py-8">
            <EmptyState
              compact
              action={
                <button type="button" onClick={clear} className="link text-[0.9375rem]">
                  Clear the filters
                </button>
              }
            >
              Nothing matches those filters. Widen the search, or try a different domain.
            </EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}
