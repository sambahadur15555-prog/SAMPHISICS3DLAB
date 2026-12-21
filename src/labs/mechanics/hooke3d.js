import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const hooke3dLab = {
  id: 'hooke-3d',
  unit: 'Unit 1 · Mechanics',
  title: "Hooke's Law & Spring (3D)",
  apparatus: '3D helical spring & hanging mass',
  mode: '3D',
  description: 'Observe extension (x = mg/k) and oscillation of a 3D spring with labels, 2D schematic, and live plot.',
  formulas: ['F = k x', 'T = 2π √(m / k)'],
  controls: [
    { id: 'k', label: 'Spring constant (k)', min: 10, max: 120, step: 2, value: 45, unit: ' N/m', decimals: 0 },
    { id: 'mass', label: 'Hanging mass (m)', min: 0.2, max: 3.0, step: 0.1, value: 1.2, unit: ' kg', decimals: 1 },
    { id: 'g', label: 'Gravity (g)', min: 1.6, max: 20, step: 0.1, value: 9.81, unit: ' m/s²', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [3.2, 2.2, 5.2], [0, 1.2, 0]);
    const topY = 2.85;

    const ceiling = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.16, 0.6),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.8, roughness: 0.3 })
    );
    ceiling.position.set(0, topY, 0);
    stage.scene.add(ceiling);

    let springGroup = null;
    const weight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.2 })
    );
    stage.scene.add(weight);

    const lblWeight = makeLabel3D('mg', '#ffd166', 0.55);
    stage.scene.add(lblWeight);

    let params = { k: 45, mass: 1.2, g: 9.81 };
    let yDisp = 0, vDisp = 0, t = 4.6, series = [];

    function getEqExtension() {
      return (params.mass * params.g) / params.k;
    }

    function rebuildSpring(length) {
      if (springGroup) stage.scene.remove(springGroup);
      springGroup = new THREE.Group();
      const turns = 10;
      const pts = [];
      for (let i = 0; i <= turns * 12; i++) {
        const frac = i / (turns * 12);
        const ang = frac * turns * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(ang) * 0.22, topY - frac * length, Math.sin(ang) * 0.22));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 110, 0.032, 8, false),
        new THREE.MeshStandardMaterial({ color: '#cfe8ff', metalness: 0.85, roughness: 0.2 })
      );
      springGroup.add(mesh);
      stage.scene.add(springGroup);
    }

    function seedSeries() {
      series = [];
    }

    function syncVisual() {
      const xEq = getEqExtension();
      const len = Math.max(0.6, 1.1 + (xEq + yDisp) * 2.2);
      rebuildSpring(len);
      weight.position.set(0, topY - len - 0.22, 0);
      lblWeight.position.set(0.75, topY - len - 0.22, 0.2);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      yDisp = 0.12;
      vDisp = 0;
      t = 0;
      syncVisual();
      seedSeries();
    }

    function step(dt) {
      const omegaSq = params.k / params.mass;
      const acc = -omegaSq * yDisp - 0.25 * vDisp;
      vDisp += acc * dt;
      yDisp += vDisp * dt;
      t += dt;

      const xTotal = getEqExtension() + yDisp;
      series.push({ time: t, value: xTotal });
      if (series.length > 500) series.shift();
      syncVisual();
    }

    function render2d(ctx, w, h) {
      const xEq = getEqExtension();
      const cx = w * 0.5, top = 22;
      const len = Math.min(h - 68, 45 + (xEq + yDisp) * 140);

      ctx.strokeStyle = '#6da4c9'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 50, top); ctx.lineTo(cx + 50, top); ctx.stroke();

      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, top);
      for (let i = 1; i <= 8; i++) {
        ctx.lineTo(cx + (i % 2 === 0 ? -16 : 16), top + (i / 8) * len);
      }
      ctx.lineTo(cx, top + len);
      ctx.stroke();

      ctx.fillStyle = '#ffd166';
      ctx.fillRect(cx - 18, top + len, 36, 22);
      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText(`x=${(xEq + yDisp).toFixed(2)} m`, cx + 28, top + len + 15);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const xEq = getEqExtension();
        const T = 2 * Math.PI * Math.sqrt(params.mass / params.k);
        return {
          time: t, series, range: [0, 1.5],
          metrics: [
            { label: 'Eq. Extension', value: `${xEq.toFixed(3)} m` },
            { label: 'Force (mg)', value: `${(params.mass * params.g).toFixed(2)} N` },
            { label: 'Period (T)', value: `${T.toFixed(3)} s` },
            { label: 'Spring k', value: `${params.k} N/m` }
          ],
          meta: [['Lab', "Hooke's Law 3D"], ['x_eq', xEq.toFixed(3)]]
        };
      }
    };
  }
};
