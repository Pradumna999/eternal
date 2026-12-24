import type { ProjectVisualKind } from "@/lib/content/schema";

/**
 * Project figures.
 *
 * These are drawn, not photographic. They are schematics of the method, and
 * each caption says so. No client JavaScript: motion is CSS only, so the
 * figure is complete in the initial HTML and stops under reduced motion.
 */

const FACT_COUNT = 96;
const BROKEN = new Set([4, 9, 13, 17, 22, 26, 31, 35, 38, 43, 47, 52, 56, 61, 65, 70, 74, 79, 83, 88]);
const FIXED = new Set([4, 13, 22, 31, 38, 47, 56, 65, 74, 83]);

function FactGrid({ state }: { state: "known" | "broken" | "repaired" }) {
  return (
    <div className="quant__grid" aria-hidden="true">
      {Array.from({ length: FACT_COUNT }, (_, index) => {
        const broken = BROKEN.has(index);
        const fixed = FIXED.has(index);
        const modifier =
          state === "known"
            ? broken
              ? " quant__fact--fragile"
              : ""
            : state === "broken"
              ? broken
                ? " quant__fact--broken"
                : ""
              : broken
                ? fixed
                  ? " quant__fact--fixed"
                  : " quant__fact--broken"
                : "";
        return <span key={index} className={`quant__fact${modifier}`} />;
      })}
    </div>
  );
}

const CHANGE_COUNT = 84;
const CHANGED = new Set([13, 14, 25, 26, 27, 38, 39, 50, 51, 62, 63, 74]);

function ChangeTile({ variant }: { variant: "before" | "after" | "mask" }) {
  return (
    <div className={`change__tile change__tile--${variant}`} aria-hidden="true">
      {Array.from({ length: CHANGE_COUNT }, (_, index) => {
        const changed = CHANGED.has(index);
        const tone = (index * 13) % 5;
        const base = variant === "before" ? tone : (index * 7 + 2) % 5;
        return (
          <span
            key={index}
            className={`change__cell${
              variant === "mask"
                ? changed
                  ? " change__cell--masked"
                  : ""
                : changed && variant === "after"
                  ? " change__cell--changed"
                  : ""
            }`}
            style={
              variant === "mask" || changed
                ? undefined
                : { opacity: 0.18 + base * 0.09 }
            }
          />
        );
      })}
    </div>
  );
}

function ConjunctionFigure() {
  return (
    <div className="orbital" aria-hidden="true">
      <div className="orbital__globe">
        <div className="orbital__grid" />
      </div>
      <div className="orbital__plane orbital__plane--a">
        <div className="orbital__ring">
          <span className="orbital__sat orbital__sat--a" />
        </div>
      </div>
      <div className="orbital__plane orbital__plane--b">
        <div className="orbital__ring orbital__ring--b">
          <span className="orbital__sat orbital__sat--b" />
        </div>
      </div>
      <div className="orbital__plane orbital__plane--c">
        <div className="orbital__ring orbital__ring--c" />
      </div>

      <div className="orbital__encounter">
        <span className="orbital__dot orbital__dot--a" />
        <span className="orbital__miss" />
        <span className="orbital__dot orbital__dot--b" />
        <span className="orbital__tag">miss distance</span>
      </div>

      <p className="orbital__note">screening funnel / relative motion</p>
    </div>
  );
}

function QuantizationFigure() {
  return (
    <div className="quant" aria-hidden="true">
      <div className="quant__panel">
        <p className="quant__label">FP16</p>
        <FactGrid state="known" />
        <p className="quant__metric">known facts</p>
      </div>
      <span className="quant__flow" />
      <div className="quant__panel">
        <p className="quant__label">4-bit RTN</p>
        <FactGrid state="broken" />
        <p className="quant__metric">
          <span className="text-foil">23.6%</span> broken
        </p>
      </div>
      <span className="quant__flow" />
      <div className="quant__panel">
        <p className="quant__label">+ LoRA</p>
        <FactGrid state="repaired" />
        <p className="quant__metric">
          <span className="text-limb-ink">32.9%</span> recovered
        </p>
      </div>
    </div>
  );
}

