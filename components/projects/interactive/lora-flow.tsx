"use client";

import { useId, useRef, useState, type CSSProperties } from "react";

const stages = [
  {
    number: "01",
    label: "Base Model",
    title: "Start from the unquantized model",
    body: "Run all 14,263 PopQA questions in FP16. A fact counts as known only when the model answers it correctly in two FP16 runs that differ in batch size and order. That gives a measured numerical noise floor.",
    metric: "14,263 questions · noise floor measured",
  },
  {
    number: "02",
    label: "Quantization",
    title: "Compress the weights",
    body: "Test NF4 through bitsandbytes and asymmetric round-to-nearest at 3 and 4 bits with group size 128. Aggregate accuracy moves little. On Qwen2.5-1.5B, 4-bit NF4 lowers aggregate exact match by 1.64 points while breaking 18.3% of stably known facts. On SmolLM2-1.7B, the same quantizer breaks 22.3%.",
    metric: "18.3% of known facts broken (Qwen2.5-1.5B, 4-bit NF4)",
  },
  {
    number: "03",
    label: "Knowledge Evaluation",
    title: "Follow each fact through its states",
    body: "Track every fact from FP16 to quantized to repaired. Compare against controls: an unchanged rerun, Gaussian weight noise, shuffled-answer training and the same LoRA applied to the unquantized model.",
    metric: "Per-fact exact match and gold-answer log-probability",
  },
  {
    number: "04",
    label: "LoRA Adaptation",
    title: "Try short repair steps",
    body: "A text-only LoRA step on WikiText-2 restores 42.5% of broken facts at 3-bit RTN and 32.9% at 4-bit. At 4-bit, a shuffled-answer control already recovers 26.0%, so the margin over controls is modest. Training directly on broken facts restores 95.1% at 3-bit and 99.2% at 4-bit, but held-out facts about other subjects recover only 47.2% and 56.5%.",
    metric: "32.9% recovered at 4-bit vs 26.0% shuffled-answer control",
  },
  {
    number: "05",
    label: "Re-evaluation",
    title: "Measure what changed, including calibration",
    body: "Question–answer repair raises the model's mean top-1 probability on facts it never knew, from 8–13% to 39–50%. Text-only repair does not. These results come from one model and one seed per arm, so they are a measured signal, not a general claim.",
    metric: "One model · one seed per arm · one benchmark",
  },
] as const;

export function LoraFlow({ onError: _onError }: { onError: () => void }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const stage = stages[active] ?? stages[0];
  const count = stages.length;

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
    <figure className="project-visual demo flow">
      <div className="flow__head">
        <p className="data text-foil/95 uppercase">Fig. · Quantization and LoRA repair workflow</p>
        <p className="data">Five stages · select to inspect</p>
      </div>

      <div
        className="flow__track"
        role="tablist"
        aria-label="LoRA repair research workflow"
        onKeyDown={onKeyDown}
        style={{ "--flow-progress": `${(active / (count - 1)) * 100}%` } as CSSProperties}
      >
        {stages.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.label}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              className="flow__node"
              data-active={selected}
              onClick={() => setActive(index)}
            >
              <span className="flow__node-num data">{item.number}</span>
              <span className="flow__node-label">{item.label}</span>
            </button>
          );
        })}
        <span className="flow__rail" aria-hidden="true">
          <span className="flow__rail-fill" />
        </span>
      </div>

      <div
        key={active}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="flow__panel"
      >
        <p className="flow__index" aria-hidden="true">
          {stage.number}
        </p>
        <div>
          <h3 className="flow__title">{stage.title}</h3>
          <p className="flow__body">{stage.body}</p>
          <p className="flow__metric data">{stage.metric}</p>
        </div>
      </div>

      <figcaption className="project-visual__caption">
        Conceptual workflow diagram. Percentages are the measured values reported on the LoRA
        Repair project page for Qwen2.5-1.5B unless stated. They come from one model, one seed per
        arm and one benchmark; they are not a general claim about other models or tasks.
      </figcaption>
    </figure>
  );
}
