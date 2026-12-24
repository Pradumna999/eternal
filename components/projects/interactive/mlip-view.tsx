"use client";

import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { useThreeStage } from "@/components/projects/interactive/three-stage";

const PIPELINE = [
  "Material selection",
  "Structure generation",
  "Reference data",
  "MLIP training",
  "Validation",
  "Evaluation",
  "Reproducibility",
] as const;

type Site = {
  silicon: THREE.Vector3;
  oxygens: THREE.Vector3[];
};

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function buildAmorphousNetwork() {
  const rand = seeded(19);
  const silicon: THREE.Vector3[] = [];
  let guard = 0;

  while (silicon.length < 14 && guard < 1200) {
    guard += 1;
    const point = new THREE.Vector3(
      (rand() * 2 - 1) * 1.75,
      (rand() * 2 - 1) * 1.45,
      (rand() * 2 - 1) * 1.75,
    );
    if (point.length() > 2.15) continue;
    if (silicon.every((other) => other.distanceTo(point) > 0.95)) silicon.push(point);
  }

  const tetrahedron = [
    new THREE.Vector3(1, 1, 1).normalize(),
    new THREE.Vector3(-1, -1, 1).normalize(),
    new THREE.Vector3(-1, 1, -1).normalize(),
    new THREE.Vector3(1, -1, -1).normalize(),
  ];
  const yAxis = new THREE.Vector3(0, 1, 0);
  const xAxis = new THREE.Vector3(1, 0, 0);

  const sites: Site[] = silicon.map((center) => {
    const spin = rand() * Math.PI * 2;
    const tilt = (rand() - 0.5) * 0.7;
    const oxygens = tetrahedron.map((direction) => {
      const vector = direction
        .clone()
        .applyAxisAngle(yAxis, spin)
        .applyAxisAngle(xAxis, tilt);
      const length = 0.54 + rand() * 0.07;
      return center.clone().add(vector.multiplyScalar(length));
    });
    return { silicon: center, oxygens };
  });

  return sites;
}

