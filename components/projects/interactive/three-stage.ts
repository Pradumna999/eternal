"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type ThreeStageContext = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  reducedMotion: boolean;
};

type StageSetup = (ctx: ThreeStageContext) => {
  update?: (elapsed: number, delta: number) => void;
  dispose?: () => void;
};

type StageOptions = {
  cameraPosition?: [number, number, number];
  minDistance?: number;
  maxDistance?: number;
  autoRotate?: boolean;
  onError?: () => void;
};

export type ThreeStageApi = {
  paused: boolean;
  togglePaused: () => void;
  resetView: () => void;
};

function disposeScene(scene: THREE.Scene) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  scene.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (mesh.geometry) geometries.add(mesh.geometry);
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((entry) => materials.add(entry));
    else if (material) materials.add(material);
  });

  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

/**
 * Shared Three.js stage: renderer, camera, orbit controls, resize handling,
 * animation loop and full cleanup. Reduced-motion visitors get a static view
 * that still responds when they choose to drag it.
 */
export function useThreeStage(
  containerRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  setup: StageSetup,
  options: StageOptions = {},
): ThreeStageApi {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const resetRef = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      options.onError?.();
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    const position = options.cameraPosition ?? [0, 1.5, 6];
    camera.position.set(position[0], position[1], position[2]);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.minDistance = options.minDistance ?? 2.4;
    controls.maxDistance = options.maxDistance ?? 12;
    controls.autoRotateSpeed = 0.55;
    controls.target.set(0, 0, 0);
    controls.update();
    controls.saveState();

    let result: ReturnType<StageSetup>;
    try {
      result = setup({
        scene,
        camera,
        renderer,
        controls,
        reducedMotion,
      });
    } catch {
      renderer.dispose();
      options.onError?.();
      return;
    }

    const draw = () => {
      controls.update();
      renderer.render(scene, camera);
    };

    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      if (!pausedRef.current) result.update?.(elapsed, delta);
      controls.autoRotate = Boolean(options.autoRotate) && !pausedRef.current && !reducedMotion;
      controls.update();
      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      controls.autoRotate = false;
      controls.addEventListener("change", draw);
      draw();
    } else {
      raf = window.requestAnimationFrame(tick);
    }

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = Math.max(container.clientWidth, 1);
      const nextHeight = Math.max(container.clientHeight, 1);
      renderer.setSize(nextWidth, nextHeight, false);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      draw();
    });
    resizeObserver.observe(container);

    resetRef.current = () => {
      controls.reset();
      controls.update();
      draw();
    };

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      controls.removeEventListener("change", draw);
      controls.dispose();
      result.dispose?.();
      disposeScene(scene);
      renderer.dispose();
      resetRef.current = () => {};
    };
    // Mount-only: the stage owns one renderer for its lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    paused,
    togglePaused: () => setPaused((value) => !value),
    resetView: () => resetRef.current(),
  };
}
