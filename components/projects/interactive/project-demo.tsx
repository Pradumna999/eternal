"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { ProjectVisual } from "@/components/projects/project-visual";
import type { ProjectVisualKind } from "@/lib/content/schema";

type ViewProps = { onError: () => void };
type ViewComponent = ComponentType<ViewProps>;

function LoadingFigure({ kind }: { kind: ProjectVisualKind }) {
  return (
    <>
      <ProjectVisual kind={kind} />
      <p className="demo-shell__status" role="status">
        Loading interactive view…
      </p>
    </>
  );
}

function FailedFigure({ kind }: { kind: ProjectVisualKind }) {
  return (
    <>
      <ProjectVisual kind={kind} />
      <p className="demo-shell__status">
        The interactive view is not available on this device. The static figure above still
        explains the method.
      </p>
    </>
  );
}

class ViewErrorBoundary extends Component<
  { kind: ProjectVisualKind; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <FailedFigure kind={this.props.kind} />;
    return this.props.children;
  }
}

/**
 * `next/dynamic` with `ssr: false` keeps Three.js and the browser-only views
 * out of the server bundle. The server renders the static drawn figure only.
 */
const views: Record<ProjectVisualKind, ViewComponent> = {
  conjunction: dynamic(
    () =>
      import("@/components/projects/interactive/astral-view").then(
        (module) => module.AstralView,
      ),
    { ssr: false, loading: () => <LoadingFigure kind="conjunction" /> },
  ),
  quantization: dynamic(
    () =>
      import("@/components/projects/interactive/lora-flow").then((module) => module.LoraFlow),
    { ssr: false, loading: () => <LoadingFigure kind="quantization" /> },
  ),
  change: dynamic(
    () =>
      import("@/components/projects/interactive/chronos-compare").then(
        (module) => module.ChronosCompare,
      ),
    { ssr: false, loading: () => <LoadingFigure kind="change" /> },
  ),
  amorphous: dynamic(
    () => import("@/components/projects/interactive/mlip-view").then((module) => module.MlipView),
    { ssr: false, loading: () => <LoadingFigure kind="amorphous" /> },
  ),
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
  const [requested, setRequested] = useState(false);
  const [failed, setFailed] = useState(false);
  const View = views[kind];

  useEffect(() => {
    if (!autoLoad) return;
    let cancelled = false;

    const start = () => {
      if (!cancelled) setRequested(true);
    };
    if (typeof queueMicrotask === "function") queueMicrotask(start);
    else void Promise.resolve().then(start);

    return () => {
      cancelled = true;
    };
  }, [autoLoad, kind]);

  return (
    <div className="demo-shell">
      {failed ? (
        <FailedFigure kind={kind} />
      ) : requested ? (
        <ViewErrorBoundary key={kind} kind={kind}>
          <View onError={() => setFailed(true)} />
        </ViewErrorBoundary>
      ) : (
        <>
          <ProjectVisual kind={kind} />
          {!autoLoad ? (
            <button
              type="button"
              className="btn btn--quiet demo-shell__open"
              onClick={() => setRequested(true)}
            >
              Open interactive view
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}
