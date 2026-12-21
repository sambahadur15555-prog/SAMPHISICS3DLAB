import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const magneticField3dLab = {
  id: 'magnetic-field-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Magnetic Field of Wire (3D)',
  apparatus: 'Current-carrying conductor & concentric B-loops',
  mode: '3D',
  description: 'Visualize concentric magnetic field loops (B = μ₀I / 2πr) around a straight conductor.',
  formulas: ['B = μ₀ I / (2 π r)', 'μ₀ = 4π × 10⁻⁷ T·m/A'],
  controls: [
    { id: 'I', label: 'Current (I)', min: 1, max: 30, step: 1, value: 12, unit: ' A', decimals: 0 },
    { id: 'r', label: 'Radius (r)', min: 2, max: 15, step: 1, value: 6, unit: ' cm', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [3.2, 2.5, 5.4], [0, 1.0, 0]);

    const conductor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 3.2, 20),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.25 })
    );
    conductor.position.set(0, 1.0, 0);
    stage.scene.add(conductor);

    const loops = new THREE.Group();
    loops.position.set(0, 1.0, 0);
    stage.scene.add(loops);

    [0.65, 1.15, 1.65].forEach((rad, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.02, 10, 48),
        new THREE.MeshBasicMaterial({ color: i === 1 ? '#45d18b' : '#69d5f5' })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = (i - 1) * 0.45;
      loops.add(ring);
    });

    const lblB = makeLabel3D('B-field', '#45d18b', 0.52);
    lblB.position.set(1.3, 2.4, 0.2);
    stage.scene.add(lblB);

    let params = { I: 12, r: 6 };
    let t = 0, series = [];

    function getBTeslaMicro() {
      return (0.2 * params.I) / params.r;
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      loops.rotation.y = 0;
    }

    function step(dt) {
      t += dt;
      loops.rotation.y += dt * Math.min(4, params.I * 0.18);
      series.push({ time: t, value: getBTeslaMicro() });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const bMicro = getBTeslaMicro();
      const cx = w * 0.5, cy = h * 0.54;
      [20, 38, 56].forEach((rad, i) => {
        if (rad > Math.min(cx, cy) - 10) return;
        ctx.strokeStyle = i === 1 ? '#45d18b' : '#69d5f5';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
      });

      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`B = ${bMicro.toFixed(1)} μT (r=${params.r}cm)`, 14, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const bMicro = getBTeslaMicro();
        return {
          time: t, series, range: [-20, 80],
          metrics: [
            { label: 'Field B', value: `${bMicro.toFixed(1)} μT` },
            { label: 'Current I', value: `${params.I} A` },
            { label: 'Radius r', value: `${params.r} cm` },
            { label: 'Direction', value: 'Right-Hand' }
          ],
          meta: [['Lab', 'Magnetic Field 3D'], ['B_uT', bMicro.toFixed(1)]]
        };
      }
    };
  }
};