export function MlipView({ onError }: { onError: () => void }) {
  const [showBonds, setShowBonds] = useState(true);
  const [showOxygen, setShowOxygen] = useState(true);
  const [highlight, setHighlight] = useState(0);
  const objectsRef = useRef<{
    bonds: THREE.LineSegments | null;
    oxygen: THREE.InstancedMesh | null;
    highlightGroup: THREE.Group | null;
    sites: Site[];
  }>({ bonds: null, oxygen: null, highlightGroup: null, sites: [] });

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stage = useThreeStage(
    containerRef,
    canvasRef,
    ({ scene }) => {
      scene.add(new THREE.AmbientLight(0xb9c7e6, 1.1));
      const key = new THREE.DirectionalLight(0xece8df, 2.4);
      key.position.set(3.5, 4, 4.5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x4a7fb5, 1.1);
      rim.position.set(-4, -2, -3);
      scene.add(rim);

      const sites = buildAmorphousNetwork();
      const siliconCount = sites.length;
      const oxygenPositions = sites.flatMap((site) => site.oxygens);

      const siliconMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.15, 16, 12),
        new THREE.MeshStandardMaterial({ color: 0xc9a45c, roughness: 0.42, metalness: 0.12 }),
        siliconCount,
      );
      const oxygenMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.088, 14, 10),
        new THREE.MeshStandardMaterial({ color: 0x86a9ce, roughness: 0.5, metalness: 0.05 }),
        oxygenPositions.length,
      );

      const dummy = new THREE.Object3D();
      sites.forEach((site, index) => {
        dummy.position.copy(site.silicon);
        dummy.updateMatrix();
        siliconMesh.setMatrixAt(index, dummy.matrix);
      });
      oxygenPositions.forEach((position, index) => {
        dummy.position.copy(position);
        dummy.updateMatrix();
        oxygenMesh.setMatrixAt(index, dummy.matrix);
      });
      siliconMesh.instanceMatrix.needsUpdate = true;
      oxygenMesh.instanceMatrix.needsUpdate = true;
      scene.add(siliconMesh, oxygenMesh);

      const bondPoints: number[] = [];
      sites.forEach((site) => {
        site.oxygens.forEach((oxygen) => {
          bondPoints.push(
            site.silicon.x,
            site.silicon.y,
            site.silicon.z,
            oxygen.x,
            oxygen.y,
            oxygen.z,
          );
        });
      });
      const bondGeometry = new THREE.BufferGeometry();
      bondGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(bondPoints, 3),
      );
      const bonds = new THREE.LineSegments(
        bondGeometry,
        new THREE.LineBasicMaterial({ color: 0x6f7f99, transparent: true, opacity: 0.55 }),
      );
      scene.add(bonds);

      const highlightGroup = new THREE.Group();
      scene.add(highlightGroup);

      objectsRef.current = { bonds, oxygen: oxygenMesh, highlightGroup, sites };

      return {
        update: () => {
          // Motion comes from OrbitControls auto-rotate; atoms stay still.
        },
        dispose: () => {
          objectsRef.current = { bonds: null, oxygen: null, highlightGroup: null, sites: [] };
        },
      };
    },
    {
      cameraPosition: [3.6, 2.6, 5.8],
      minDistance: 2.6,
      maxDistance: 11,
      autoRotate: true,
      onError,
    },
  );

  useEffect(() => {
    const objects = objectsRef.current;
    if (objects.bonds) objects.bonds.visible = showBonds;
    if (objects.oxygen) objects.oxygen.visible = showOxygen;
  }, [showBonds, showOxygen]);

  useEffect(() => {
    const objects = objectsRef.current;
    const group = objects.highlightGroup;
    if (!group || objects.sites.length === 0) return;
    const site = objects.sites[highlight % objects.sites.length];
    if (!site) return;

    group.clear();
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 16, 10),
      new THREE.MeshBasicMaterial({
        color: 0xc9a45c,
        wireframe: true,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
    );
    wire.position.copy(site.silicon);
    group.add(wire);

    const points: number[] = [];
    site.oxygens.forEach((oxygen) => {
      points.push(
        site.silicon.x,
        site.silicon.y,
        site.silicon.z,
        oxygen.x,
        oxygen.y,
        oxygen.z,
      );
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    group.add(
      new THREE.LineSegments(
        geometry,
        new THREE.LineBasicMaterial({ color: 0xc9a45c, transparent: true, opacity: 0.95 }),
      ),
    );
  }, [highlight]);

  return (
    <figure className="project-visual demo">
      <div ref={containerRef} className="demo__stage demo__stage--mlip">
        <canvas
          ref={canvasRef}
          className="demo__canvas"
          role="img"
          aria-label="Interactive 3D illustration of a disordered silicon-oxygen network with highlighted local environments."
        />
        <div className="demo__legend" aria-hidden="true">
          <p className="demo__legend-title">Amorphous Si–O network · illustrative</p>
          <ul>
            <li>
              <span className="swatch swatch--foil" /> Si · silicon
            </li>
            <li>
              <span className="swatch swatch--limb" /> O · oxygen
            </li>
            <li>
              <span className="swatch swatch--line" /> Si–O bond
            </li>
          </ul>
        </div>
        <p className="demo__stamp">Procedural illustration · not a simulation result</p>
      </div>

      <div className="demo__bar">
        <div className="demo__buttons">
          <button
            type="button"
            className="demo__btn"
            onClick={() => setShowBonds((value) => !value)}
            aria-pressed={showBonds}
          >
            Bonds
          </button>
          <button
            type="button"
            className="demo__btn"
            onClick={() => setShowOxygen((value) => !value)}
            aria-pressed={showOxygen}
          >
            Oxygen atoms
          </button>
          <button
            type="button"
            className="demo__btn"
            onClick={() => setHighlight((value) => value + 1)}
          >
            Inspect next site
          </button>
          <button
            type="button"
            className="demo__btn"
            onClick={stage.togglePaused}
            aria-pressed={stage.paused}
          >
            {stage.paused ? "Resume rotation" : "Pause rotation"}
          </button>
          <button type="button" className="demo__btn" onClick={stage.resetView}>
            Reset view
          </button>
        </div>
        <p className="demo__hint">
          Highlighted site: one Si with four O neighbours. Drag to rotate · scroll or pinch to zoom ·
          right-drag or two-finger drag to pan.
        </p>
      </div>

      <div className="mlip-pipeline" aria-label="Proposed MLIP workflow">
        <p className="data text-foil/95 uppercase">Proposed workflow · not implemented</p>
        <ol>
          {PIPELINE.map((step, index) => (
            <li key={step}>
              <span className="data">{String(index + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="project-visual__caption">
        Illustrative amorphous Si–O network generated procedurally for explanation. It is not a
        relaxed structure, a melt-quench result or a DFT calculation. This project is proposed only:
        no model, dataset, code or result exists yet.
      </figcaption>
    </figure>
  );
}
