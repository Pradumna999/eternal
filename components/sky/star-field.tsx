/**
 * The no-WebGL fallback: a pre-composed, deterministic star field.
 *
 * Rendered only when WebGL is unavailable or the device asks to save power.
 * The seed is fixed, so server and client output match.
 */
function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Star = { x: number; y: number; r: number; o: number };

function buildStars(count: number, seed: number, maxRadius: number): Star[] {
  const random = mulberry32(seed);
  const stars: Star[] = [];
  for (let index = 0; index < count; index += 1) {
    const x = random() * 1440;
    const y = random() * 900;
    const r = 0.35 + random() * maxRadius;
    const o = 0.18 + random() * 0.62;
    stars.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, r, o });
  }
  return stars;
}

const farStars = buildStars(150, 20261, 0.55);
const midStars = buildStars(70, 40263, 0.8);
const nearStars = buildStars(22, 80264, 1.15);

function StarGroup({
  stars,
  opacity,
  className,
}: {
  stars: Star[];
  opacity: number;
  className: string;
}) {
  return (
    <g fill="#ece8df" opacity={opacity} className={className}>
      {stars.map((star, index) => (
        <circle
          key={`${star.x}-${star.y}-${index}`}
          cx={star.x}
          cy={star.y}
          r={star.r}
          opacity={star.o}
        />
      ))}
    </g>
  );
}

export function StarField() {
  return (
    <div className="sky__fallback">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <StarGroup stars={farStars} opacity={0.7} className="sky__stars sky__stars--far" />
        <StarGroup stars={midStars} opacity={0.9} className="sky__stars sky__stars--mid" />
        <StarGroup stars={nearStars} opacity={1} className="sky__stars sky__stars--near" />
      </svg>
    </div>
  );
}
