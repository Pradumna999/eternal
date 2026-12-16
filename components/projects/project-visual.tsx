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

const captions: Record<ProjectVisualKind, string> = {
  conjunction:
    "Schematic: two objects on tilted orbits with their closest approach marked. Not to scale, and not a plot of live catalogue data.",
  quantization:
    "Schematic: known facts followed from FP16 through 4-bit round-to-nearest quantization and a LoRA repair step. Cell count is illustrative; the percentages are the measured values for Qwen2.5-1.5B.",
  change:
    "Schematic: two dates of the same area and the change mask between them. Not satellite imagery, and not a result from the current model.",
};

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <figure className={`project-visual project-visual--${kind}`}>
      {kind === "conjunction" ? <ConjunctionFigure /> : null}
      {kind === "quantization" ? <QuantizationFigure /> : null}
      {kind === "change" ? <ChangeFigure /> : null}
      <figcaption className="project-visual__caption">{captions[kind]}</figcaption>
    </figure>
  );
}
