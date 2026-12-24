"use client";

import { useEffect, useState, type ComponentType } from "react";
import { ProjectVisual } from "@/components/projects/project-visual";
import type { ProjectVisualKind } from "@/lib/content/schema";

type ViewProps = { onError: () => void };
type ViewComponent = ComponentType<ViewProps>;

const loaders: Record<ProjectVisualKind, () => Promise<ViewComponent>> = {
  conjunction: () =>
    import("@/components/projects/interactive/astral-view").then((module) => module.AstralView),
  quantization: () =>
    import("@/components/projects/interactive/lora-flow").then((module) => module.LoraFlow),
  change: () =>
    import("@/components/projects/interactive/chronos-compare").then(
      (module) => module.ChronosCompare,
    ),
  amorphous: () =>
    import("@/components/projects/interactive/mlip-view").then((module) => module.MlipView),
};

/**
 * Lazy interactive figure. The static drawn figure is server-rendered and stays
 * in place until the interactive chunk loads, so the page is complete without
 * JavaScript or WebGL. If the view fails, the static figure remains.
 */
export function ProjectDemo({
  kind,
  autoLoad = true,
}: {
  kind: ProjectVisualKind;
  autoLoad?: boolean;
}) {
  const [View, setView] = useState<ViewComponent | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [requested, setRequested] = useState(false);

  function begin() {
    if (requested || loading || View) return;
    setRequested(true);
    setLoading(true);
    loaders[kind]()
      .then((component) => {
        if (typeof component !== "function") {
          setFailed(true);
          return;
        }
        setView(() => component);
      })
      .catch(() => {
        setFailed(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    if (!autoLoad) return;
    let cancelled = false;

    const start = () => {
      if (!cancelled) begin();
    };
    if (typeof queueMicrotask === "function") queueMicrotask(start);
    else void Promise.resolve().then(start);

    return () => {
      cancelled = true;
    };
    // Mount-only: the interactive chunk is loaded once per figure instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoLoad, kind]);

  return (
    <div className="demo-shell">
      {View ? (
        <View
          onError={() => {
            setFailed(true);
            setView(null);
          }}
        />
      ) : (
        <>
          <ProjectVisual kind={kind} />
          {loading ? (
            <p className="demo-shell__status" role="status">
              Loading interactive view…
            </p>
          ) : null}
          {failed ? (
            <p className="demo-shell__status">
              The interactive view is not available on this device. The static figure above still
              explains the method.
            </p>
          ) : null}
          {!autoLoad && !requested ? (
            <button type="button" className="btn btn--quiet demo-shell__open" onClick={begin}>
              Open interactive view
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}
