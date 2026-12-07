"use client";

import type { DomainIllustration } from "@/content/domains";
import { useSceneDraw } from "@/components/domains/use-scene-draw";

/*
 * Why the figures carry `suppressHydrationWarning` on their elements.
 *
 * These three drawings are server-rendered, deterministic SVG: the markup the
 * browser receives is exactly the markup React expects. Extensions that
 * restyle pages (Dark Reader and its relatives) run before hydration and write
 * inline `style` and `data-darkreader-inline-*` attributes onto every painted
 * SVG node. React 19 reports that as a hydration mismatch, one element at a
 * time, even though nothing in our tree disagrees. Suppression here is scoped
 * to presentational, static geometry, so the rest of the page still hydrates
 * normally and real mismatches are still reported.
 */

/* ------------------------------------------------------------------ *
 * Shared helpers
 * ------------------------------------------------------------------ */

type Point = readonly [number, number];

function pathFrom(points: readonly Point[], close = false): string {
  const body = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  return close ? `${body} Z` : body;
}

function ellipsePoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rotationDegrees: number,
  count: number,
): Point[] {
  const rotation = (rotationDegrees * Math.PI) / 180;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  const points: Point[] = [];

  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;
    const x = rx * Math.cos(angle);
    const y = ry * Math.sin(angle);
    points.push([cx + x * cos - y * sin, cy + x * sin + y * cos]);
  }

  return points;
}

function cubicPoints(p0: Point, p1: Point, p2: Point, p3: Point, count: number): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index += 1) {
    const t = index / (count - 1);
    const a = (1 - t) ** 3;
    const b = 3 * (1 - t) ** 2 * t;
    const c = 3 * (1 - t) * t ** 2;
    const d = t ** 3;
    points.push([
      a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
      a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
    ]);
  }
  return points;
}

function closestPair(a: readonly Point[], b: readonly Point[]): { ia: number; ib: number; gap: number } {
  let ia = 0;
  let ib = 0;
  let gap = Number.POSITIVE_INFINITY;

  for (let first = 0; first < a.length; first += 1) {
    const pointA = a[first];
    if (!pointA) continue;
    for (let second = 0; second < b.length; second += 1) {
      const pointB = b[second];
      if (!pointB) continue;
      const dx = pointA[0] - pointB[0];
      const dy = pointA[1] - pointB[1];
      const distance = dx * dx + dy * dy;
      if (distance < gap) {
        gap = distance;
        ia = first;
        ib = second;
      }
    }
  }

  return { ia, ib, gap: Math.sqrt(gap) };
}

/* ------------------------------------------------------------------ *
 * Space Technology — an orbital crossing with a miss distance
 * ------------------------------------------------------------------ */

const ORBIT_CENTRE: Point = [316, 238];
const orbit = ellipsePoints(ORBIT_CENTRE[0], ORBIT_CENTRE[1], 258, 132, -13, 200);
// A crossing trajectory that misses the orbit by ~40 units. The gap is real:
// the two paths never intersect, which is what the diagram is about.
const crossing = cubicPoints([624, 271], [554, 299], [455, 358], [410, 399], 140);
const approach = closestPair(orbit, crossing);

const orbitStart = (approach.ia - 26 + orbit.length) % orbit.length;
const crossingStart = Math.max(0, approach.ib - 34);

function pointAt(points: readonly Point[], index: number): Point {
  return points[Math.min(points.length - 1, Math.max(0, index))] ?? points[0] ?? [0, 0];
}

const approachA = pointAt(orbit, approach.ia);
const approachB = pointAt(crossing, approach.ib);

