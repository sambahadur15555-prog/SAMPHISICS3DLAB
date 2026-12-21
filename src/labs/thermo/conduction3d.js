import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const conduction3dLab = {
  id: 'conduction-3d',
  unit: 'Unit 2 · Heat & Thermodynamics',
  title: 'Heat Conduction (3D)',
  apparatus: '3D metal bar, hot/cold reservoirs & sensors',
  mode: '3D',
  description: 'Steady-state heat flow (Q/t = k A ΔT / L) along a 3D bar with 2D gradient schematic and live rate plot.',
  formulas: ['Q/t = k A (T₁ - T₂) / L', 'dT/dx = -(T₁ - T₂) / L'],
  controls: [
    { id: 'k', label: 'Conductivity (k)', min: 20, max: 420, step: 10, value: 240, unit: ' W/m·K', decimals: 0 },
    { id: 'L', label: 'Bar length (L)', min: 0.4, max: 2.0, step: 0.1, value: 1.0, unit: ' m', decimals: 1 },
    { id: 'dT', label: 'Temp diff (T₁ - T₂)', min: 10, max: 250, step: 5, value: 120, unit: ' K', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.4, 2.4, 7.2], [0, 1.0, 0]);

    const hotBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.4, 1.2),
      new THREE.MeshStandardMaterial({ color: '#ff5238', roughness: 0.35 })
    );
    hotBlock.position.set(-2.5, 0.9, 0);
    stage.scene.add(hotBlock);

    const coldBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.4, 1.2),
      new THREE.MeshStandardMaterial({ color: '#38a3ff', roughness: 0.35 })
    );
    coldBlock.position.set(2.5, 0.9, 0);
    stage.scene.add(coldBlock);

    const barMat = new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.75, roughness: 0.25 });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 4.2, 24), barMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 0.9, 0);
    stage.scene.add(bar);

    const lblHot = makeLabel3D('T₁ (Hot)', '#ff7b54', 0.55);
    lblHot.position.set(-2.5, 2.05, 0.2);
    const lblCold = makeLabel3D('T₂ (Cold)', '#69d5f5', 0.55);
    lblCold.position.set(2.5, 2.05, 0.2);
    stage.scene.add(lblHot, lblCold);

    const pulses = [];
    const pulseMat = new THREE.MeshBasicMaterial({ color: '#ffd166' });
    for (let i = 0; i < 6; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), pulseMat);
      p.position.set(-2.0 + i * 0.8, 0.9, 0.36);
      stage.scene.add(p);
      pulses.push(p);
    }

    let params = { k: 240, L: 1.0, dT: 120 };
    let t = 0, phase = 0, series = [];

    function getRateW() {
      const area = 0.01; // 100 cm²
      return (params.k * area * params.dT) / params.L;
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      phase = 0;
      series = [];
      pulses.forEach((p, i) => p.position.set(-2.0 + i * 0.75, 0.9, 0.36));
    }

    function step(dt) {
      t += dt;
      const rate = getRateW();
      const speed = Math.min(4.5, 0.4 + rate * 0.008);
      phase = (phase + dt * speed) % 1;

      pulses.forEach((p, i) => {
        const u = (i / pulses.length + phase) % 1;
        p.position.x = -2.05 + u * 4.1;
      });

      series.push({ time: t, value: rate });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const rate = getRateW();
      const pad = 28;
      const grad = ctx.createLinearGradient(pad, 0, w - pad, 0);
      grad.addColorStop(0, '#ff5238');
      grad.addColorStop(0.5, '#ffd166');
      grad.addColorStop(1, '#38a3ff');

      ctx.fillStyle = grad;
      ctx.fillRect(pad, h * 0.42, w - pad * 2, 26);

      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(`T₁ = ${25 + params.dT} °C`, pad, 34);
      ctx.fillText(`T₂ = 25 °C`, w - 88, 34);
      ctx.fillText(`Q/t = ${rate.toFixed(1)} W`, w * 0.5 - 38, h - 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const rate = getRateW();
        return {
          time: t, series, range: [-20, 140],
          metrics: [
            { label: 'Heat Rate', value: `${rate.toFixed(1)} W` },
            { label: 'k', value: `${params.k} W/m·K` },
            { label: 'ΔT', value: `${params.dT} K` },
            { label: 'Length L', value: `${params.L.toFixed(1)} m` }
          ],
          meta: [['Lab', 'Heat Conduction 3D'], ['Rate_W', rate.toFixed(1)]]
        };
      }
    };
  }
};
