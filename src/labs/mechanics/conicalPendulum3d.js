import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const conicalPendulum3dLab = {
  id: 'conical-pendulum-3d',
  unit: 'Unit 1 · Mechanics',
  title: 'Conical Pendulum (3D)',
  apparatus: '3D central stand, pivot O & circular path',
  mode: '3D',
  description: 'Central vertical stand at origin, pivot O at top, bob m orbiting cleanly around the stand with Radius r.',
  formulas: ['T = 2π √(L cos θ / g)', 'v = √(g L sin θ tan θ)'],
  controls: [
    { id: 'L', label: 'String length (L)', min: 0.8, max: 2.2, step: 0.05, value: 1.4, unit: ' m', decimals: 2 },
    { id: 'deg', label: 'Semi-vertical angle (θ)', min: 15, max: 55, step: 1, value: 32, unit: '°', decimals: 0 },
    { id: 'g', label: 'Gravity (g)', min: 1.6, max: 20, step: 0.1, value: 9.81, unit: ' m/s²', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [3.6, 3.0, 5.8], [0, 1.4, 0]);
    const pivotY = 2.65;

    // Base directly at center
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.16, 1.2),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.8, roughness: 0.3 })
    );
    base.position.set(0, -0.1, 0);
    stage.scene.add(base);

    // Vertical stand straight up the center (x=0, z=0)
    const stand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, pivotY, 18),
      new THREE.MeshStandardMaterial({ color: '#9fb3c4', metalness: 0.8, roughness: 0.25 })
    );
    stand.position.set(0, pivotY / 2 - 0.02, 0);
    stage.scene.add(stand);

    // Pivot O at the very top of the stand
    const pivot = new THREE.Group();
    pivot.position.set(0, pivotY, 0);
    stage.scene.add(pivot);

    pivot.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 18, 12),
        new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.2 })
      )
    );

    const lblPivot = makeLabel3D('O', '#ffd166', 0.45);
    lblPivot.position.set(0, 0.38, 0.15);
    pivot.add(lblPivot);

    // Rotating group: string + bob + radius line + labels
    const rotator = new THREE.Group();
    pivot.add(rotator);

    const stringMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 1, 12),
      new THREE.MeshStandardMaterial({ color: '#f3f9ff', metalness: 0.35, roughness: 0.25 })
    );
    rotator.add(stringMesh);

    const radiusMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 1, 10),
      new THREE.MeshBasicMaterial({ color: '#45d18b' })
    );
    rotator.add(radiusMesh);

    const bob = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 24, 18),
      new THREE.MeshStandardMaterial({ color: '#69d5f5', metalness: 0.35, roughness: 0.22 })
    );
    rotator.add(bob);

    const lblBob = makeLabel3D('m', '#45d18b', 0.42);
    rotator.add(lblBob);

    const lblRadius = makeLabel3D('Radius (r)', '#45d18b', 0.46);
    rotator.add(lblRadius);

    const lblTheta = makeLabel3D('θ', '#ffd166', 0.38);
    rotator.add(lblTheta);

    let ring = null;
    let params = { L: 1.4, deg: 32, g: 9.81 };
    let phi = 0, t = 0, series = [];

    function getPeriod() {
      const rad = (params.deg * Math.PI) / 180;
      return 2 * Math.PI * Math.sqrt((params.L * Math.cos(rad)) / params.g);
    }

    function syncGeom() {
      const rad = (params.deg * Math.PI) / 180;
      const r = params.L * Math.sin(rad);
      const yOff = -params.L * Math.cos(rad);

      // String from O (0,0,0) strictly outward to bob (r, yOff, 0)
      const start = new THREE.Vector3(0, 0, 0);
      const end = new THREE.Vector3(r, yOff, 0);
      const dir = end.clone().sub(start);
      stringMesh.scale.set(1, dir.length(), 1);
      stringMesh.position.copy(start).addScaledVector(dir, 0.5);
      stringMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());

      // Radius line from stand center (0, yOff, 0) to bob (r, yOff, 0)
      radiusMesh.scale.set(1, Math.max(0.05, r), 1);
      radiusMesh.position.set(r / 2, yOff, 0);
      radiusMesh.rotation.z = Math.PI / 2;

      bob.position.copy(end);
      lblBob.position.set(r + 0.25, yOff - 0.32, 0.15);
      lblRadius.position.set(r * 0.5, yOff - 0.28, 0.15);
      lblTheta.position.set(r * 0.22, yOff * 0.28, 0.15);

      if (ring) stage.scene.remove(ring);
      ring = new THREE.Mesh(
        new THREE.TorusGeometry(Math.max(0.05, r), 0.016, 12, 64),
        new THREE.MeshBasicMaterial({ color: '#45d18b' })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, pivotY + yOff, 0);
      stage.scene.add(ring);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      phi = 0;
      t = 0;
      series = []; // Empty until Start is pressed
      syncGeom();
      rotator.rotation.y = phi;
    }

    function step(dt) {
      const T = getPeriod();
      const omega = (2 * Math.PI) / T;
      phi += omega * dt;
      t += dt;
      rotator.rotation.y = phi;

      const rad = (params.deg * Math.PI) / 180;
      series.push({ time: t, value: params.L * Math.sin(rad) * Math.cos(phi) });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const rad = (params.deg * Math.PI) / 180;
      const rPx = Math.min(w * 0.32, params.L * Math.sin(rad) * 85);
      const hPx = Math.min(h - 62, params.L * Math.cos(rad) * 85);
      const cx = w * 0.5, topY = 26;

      // Central stand
      ctx.strokeStyle = '#9fb3c4'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, h - 18); ctx.stroke();

      // Base
      ctx.fillStyle = '#344653';
      ctx.fillRect(cx - 48, h - 18, 96, 10);

      // String O -> bob
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx + rPx, topY + hPx); ctx.stroke();

      // Radius line
      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, topY + hPx); ctx.lineTo(cx + rPx, topY + hPx); ctx.stroke();

      // Orbit ellipse
      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(cx, topY + hPx, rPx, 12, 0, 0, Math.PI * 2); ctx.stroke();

      // Bob
      ctx.fillStyle = '#69d5f5';
      ctx.beginPath(); ctx.arc(cx + Math.cos(phi) * rPx, topY + hPx + Math.sin(phi) * 12, 8, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('O', cx - 4, topY - 8);
      ctx.fillText(`θ=${params.deg}°`, cx + 10, topY + 34);
      ctx.fillText(`r=${(params.L * Math.sin(rad)).toFixed(2)}m`, cx + rPx * 0.5 - 12, topY + hPx + 26);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const T = getPeriod();
        const rad = (params.deg * Math.PI) / 180;
        const r = params.L * Math.sin(rad);
        return {
          time: t, series, range: [-2, 2],
          metrics: [
            { label: 'Period (T)', value: `${T.toFixed(3)} s` },
            { label: 'Radius (r)', value: `${r.toFixed(2)} m` },
            { label: 'Angular ω', value: `${((2 * Math.PI) / T).toFixed(2)} rad/s` },
            { label: 'Angle θ', value: `${params.deg}°` }
          ],
          meta: [['Lab', 'Conical Pendulum 3D'], ['T', T.toFixed(3)]]
        };
      }
    };
  }
};
