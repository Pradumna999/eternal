import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Mesh,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

/**
 * The ascent.
 *
 * A procedural star field on three depths, a dust layer, and a limb glow drawn
 * in a fragment shader. The camera rises with scroll; the horizon drops away
 * and the glow loses intensity. Nothing is downloaded.
 *
 * Star count and pixel ratio are capped for phones; rendering only happens on
 * scroll, during the two-second intro, and on resize.
 */

export type SkyScene = {
  setAscent: (value: number) => void;
  destroy: () => void;
};

const STAR_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute vec3 aTint;
  uniform float uReveal;
  uniform float uStars;
  uniform float uDpr;
  varying vec3 vTint;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;

    float attenuation = 30.0 / max(-mv.z, 6.0);
    gl_PointSize = clamp(aSize * uDpr * attenuation, 0.75 * uDpr, 7.0 * uDpr);

    float reveal = smoothstep(aSeed * 0.7, aSeed * 0.7 + 0.3, uReveal);
    float brightness = 0.55 + aSeed * 0.45;
    vAlpha = reveal * brightness * uStars;
    vTint = aTint;
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  varying vec3 vTint;
  varying float vAlpha;

  void main() {
    vec2 centred = gl_PointCoord - 0.5;
    float distanceSquared = dot(centred, centred);
    float alpha = smoothstep(0.25, 0.0, distanceSquared);
    if (alpha <= 0.001) discard;
    gl_FragColor = vec4(vTint, alpha * vAlpha);
  }
`;

const DUST_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uReveal;
  uniform float uDpr;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uDpr * (40.0 / max(-mv.z, 4.0));
    vAlpha = uReveal * (0.05 + aSeed * 0.09);
  }
`;

const DUST_FRAGMENT = /* glsl */ `
  varying float vAlpha;

  void main() {
    float distanceFromCentre = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = smoothstep(1.0, 0.1, distanceFromCentre);
    gl_FragColor = vec4(vec3(0.62, 0.71, 0.84), alpha * vAlpha);
  }
`;

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uHorizon;
  uniform float uIntensity;
  uniform float uAspect;

  void main() {
    float x = (vUv.x - 0.5) * uAspect;
    float curve = x * x * 0.42;
    float horizon = uHorizon - curve;
    float dy = vUv.y - horizon;

    float core = exp(-abs(dy) * 340.0);
    float narrow = exp(-max(dy, 0.0) * 44.0);
    float wide = exp(-max(dy, 0.0) * 7.5);

    float glow = wide * 0.22 + narrow * 0.46 + core * 0.5;
    vec3 limb = vec3(0.290, 0.498, 0.710);
    vec3 halo = vec3(0.62, 0.75, 0.88);
    vec3 colour = mix(limb, halo, clamp(narrow * 0.7 + core * 0.6, 0.0, 1.0));
    colour *= glow * uIntensity;

    float body = smoothstep(0.006, -0.018, dy);
    vec3 planet = vec3(0.010, 0.014, 0.026);
    colour = mix(colour, planet, body);

    float alpha = clamp(glow * uIntensity * 1.25 + body * 0.97, 0.0, 1.0);
    gl_FragColor = vec4(colour, alpha);
  }