function ChangeFigure() {
  return (
    <div className="change" aria-hidden="true">
      <div className="change__frame">
        <p className="change__label">date A</p>
        <ChangeTile variant="before" />
      </div>
      <span className="change__flow" />
      <div className="change__frame">
        <p className="change__label">date B</p>
        <ChangeTile variant="after" />
      </div>
      <span className="change__flow" />
      <div className="change__frame">
        <p className="change__label">change mask</p>
        <ChangeTile variant="mask" />
      </div>
    </div>
  );
}

/* Amorphous network (static fallback) ------------------------------ */

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function buildAmorphousNetwork() {
  const rand = seeded(7);
  const centres: { x: number; y: number }[] = [];
  let guard = 0;
  while (centres.length < 12 && guard < 500) {
    guard += 1;
    const x = 34 + rand() * 232;
    const y = 34 + rand() * 150;
    if (centres.every((other) => Math.hypot(other.x - x, other.y - y) > 46)) {
      centres.push({ x, y });
    }
  }

  const bonds: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const oxygens: { x: number; y: number }[] = [];

  centres.forEach((centre) => {
    const base = rand() * Math.PI * 2;
    for (let k = 0; k < 4; k += 1) {
      const angle = base + (k * Math.PI) / 2 + (rand() - 0.5) * 0.45;
      const length = 18 + rand() * 7;
      const x = Math.min(294, Math.max(8, centre.x + Math.cos(angle) * length));
      const y = Math.min(186, Math.max(8, centre.y + Math.sin(angle) * length));
      oxygens.push({ x, y });
      bonds.push({ x1: centre.x, y1: centre.y, x2: x, y2: y });
    }
  });

  return { centres, oxygens, bonds };
}

const AMORPHOUS = buildAmorphousNetwork();

function AmorphousFigure() {
  return (
    <div className="amorphous" aria-hidden="true">
      <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
        {AMORPHOUS.bonds.map((bond, index) => (
          <line
            key={`b-${index}`}
            className="amorphous__bond"
            x1={bond.x1}
            y1={bond.y1}
            x2={bond.x2}
            y2={bond.y2}
          />
        ))}
        {AMORPHOUS.oxygens.map((atom, index) => (
          <circle key={`o-${index}`} className="amorphous__o" cx={atom.x} cy={atom.y} r="2.1" />
        ))}
        {AMORPHOUS.centres.map((atom, index) => (
          <circle key={`si-${index}`} className="amorphous__si" cx={atom.x} cy={atom.y} r="3.3" />
        ))}
      </svg>
      <div className="amorphous__legend">
        <span data-el="si">Si · silicon</span>
        <span data-el="o">O · oxygen</span>
      </div>
      <p className="amorphous__pipeline">
        select material → generate structures → reference data → MLIP training → validation →
        evaluation → reproducibility
      </p>
    </div>
  );
}

const captions: Record<ProjectVisualKind, string> = {
  conjunction:
    "Schematic: two objects on tilted orbits with their closest approach marked. Not to scale, and not a plot of live catalogue data.",
  quantization:
    "Schematic: known facts followed from FP16 through 4-bit round-to-nearest quantization and a LoRA repair step. Cell count is illustrative; the percentages are the measured values for Qwen2.5-1.5B.",
  change:
    "Schematic: two dates of the same area and the change mask between them. Not satellite imagery, and not a result from the current model.",
  amorphous:
    "Schematic: a disordered silicon–oxygen network and the proposed MLIP workflow. Illustrative only; not a relaxed structure, simulation output or result. The project is proposed and not active.",
};

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <figure className={`project-visual project-visual--${kind}`}>
      {kind === "conjunction" ? <ConjunctionFigure /> : null}
      {kind === "quantization" ? <QuantizationFigure /> : null}
      {kind === "change" ? <ChangeFigure /> : null}
      {kind === "amorphous" ? <AmorphousFigure /> : null}
      <figcaption className="project-visual__caption">{captions[kind]}</figcaption>
    </figure>
  );
}
