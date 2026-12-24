"use client";

import { useId, useRef, useState } from "react";
import { buildSteps } from "@/content/governance";

/**
 * How We Build Together.
 *
 * A five-stage process diagram. The stages are real tabs, so they work by
 * keyboard, touch and screen reader without any animation library. The active
 * stage opens a short panel with its owner, detail and outputs.
 */
export function BuildProcess() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const step = buildSteps[active] ?? buildSteps[0];
  const count = buildSteps.length;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    let next = active;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active + 1) % count;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  return (
    <figure className="process">
      <div className="process__head">
        <p className="data text-foil/95 uppercase">Fig. 01 · Project development</p>
        <p className="data">Core Team directed · five stages</p>
      </div>

      <div
        className="process__track"
        role="tablist"
        aria-label="How We Build Together"
        onKeyDown={onKeyDown}
      >
        {buildSteps.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.title}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              className="process__node"
              data-active={selected}
              onClick={() => setActive(index)}
            >
              <span className="process__mark" aria-hidden="true">
                <span className="process__dot" />
                <span className="data process__num">{item.number}</span>
              </span>
              <span className="process__node-title">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="process__panel"
      >
        <div>
          <p className="process__index" aria-hidden="true">
            {step.number}
          </p>
          <p className="process__owner">{step.owner}</p>
        </div>

        <div>
          <h3 className="process__title">{step.title}</h3>
          <p className="process__summary">{step.summary}</p>
          <p className="process__detail">{step.detail}</p>
        </div>

        <div>
          <p className="process__outputs-title">Outputs</p>
          <ul className="process__outputs">
            {step.outputs.map((output) => (
              <li key={output}>{output}</li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