`;

const STAR_TINTS = [
  [0.925, 0.91, 0.875], // starlight
  [0.765, 0.83, 0.9], // cool
  [0.92, 0.84, 0.71], // warm
] as const;

function randomFactory(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function easeOutCubic(value: number): number {
  const clamped = Math.min(1, Math.max(0, value));
  return 1 - (1 - clamped) ** 3;
}

export function createSkyScene(
  canvas: HTMLCanvasElement,
  { reducedMotion }: { reducedMotion: boolean },
): SkyScene {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: false,
    antialias: false,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });

  const maxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(maxDpr);
  renderer.autoClear = false;

  // The canvas is opaque: additive stars need something to add to.
  const clearColor = new Color("#08101f");
  const deepColor = new Color("#070a14");
  const skyColor = new Color("#08101f");
  renderer.setClearColor(skyColor, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(52, 1, 0.1, 300);
  camera.position.set(0, 0, 0);

  const isPhone = window.innerWidth < 768;
  const starCount = isPhone ? 850 : 2400;
  const random = randomFactory(7122026);

  const starPositions = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const starSeeds = new Float32Array(starCount);
  const starTints = new Float32Array(starCount * 3);

  for (let index = 0; index < starCount; index += 1) {
    const depthClass = index / starCount;
    const depth =
      depthClass < 0.55
        ? 62 + random() * 48
        : depthClass < 0.85
          ? 30 + random() * 30
          : 14 + random() * 14;

    const halfHeight = Math.tan((52 * Math.PI) / 180 / 2) * depth;
    const halfWidth = halfHeight * (window.innerWidth / Math.max(window.innerHeight, 1));

    const x = (random() * 2 - 1) * halfWidth * 1.06;
    const y = (random() * 2 - 1) * halfHeight * 1.08;
    const z = -depth;

    starPositions[index * 3] = x;
    starPositions[index * 3 + 1] = y;
    starPositions[index * 3 + 2] = z;

    const isBright = random() > 0.94;
    starSizes[index] = isBright ? 2.1 + random() * 0.7 : 0.85 + random() * 0.9;
    starSeeds[index] = random();

    const tintRoll = random();
    const tint =
      tintRoll > 0.94
        ? STAR_TINTS[2]
        : tintRoll > 0.68
          ? STAR_TINTS[1]
          : STAR_TINTS[0];
    starTints[index * 3] = tint[0];
    starTints[index * 3 + 1] = tint[1];
    starTints[index * 3 + 2] = tint[2];
  }

  const starGeometry = new BufferGeometry();
  starGeometry.setAttribute("position", new BufferAttribute(starPositions, 3));
  starGeometry.setAttribute("aSize", new BufferAttribute(starSizes, 1));
  starGeometry.setAttribute("aSeed", new BufferAttribute(starSeeds, 1));
  starGeometry.setAttribute("aTint", new BufferAttribute(starTints, 3));

  const starUniforms = {
    uReveal: { value: reducedMotion ? 1 : 0 },
    uStars: { value: reducedMotion ? 0.95 : 0.62 },
    uDpr: { value: maxDpr },
  };

  const starMaterial = new ShaderMaterial({
    uniforms: starUniforms,
    vertexShader: STAR_VERTEX,
    fragmentShader: STAR_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const stars = new Points(starGeometry, starMaterial);
  scene.add(stars);

  const dustCount = isPhone ? 70 : 190;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustSizes = new Float32Array(dustCount);
  const dustSeeds = new Float32Array(dustCount);

  for (let index = 0; index < dustCount; index += 1) {
    const depth = 9 + random() * 16;
    const halfHeight = Math.tan((52 * Math.PI) / 180 / 2) * depth;
    const halfWidth = halfHeight * (window.innerWidth / Math.max(window.innerHeight, 1));

    dustPositions[index * 3] = (random() * 2 - 1) * halfWidth * 1.1;
    dustPositions[index * 3 + 1] = (random() * 2 - 1) * halfHeight * 1.1;
    dustPositions[index * 3 + 2] = -depth;
    dustSizes[index] = 1.4 + random() * 3.4;
    dustSeeds[index] = random();
  }

  const dustGeometry = new BufferGeometry();
  dustGeometry.setAttribute("position", new BufferAttribute(dustPositions, 3));
  dustGeometry.setAttribute("aSize", new BufferAttribute(dustSizes, 1));
  dustGeometry.setAttribute("aSeed", new BufferAttribute(dustSeeds, 1));

  const dustUniforms = {
    uReveal: { value: reducedMotion ? 1 : 0 },
    uDpr: { value: maxDpr },
  };

  const dustMaterial = new ShaderMaterial({
    uniforms: dustUniforms,
    vertexShader: DUST_VERTEX,
    fragmentShader: DUST_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const dust = new Points(dustGeometry, dustMaterial);
  scene.add(dust);

  const atmosphereScene = new Scene();
  const atmosphereCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const atmosphereUniforms = {
    uHorizon: { value: reducedMotion ? 0.112 : 0.012 },
    uIntensity: { value: reducedMotion ? 0.92 : 0 },
    uAspect: { value: 1 },
  };
  const atmosphereMaterial = new ShaderMaterial({
    uniforms: atmosphereUniforms,
    vertexShader: ATMOSPHERE_VERTEX,
    fragmentShader: ATMOSPHERE_FRAGMENT,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const atmosphere = new Mesh(new PlaneGeometry(2, 2), atmosphereMaterial);
  atmosphereScene.add(atmosphere);

  let ascent = 0;
  let frameRequest = 0;
  let introStart = 0;
  let introRunning = !reducedMotion;
  let running = true;

  function resize(): void {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? window.innerWidth;
    const height = parent?.clientHeight ?? window.innerHeight;
    if (width === 0 || height === 0) return;

    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    atmosphereUniforms.uAspect.value = width / height;
    requestRender();
  }

  function render(): void {
    camera.position.y = ascent * 5.6;
    camera.position.z = ascent * -1.1;
    camera.updateMatrixWorld();

    skyColor.copy(clearColor).lerp(deepColor, ascent);
    renderer.setClearColor(skyColor, 1);

    atmosphereUniforms.uHorizon.value = 0.112 - ascent * 0.3;
    const rise = introRunning ? 0 : 1;

    if (introRunning) {
      const elapsed = (performance.now() - introStart) / 1000;
      starUniforms.uReveal.value = easeOutCubic(elapsed / 1.15);
      dustUniforms.uReveal.value = easeOutCubic((elapsed - 0.5) / 1.1);

      const riseProgress = easeOutCubic((elapsed - 0.18) / 1.35);
      atmosphereUniforms.uHorizon.value = 0.012 + (0.112 - 0.012) * riseProgress - ascent * 0.3;
      atmosphereUniforms.uIntensity.value =
        riseProgress * Math.max(0, 1 - ascent * 0.92) * 0.98;

      if (elapsed >= 1.85) {
        introRunning = false;
        starUniforms.uReveal.value = 1;
        dustUniforms.uReveal.value = 1;
        atmosphereUniforms.uHorizon.value = 0.112 - ascent * 0.3;
        atmosphereUniforms.uIntensity.value = Math.max(0, 1 - ascent * 0.92);
      }
    } else {
      atmosphereUniforms.uIntensity.value = rise * Math.max(0, 1 - ascent * 0.92);
      starUniforms.uStars.value = 0.62 + ascent * 0.38;
    }

    renderer.clear();
    renderer.render(scene, camera);
    renderer.render(atmosphereScene, atmosphereCamera);
  }

  function loop(): void {
    frameRequest = 0;
    if (!running) return;
    render();
    if (introRunning) {
      frameRequest = window.requestAnimationFrame(loop);
    }
  }

  function requestRender(): void {
    if (!running || frameRequest !== 0) return;
    frameRequest = window.requestAnimationFrame(loop);
  }

  function setAscent(value: number): void {
    ascent = Math.min(1, Math.max(0, value));
    if (ascent >= 0.999) return; // past the sky: nothing left to draw
    requestRender();
  }

  function onVisibility(): void {
    running = document.visibilityState === "visible";
    if (running) requestRender();
  }

  resize();
  introStart = performance.now();
  if (reducedMotion) {
    render();
  } else {
    introRunning = true;
    requestRender();
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);

  return {
    setAscent,
    destroy() {
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.cancelAnimationFrame(frameRequest);
      starGeometry.dispose();
      starMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      atmosphere.geometry.dispose();
      atmosphereMaterial.dispose();
      renderer.dispose();
    },
  };
}
