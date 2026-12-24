"use client";

import { useId, useRef, useState } from "react";

function Scene({ variant }: { variant: "before" | "after" }) {
  const after = variant === "after";

  return (
    <svg
      className="compare__svg"
      viewBox="0 0 640 380"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect className="compare__land" x="0" y="0" width="640" height="380" />

      {/* Fields separated by hedgerows. Colours change between dates. */}
      <path className={after ? "compare__field compare__field--a-after" : "compare__field compare__field--a"} d="M0 0 H300 V164 H0 Z" />
      <path className={after ? "compare__field compare__field--b-after" : "compare__field compare__field--b"} d="M0 164 H300 V380 H0 Z" />
      <path className={after ? "compare__field compare__field--c-after" : "compare__field compare__field--c"} d="M300 0 H640 V210 H300 Z" />
      <path className={after ? "compare__field compare__field--d-after" : "compare__field compare__field--d"} d="M300 210 H640 V380 H300 Z" />

      {/* River and existing road. */}
      <path
        className="compare__river"
        d="M0 296 C90 268 150 318 232 292 C316 264 388 318 470 288 C540 262 592 280 640 268"
      />
      <path className="compare__road" d="M0 168 H640" />
      <path className="compare__road compare__road--thin" d="M300 0 V380" />

      {/* Existing buildings and trees. */}
      <rect className="compare__building-muted" x="64" y="62" width="58" height="40" />
      <rect className="compare__building-muted" x="150" y="98" width="42" height="32" />
      <rect className="compare__building-muted" x="430" y="286" width="66" height="44" />
      <circle className="compare__tree" cx="252" cy="58" r="13" />
      <circle className="compare__tree" cx="282" cy="86" r="9" />
      <circle className="compare__tree" cx="520" cy="58" r="11" />
      <circle className="compare__tree" cx="92" cy="336" r="14" />
      <circle className="compare__tree" cx="126" cy="352" r="10" />

      {after ? (
        <>
          {/* New construction, its shadow, and the access road. */}
          <path className="compare__shadow" d="M456 150 L558 182 L558 226 L456 194 Z" />
          <rect className="compare__building-new" x="400" y="122" width="96" height="70" />
          <rect className="compare__building-roof" x="400" y="122" width="96" height="10" />
          <path className="compare__road compare__road--new" d="M448 192 L420 260 L414 380" />
          {/* Seasonal vegetation shift and a different cloud position. */}
          <ellipse className="compare__cloud" cx="568" cy="78" rx="72" ry="24" />
          <ellipse className="compare__cloud" cx="610" cy="112" rx="44" ry="15" />
        </>
      ) : (
        <>
          <ellipse className="compare__cloud" cx="556" cy="132" rx="52" ry="15" />
        </>
      )}
    </svg>
  );
}

function ChangeOverlay() {
  return (
    <svg
      className="compare__overlay"
      viewBox="0 0 640 380"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect className="compare__mask" x="400" y="122" width="96" height="70" />
      <path className="compare__mask" d="M456 150 L558 182 L558 226 L456 194 Z" />
      <path className="compare__mask compare__mask--line" d="M448 192 L420 260 L414 380" />
      <rect className="compare__mask-box" x="394" y="116" width="108" height="82" />
    </svg>
  );
}

export function ChronosCompare({ onError: _onError }: { onError: () => void }) {
  const id = useId();
  const [value, setValue] = useState(52);
  const [showMask, setShowMask] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function updateFromClientX(clientX: number) {
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setValue(Math.min(100, Math.max(0, Math.round(next))));
  }

  return (
    <figure className="project-visual demo">
      <div
        ref={stageRef}
        className="compare"
        onPointerDown={(event) => {
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          updateFromClientX(event.clientX);
        }}
        onPointerMove={(event) => {
          if (dragging.current) updateFromClientX(event.clientX);
        }}
        onPointerUp={(event) => {
          dragging.current = false;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <div className="compare__layer">
          <Scene variant="before" />
          <span className="compare__tag compare__tag--left">Date A · illustrative</span>
        </div>
        <div
          className="compare__layer compare__layer--after"
          style={{ clipPath: `inset(0 0 0 ${value}%)` }}
        >
          <Scene variant="after" />
          <span className="compare__tag compare__tag--right">Date B · illustrative</span>
        </div>
        {showMask ? (
          <div className="compare__layer compare__layer--overlay">
            <ChangeOverlay />
          </div>
        ) : null}
        <div className="compare__handle" style={{ left: `${value}%` }} aria-hidden="true">
          <span className="compare__grip" />
        </div>
        <p className="demo__stamp">Illustrative imagery · not satellite data or model output</p>
      </div>

      <div className="demo__bar compare__controls">
        <div className="field compare__range">
          <label className="field__label" htmlFor={`${id}-range`}>
            Reveal date B
          </label>
          <input
            id={`${id}-range`}
            type="range"
            min={0}
            max={100}
            step={1}
            value={value}
            onChange={(event) => setValue(Number(event.target.value))}
            className="compare__slider"
          />
        </div>
        <label className="compare__toggle">
          <input
            type="checkbox"
            checked={showMask}
            onChange={(event) => setShowMask(event.target.checked)}
          />
          <span>Show change mask</span>
        </label>
        <button
          type="button"
          className="demo__btn"
          onClick={() => {
            setValue(52);
            setShowMask(true);
          }}
        >
          Reset
        </button>
      </div>

      <figcaption className="project-visual__caption">
        Illustration: two drawn scenes of the same area, with seasonal colour, a cloud and a new
        building, plus the change mask between them. This is not satellite imagery, not LEVIR-CD or
        Sentinel-2 data, and not output from a Chronos model. Chronos is in development and has no
        trained release or benchmark result yet.
      </figcaption>
    </figure>
  );
}