function OrbitDiagram() {
  const ref = useSceneDraw((root, gsap) => {
    const svg = root;
    const orbitPath = svg.querySelector<SVGPathElement>("[data-orbit]");
    const crossPath = svg.querySelector<SVGPathElement>("[data-crossing]");
    const body = svg.querySelector<SVGCircleElement>("[data-body]");
    const objectA = svg.querySelector<SVGCircleElement>("[data-object-a]");
    const objectB = svg.querySelector<SVGCircleElement>("[data-object-b]");
    const miss = svg.querySelector<SVGPathElement>("[data-miss]");
    const missTicks = svg.querySelector<SVGGElement>("[data-miss-ticks]");

    if (!orbitPath || !crossPath || !objectA || !objectB || !miss) return;

    [orbitPath, crossPath].forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });
    gsap.set([body, miss], { opacity: 0 });
    const startA = pointAt(orbit, orbitStart);
    const startB = pointAt(crossing, crossingStart);
    gsap.set(objectA, { attr: { cx: startA[0], cy: startA[1] }, opacity: 0 });
    gsap.set(objectB, { attr: { cx: startB[0], cy: startB[1] }, opacity: 0 });
    if (missTicks) gsap.set(missTicks, { opacity: 0 });

    const timeline = gsap
      .timeline({
        scrollTrigger: { trigger: svg, start: "top 82%", once: true },
        defaults: { ease: "power2.inOut" },
      })
      .to(orbitPath, { strokeDashoffset: 0, duration: 1.4 }, 0)
      .to(crossPath, { strokeDashoffset: 0, duration: 1.1 }, 0.15)
      .to(body, { opacity: 1, duration: 0.6 }, 0.6)
      .to([objectA, objectB], { opacity: 1, duration: 0.4 }, 0.95)
      .to(
        [objectA, objectB],
        {
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: function travel() {
            const progress = this.progress();
            const indexA = (orbitStart + 26 * progress) % orbit.length;
            const indexB = crossingStart + 34 * progress;
            const pointA = pointAt(orbit, Math.round(indexA));
            const pointB = pointAt(crossing, Math.round(indexB));
            objectA.setAttribute("cx", pointA[0].toFixed(2));
            objectA.setAttribute("cy", pointA[1].toFixed(2));
            objectB.setAttribute("cx", pointB[0].toFixed(2));
            objectB.setAttribute("cy", pointB[1].toFixed(2));
          },
        },
        1.1,
      )
      .to(miss, { opacity: 1, duration: 0.35 }, 2.55)
      .to(missTicks, { opacity: 1, duration: 0.35 }, 2.55);

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  });

  return (
    <svg
      ref={ref}
      suppressHydrationWarning
      viewBox="0 0 640 480"
      className="illustration-svg"
      role="img"
      aria-label="Diagram: an object on an elliptical orbit and a second object on a crossing path, with the miss distance between them marked."
    >
      <path
        suppressHydrationWarning
        data-crossing
        d={pathFrom(crossing)}
        fill="none"
        stroke="var(--dust)"
        strokeOpacity="0.42"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <path
        suppressHydrationWarning
        data-orbit
        d={pathFrom(orbit, true)}
        fill="none"
        stroke="var(--limb)"
        strokeOpacity="0.85"
        strokeWidth="1.15"
      />

      <circle suppressHydrationWarning data-body cx={ORBIT_CENTRE[0]} cy={ORBIT_CENTRE[1]} r="17" fill="var(--starlight)" fillOpacity="0.16" stroke="var(--starlight)" strokeOpacity="0.7" strokeWidth="1" />
      <circle suppressHydrationWarning cx={ORBIT_CENTRE[0]} cy={ORBIT_CENTRE[1]} r="5" fill="var(--starlight)" fillOpacity="0.9" />

      <g data-miss-ticks opacity="1" suppressHydrationWarning>
        <path
          suppressHydrationWarning
          d={`M ${approachA[0] - 5} ${approachA[1] + 4} L ${approachA[0] + 5} ${approachA[1] - 4}`}
          stroke="var(--starlight)"
          strokeOpacity="0.75"
          strokeWidth="1"
        />
        <path
          suppressHydrationWarning
          d={`M ${approachB[0] - 5} ${approachB[1] + 4} L ${approachB[0] + 5} ${approachB[1] - 4}`}
          stroke="var(--starlight)"
          strokeOpacity="0.75"
          strokeWidth="1"
        />
      </g>

      <path
        suppressHydrationWarning
        data-miss
        d={pathFrom([approachA, approachB])}
        stroke="var(--starlight)"
        strokeOpacity="0.9"
        strokeWidth="1.2"
        fill="none"
      />

      <circle
        suppressHydrationWarning
        data-object-a
        cx={approachA[0]}
        cy={approachA[1]}
        r="5.5"
        fill="var(--starlight)"
      />
      <circle suppressHydrationWarning data-object-b cx={approachB[0]} cy={approachB[1]} r="5.5" fill="var(--foil)" />

    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * AI and Machine Learning — a transit isolated from noise
 * ------------------------------------------------------------------ */

function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const CURVE_COUNT = 170;
const DIP_CENTRE = 0.615;
const DIP_WIDTH = 0.036;

const rawValues: number[] = [];
const cleanValues: number[] = [];

{
  const random = seeded(99173);
  for (let index = 0; index < CURVE_COUNT; index += 1) {
    const x = index / (CURVE_COUNT - 1);
    const baseline =
      0.62 + 0.085 * Math.sin(x * 6.1 + 0.4) + 0.045 * Math.sin(x * 13.3 + 1.2) + 0.012 * x;
    const dip = 0.13 * Math.exp(-((x - DIP_CENTRE) ** 2) / (2 * DIP_WIDTH * DIP_WIDTH));
    const noise = (random() - 0.5) * 0.045;
    rawValues.push(baseline - dip + noise);
    cleanValues.push(baseline - dip * 1.05);
  }
}

const PLOT_LEFT = 56;
const PLOT_WIDTH = 528;
const RAW_TOP = 70;
const RAW_HEIGHT = 108;
const CLEAN_TOP = 268;
const CLEAN_HEIGHT = 108;

function plotPoints(values: readonly number[], top: number, height: number): Point[] {
  return values.map((value, index) => [
    PLOT_LEFT + (index / (values.length - 1)) * PLOT_WIDTH,
    top + height - value * height,
  ]);
}

const rawPoints = plotPoints(rawValues, RAW_TOP, RAW_HEIGHT);
const cleanPoints = plotPoints(cleanValues, CLEAN_TOP, CLEAN_HEIGHT);
const dipX = PLOT_LEFT + DIP_CENTRE * PLOT_WIDTH;
const dipHalfWidth = DIP_WIDTH * PLOT_WIDTH * 2.6;
const cleanMin = cleanPoints.reduce<Point>((best, point) => (point[1] > best[1] ? point : best), cleanPoints[0] ?? [0, 0]);

function LightCurve() {
  const ref = useSceneDraw((root, gsap) => {
    const rawPanel = root.querySelector<SVGPathElement>("[data-raw]");
    const cleanPanel = root.querySelector<SVGPathElement>("[data-clean]");
    const frame = root.querySelector<SVGRectElement>("[data-frame]");
    const marker = root.querySelector<SVGCircleElement>("[data-marker]");
    const labels = root.querySelectorAll<SVGElement>("[data-label]");

    if (!rawPanel || !cleanPanel || !frame || !marker) return;

    const rawLength = rawPanel.getTotalLength();
    const cleanLength = cleanPanel.getTotalLength();
    gsap.set(rawPanel, { strokeDasharray: rawLength, strokeDashoffset: rawLength });
    gsap.set(cleanPanel, { strokeDasharray: cleanLength, strokeDashoffset: cleanLength });
    gsap.set(frame, { opacity: 0 });
    gsap.set(marker, { opacity: 0 });
    gsap.set(labels, { opacity: 0 });

    gsap
      .timeline({
        scrollTrigger: { trigger: root, start: "top 82%", once: true },
        defaults: { ease: "power2.inOut" },
      })
      .to(labels, { opacity: 1, duration: 0.5 }, 0)
      .to(rawPanel, { strokeDashoffset: 0, duration: 1.5 }, 0.1)
      .to(frame, { opacity: 1, duration: 0.45 }, 1.5)
      .to(cleanPanel, { strokeDashoffset: 0, duration: 1.1 }, 1.7)
      .to(marker, { opacity: 1, duration: 0.4 }, 2.75);

    return () => {
      gsap.killTweensOf([rawPanel, cleanPanel, frame, marker, ...Array.from(labels)]);
    };
  });

  return (
    <svg
      ref={ref}
      suppressHydrationWarning
      viewBox="0 0 640 480"
      className="illustration-svg"
      role="img"
      aria-label="Diagram: a noisy light curve with a small transit dip, and beneath it the same signal cleaned, with the dip marked."
    >
      <line suppressHydrationWarning x1={PLOT_LEFT} x2={PLOT_LEFT + PLOT_WIDTH} y1={RAW_TOP + RAW_HEIGHT + 16} y2={RAW_TOP + RAW_HEIGHT + 16} stroke="var(--twilight)" strokeWidth="1" />
      <line suppressHydrationWarning x1={PLOT_LEFT} x2={PLOT_LEFT + PLOT_WIDTH} y1={CLEAN_TOP + CLEAN_HEIGHT + 16} y2={CLEAN_TOP + CLEAN_HEIGHT + 16} stroke="var(--twilight)" strokeWidth="1" />

      <g data-label suppressHydrationWarning>
        <text suppressHydrationWarning x={PLOT_LEFT} y={RAW_TOP - 22} fill="var(--dust)" fontFamily="var(--font-plex)" fontSize="11">
          raw signal
        </text>
        <text suppressHydrationWarning x={PLOT_LEFT} y={CLEAN_TOP - 22} fill="var(--dust)" fontFamily="var(--font-plex)" fontSize="11">
          cleaned
        </text>
        <text suppressHydrationWarning x={PLOT_LEFT + PLOT_WIDTH} y={RAW_TOP - 22} textAnchor="end" fill="var(--dust)" fontFamily="var(--font-plex)" fontSize="11">
          time
        </text>
      </g>

      <path suppressHydrationWarning data-raw d={pathFrom(rawPoints)} fill="none" stroke="var(--starlight)" strokeOpacity="0.55" strokeWidth="1" />

      <rect
        suppressHydrationWarning
        data-frame
        x={dipX - dipHalfWidth}
        y={RAW_TOP - 12}
        width={dipHalfWidth * 2}
        height={RAW_HEIGHT + 32}
        fill="none"
        stroke="var(--limb)"
        strokeOpacity="0.9"
        strokeWidth="1"
      />
      <rect
        suppressHydrationWarning
        x={dipX - dipHalfWidth}
        y={CLEAN_TOP - 12}
        width={dipHalfWidth * 2}
        height={CLEAN_HEIGHT + 32}
        fill="var(--limb)"
        fillOpacity="0.04"
        stroke="var(--limb)"
        strokeOpacity="0.25"
        strokeWidth="1"
        strokeDasharray="2 4"
      />

      <path suppressHydrationWarning data-clean d={pathFrom(cleanPoints)} fill="none" stroke="var(--limb)" strokeWidth="1.4" strokeOpacity="0.95" />

      <circle suppressHydrationWarning data-marker cx={cleanMin[0]} cy={cleanMin[1] - 9} r="3.2" fill="var(--foil)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Science and Materials — an isometric lattice, one atom in foil
 * ------------------------------------------------------------------ */

type LatticeNode = { id: string; i: number; j: number; k: number; foil: boolean };

const I_RANGE = 4;
const J_RANGE = 2;
const K_RANGE = 4;

const latticeNodes: LatticeNode[] = [];
for (let i = 0; i < I_RANGE; i += 1) {
  for (let j = 0; j < J_RANGE; j += 1) {
    for (let k = 0; k < K_RANGE; k += 1) {
      latticeNodes.push({
        id: `${i}-${j}-${k}`,
        i,
        j,
        k,
        foil: i === 3 && j === 1 && k === 0,
      });
    }
  }
}

const latticeBonds: { from: LatticeNode; to: LatticeNode }[] = [];
for (const node of latticeNodes) {
  for (const [di, dj, dk] of [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ] as const) {
    const target = latticeNodes.find(
      (candidate) =>
        candidate.i === node.i + di && candidate.j === node.j + dj && candidate.k === node.k + dk,
    );
    if (target) latticeBonds.push({ from: node, to: target });
  }
}

const CENTRE_I = (I_RANGE - 1) / 2;
const CENTRE_K = (K_RANGE - 1) / 2;

function projectLattice(i: number, j: number, k: number, phase: number): Point {
  const x = i - CENTRE_I;
  const y = j;
  const z = k - CENTRE_K;

  const cos = Math.cos(phase);
  const sin = Math.sin(phase);
  const rotatedX = x * cos + z * sin;
  const rotatedZ = -x * sin + z * cos;

  const scale = 96;
  const screenX = 320 + (rotatedX - rotatedZ) * 0.866 * scale;
  const screenY = 268 + ((rotatedX + rotatedZ) * 0.5 - y * 1.3) * scale * 0.8;
  return [screenX, screenY];
}

function CrystalLattice() {
  const ref = useSceneDraw((root, gsap) => {
    const bonds = Array.from(root.querySelectorAll<SVGLineElement>("[data-bond]"));
    const atoms = Array.from(root.querySelectorAll<SVGCircleElement>("[data-atom]"));
    const state = { phase: -0.12 };

    const draw = () => {
      bonds.forEach((bond) => {
        const from = bond.dataset.from;
        const to = bond.dataset.to;
        const fromNode = latticeNodes.find((node) => node.id === from);
        const toNode = latticeNodes.find((node) => node.id === to);
        if (!fromNode || !toNode) return;
        const [x1, y1] = projectLattice(fromNode.i, fromNode.j, fromNode.k, state.phase);
        const [x2, y2] = projectLattice(toNode.i, toNode.j, toNode.k, state.phase);
        bond.setAttribute("x1", x1.toFixed(2));
        bond.setAttribute("y1", y1.toFixed(2));
        bond.setAttribute("x2", x2.toFixed(2));
        bond.setAttribute("y2", y2.toFixed(2));
      });
      atoms.forEach((atom) => {
        const node = latticeNodes.find((candidate) => candidate.id === atom.dataset.node);
        if (!node) return;
        const [x, y] = projectLattice(node.i, node.j, node.k, state.phase);
        atom.setAttribute("cx", x.toFixed(2));
        atom.setAttribute("cy", y.toFixed(2));
      });
    };

    gsap.set(bonds, { opacity: 0 });
    gsap.set(atoms, { opacity: 0 });

    const timeline = gsap.timeline({
      scrollTrigger: { trigger: root, start: "top 82%", once: true },
    });

    timeline
      .to(bonds, { opacity: 1, duration: 0.9, stagger: 0.012, ease: "power1.out" }, 0)
      .to(atoms, { opacity: 1, duration: 0.5, stagger: 0.025, ease: "power1.out" }, 0.5)
      .to(state, { phase: 0.1, duration: 4.5, ease: "sine.inOut", onUpdate: draw }, 0.2);

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  });

  return (
    <svg
      ref={ref}
      suppressHydrationWarning
      viewBox="0 0 640 480"
      className="illustration-svg"
      role="img"
      aria-label="Diagram: a crystal lattice drawn in isometric projection, with a single atom highlighted in gold."
    >
      <g>
        {latticeBonds.map((bond) => (
          <line
            suppressHydrationWarning
            key={`${bond.from.id}-${bond.to.id}`}
            data-bond
            data-from={bond.from.id}
            data-to={bond.to.id}
            x1={projectLattice(bond.from.i, bond.from.j, bond.from.k, -0.12)[0]}
            y1={projectLattice(bond.from.i, bond.from.j, bond.from.k, -0.12)[1]}
            x2={projectLattice(bond.to.i, bond.to.j, bond.to.k, -0.12)[0]}
            y2={projectLattice(bond.to.i, bond.to.j, bond.to.k, -0.12)[1]}
            stroke="var(--limb)"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        ))}
      </g>
      <g>
        {latticeNodes.map((node) => {
          const [x, y] = projectLattice(node.i, node.j, node.k, -0.12);
          return (
            <circle
              suppressHydrationWarning
              key={node.id}
              data-atom
              data-node={node.id}
              cx={x}
              cy={y}
              r={node.foil ? 8.5 : 5.6}
              fill={node.foil ? "var(--foil)" : "var(--starlight)"}
              fillOpacity={node.foil ? 1 : 0.82}
              stroke={node.foil ? "var(--foil)" : "var(--starlight)"}
              strokeOpacity={node.foil ? 0.35 : 0}
              strokeWidth={node.foil ? 6 : 0}
            />
          );
        })}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Registry
 * ------------------------------------------------------------------ */

export function DomainIllustration({
  name,
  className = "",
}: {
  name: DomainIllustration;
  className?: string;
}) {
  return (
    <div className={className}>
      {name === "orbit" ? <OrbitDiagram /> : null}
      {name === "light-curve" ? <LightCurve /> : null}
      {name === "lattice" ? <CrystalLattice /> : null}
    </div>
  );
}
