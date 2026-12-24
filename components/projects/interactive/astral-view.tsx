"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useThreeStage } from "@/components/projects/interactive/three-stage";

type Orbit = {
  radius: number;
  speed: number;
  angle: number;
  satellite: THREE.Mesh;
};

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export function AstralView({ onError }: { onError: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stage = useThreeStage(
    containerRef,
    canvasRef,
    ({ scene, reducedMotion }) => {
      scene.add(new THREE.AmbientLight(0xb9c7e6, 1.05));

      const keyLight = new THREE.DirectionalLight(0xece8df, 2.2);
      keyLight.position.set(4, 3, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x4a7fb5, 1.2);
      rimLight.position.set(-4, -2, -3);
      scene.add(rimLight);

      // Earth as the central reference body.
      const earth = new THREE.Group();
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(1, 48, 32),
        new THREE.MeshPhongMaterial({
          color: 0x14233f,
          emissive: 0x071022,
          emissiveIntensity: 0.9,
          shininess: 14,
        }),
      );
      earth.add(globe);

      const grid = new THREE.Mesh(
        new THREE.SphereGeometry(1.003, 24, 16),
        new THREE.MeshBasicMaterial({
          color: 0x4a7fb5,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
          depthWrite: false,
        }),
      );
      earth.add(grid);
      scene.add(earth);

      // Quiet star shell behind the scene.
      const rand = seeded(41);
      const starPositions = new Float32Array(420 * 3);
      for (let i = 0; i < 420; i += 1) {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const radius = 7 + rand() * 9;
        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = radius * Math.cos(phi);
        starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      scene.add(
        new THREE.Points(
          starGeometry,
          new THREE.PointsMaterial({
            color: 0xece8df,
            size: 0.035,
            transparent: true,
            opacity: 0.65,
            depthWrite: false,
          }),
        ),
      );

      const orbits: Orbit[] = [];

      function addOrbit({
        radius,
        tiltX,
        tiltZ,
        yaw,
        color,
        opacity,
        speed,
        size,
        phase,
      }: {
        radius: number;
        tiltX: number;
        tiltZ: number;
        yaw: number;
        color: number;
        opacity: number;
        speed: number;
        size: number;
        phase: number;
      }) {
        const group = new THREE.Group();
        group.rotation.set(tiltX, yaw, tiltZ);

        const points: THREE.Vector3[] = [];
        const segments = 192;
        for (let i = 0; i <= segments; i += 1) {
          const angle = (i / segments) * Math.PI * 2;
          points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
        );
        group.add(line);

        const satellite = new THREE.Mesh(
          new THREE.SphereGeometry(size, 14, 10),
          new THREE.MeshBasicMaterial({ color }),
        );
        satellite.position.set(Math.cos(phase) * radius, 0, Math.sin(phase) * radius);
        group.add(satellite);

        scene.add(group);
        orbits.push({ radius, speed, angle: phase, satellite });
        return group;
      }

      const orbitA = addOrbit({
        radius: 1.72,
        tiltX: 24,
        tiltZ: 16,
        yaw: 18,
        color: 0x86a9ce,
        opacity: 0.72,
        speed: 0.34,
        size: 0.055,
        phase: 0.2,
      });
      const orbitB = addOrbit({
        radius: 2.08,
        tiltX: -29,
        tiltZ: -22,
        yaw: 52,
        color: 0xc9a45c,
        opacity: 0.68,
        speed: 0.25,
        size: 0.05,
        phase: 2.1,
      });
      // A faint third shell gives depth without crowding the scene.
      addOrbit({
        radius: 2.58,
        tiltX: 12,
        tiltZ: 34,
        yaw: -28,
        color: 0x5c7096,
        opacity: 0.3,
        speed: -0.16,
        size: 0.035,
        phase: 4.4,
      });

      scene.updateMatrixWorld(true);

      // Find the closest sampled pair between orbit A and orbit B and mark it.
      const sample = (group: THREE.Group, radius: number, count: number) => {
        const list: THREE.Vector3[] = [];
        for (let i = 0; i < count; i += 1) {
          const angle = (i / count) * Math.PI * 2;
          const local = new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
          list.push(group.localToWorld(local));
        }
        return list;
      };
      const pointsA = sample(orbitA, 1.72, 120);
      const pointsB = sample(orbitB, 2.08, 120);

      let bestA = pointsA[0] ?? new THREE.Vector3();
      let bestB = pointsB[0] ?? new THREE.Vector3();
      let bestDistance = Number.POSITIVE_INFINITY;
      for (const a of pointsA) {
        for (const b of pointsB) {
          const distance = a.distanceTo(b);
          if (distance < bestDistance) {
            bestDistance = distance;
            bestA = a;
            bestB = b;
          }
        }
      }

      const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xece8df });
      const markerA = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), markerMaterial);
      markerA.position.copy(bestA);
      const markerB = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 14, 10),
        new THREE.MeshBasicMaterial({ color: 0xc9a45c }),
      );
      markerB.position.copy(bestB);
      scene.add(markerA, markerB);

      const missGeometry = new THREE.BufferGeometry().setFromPoints([bestA.clone(), bestB.clone()]);
      const missLine = new THREE.Line(
        missGeometry,
        new THREE.LineDashedMaterial({
          color: 0xece8df,
          dashSize: 0.09,
          gapSize: 0.07,
          transparent: true,
          opacity: 0.85,
        }),
      );
      missLine.computeLineDistances();
      scene.add(missLine);

      return {
        update: (_elapsed, delta) => {
          for (const orbit of orbits) {
            orbit.angle += delta * orbit.speed;
            orbit.satellite.position.set(
              Math.cos(orbit.angle) * orbit.radius,
              0,
              Math.sin(orbit.angle) * orbit.radius,
            );
          }
          if (!reducedMotion) {
            grid.rotation.y += delta * 0.05;
          }
        },
        dispose: () => {
          // Scene geometry and materials are disposed by the shared stage.
        },
      };
    },
    {
      cameraPosition: [2.6, 2.2, 5.6],
      minDistance: 2.6,
      maxDistance: 11,
      autoRotate: true,
      onError,
    },
  );

  return (
    <figure className="project-visual demo">
      <div ref={containerRef} className="demo__stage">
        <canvas
          ref={canvasRef}
          className="demo__canvas"
          role="img"
          aria-label="Interactive 3D illustration of Earth, two tilted orbit planes, two satellites and their closest approach."
        />
        <div className="demo__legend" aria-hidden="true">
          <p className="demo__legend-title">ASTRAL · illustrative scene</p>
          <ul>
            <li>
              <span className="swatch swatch--starlight" /> Object A · orbit A
            </li>
            <li>
              <span className="swatch swatch--foil" /> Object B · orbit B
            </li>
            <li>
              <span className="swatch swatch--dash" /> Closest approach
            </li>
          </ul>
        </div>
        <p className="demo__stamp">Illustrative · not live catalogue data</p>
      </div>
      <div className="demo__bar">
        <div className="demo__buttons">
          <button
            type="button"
            className="demo__btn"
            onClick={stage.togglePaused}
            aria-pressed={stage.paused}
          >
            {stage.paused ? "Resume motion" : "Pause motion"}
          </button>
          <button type="button" className="demo__btn" onClick={stage.resetView}>
            Reset view
          </button>
        </div>
        <p className="demo__hint">
          Drag to rotate · scroll or pinch to zoom · right-drag or two-finger drag to pan
        </p>
      </div>
      <figcaption className="project-visual__caption">
        Interactive schematic: Earth, two tilted orbit planes and their closest sampled approach.
        Positions are illustrative and are not generated from live orbital data or a computed
        conjunction. Astral&apos;s measured triage result is reported on the project page, not in
        this scene.
      </figcaption>
    </figure>
  );
}
