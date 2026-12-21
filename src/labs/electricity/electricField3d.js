import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const electricField3dLab = {
  id: 'electric-field-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Electric Field & Dipole (3D)',
  apparatus: '3D point charges & test probe',
  mode: '3D',
  description: 'Explore Coulomb force and electric field vectors between two charges with 2D equipotential view.',
  formulas: ['F = k q₁ q₂ / r²', 'E = F / q₀'],
  controls: [
    { id: 'q1', label: 'Charge q₁', min: -8, max: 8, step: 1, value: 4, unit: ' μC', decimals: 0 },
    { id: 'q2', label: 'Charge q₂', min: -8, max: 8, step: 1, value: -4, unit: ' μC', decimals: 0 },
    { id: 'sep', label: 'Separation (r)', min: 2.0, max: 6.0, step: 0.2, value: 3.6, unit: ' m', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.3, 2.4, 7.6], [0, 0.9, 0]);
    const group = new THREE.Group();
    stage.scene.add(group);

    let params = { q1: 4, q2: -4, sep: 3.6 };
    let t = 0, series = [];

    function getForce() {
      const k = 8.99;
      return (k * params.q1 * params.q2) / (params.sep * params.sep);
    }

    function rebuild() {
      group.clear();
      const half = params.sep * 0.7;

      const s1 = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 24, 18),
        new THREE.MeshStandardMaterial({ color: params.q1 >= 0 ? '#ff5252' : '#4ea8de', roughness: 0.25 })
      );
      s1.position.set(-half, 1.0, 0);

      const s2 = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 24, 18),
        new THREE.MeshStandardMaterial({ color: params.q2 >= 0 ? '#ff5252' : '#4ea8de', roughness: 0.25 })
      );
      s2.position.set(half, 1.0, 0);

      const l1 = makeLabel3D(`${params.q1 >= 0 ? '+' : ''}${params.q1}μC`, '#ffd166', 0.5);
      l1.position.set(-half, 1.65, 0.2);
      const l2 = makeLabel3D(`${params.q2 >= 0 ? '+' : ''}${params.q2}μC`, '#69d5f5', 0.5);
      l2.position.set(half, 1.65, 0.2);

      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([s1.position, s2.position]),
        new THREE.LineBasicMaterial({ color: '#45d18b' })
      );

      group.add(s1, s2, l1, l2, line);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuild();
    }

    function step(dt) {
      t += dt;
      series.push({ time: t, value: getForce() });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cy = h * 0.52;
      const spread = Math.min(w * 0.32, params.sep * 28);
      const x1 = w * 0.5 - spread, x2 = w * 0.5 + spread;

      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(x2, cy); ctx.stroke();

      ctx.fillStyle = params.q1 >= 0 ? '#ff5252' : '#4ea8de';
      ctx.beginPath(); ctx.arc(x1, cy, 12, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = params.q2 >= 0 ? '#ff5252' : '#4ea8de';
      ctx.beginPath(); ctx.arc(x2, cy, 12, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`F = ${getForce().toFixed(2)} N`, 16, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const F = getForce();
        return {
          time: t, series, range: [-60, 60],
          metrics: [
            { label: 'Force (F)', value: `${F.toFixed(2)} N` },
            { label: 'Type', value: params.q1 * params.q2 < 0 ? 'Attract' : 'Repel' },
            { label: 'q₁ / q₂', value: `${params.q1} / ${params.q2} μC` },
            { label: 'Distance r', value: `${params.sep.toFixed(1)} m` }
          ],
          meta: [['Lab', 'Electric Field 3D'], ['F_N', F.toFixed(2)]]
        };
      }
    };
  }
};
