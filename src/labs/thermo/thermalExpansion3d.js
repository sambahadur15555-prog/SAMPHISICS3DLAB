import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const thermalExpansion3dLab = {
  id: 'thermal-expansion-3d',
  unit: 'Unit 2 · Heat & Thermodynamics',
  title: 'Thermal Expansion (3D)',
  apparatus: '3D metal rod, burner & dial gauge',
  mode: '3D',
  description: 'Observe linear expansion (ΔL = α L₀ ΔT) of a heated 3D metal rod with 2D scale and live ΔL plot.',
  formulas: ['ΔL = α L₀ ΔT', 'β ≈ 2α', 'γ ≈ 3α'],
  controls: [
    { id: 'L0', label: 'Initial length (L₀)', min: 0.5, max: 2.5, step: 0.1, value: 1.5, unit: ' m', decimals: 1 },
    { id: 'dT', label: 'Temp rise (ΔT)', min: 0, max: 300, step: 5, value: 120, unit: ' °C', decimals: 0 },
    { id: 'alpha', label: 'α (×10⁻⁵ /°C)', min: 0.8, max: 3.0, step: 0.1, value: 1.9, unit: '', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.4, 2.2, 6.8], [0.4, 0.9, 0]);
    const group = new THREE.Group();
    stage.scene.add(group);

    const anchor = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 1.1, 0.7),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.8, roughness: 0.3 })
    );
    anchor.position.set(-2.2, 0.45, 0);
    stage.scene.add(anchor);

    const rodMat = new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.22 });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1, 24), rodMat);
    rod.rotation.z = Math.PI / 2;
    stage.scene.add(rod);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.65, 16),
      new THREE.MeshBasicMaterial({ color: '#ff7b29' })
    );
    flame.position.set(-0.4, 0.15, 0);
    stage.scene.add(flame);

    const lblRod = makeLabel3D('L₀ + ΔL', '#ffd166', 0.58);
    stage.scene.add(lblRod);

    let params = { L0: 1.5, dT: 120, alpha: 1.9 };
    let t = 0, progress = 0, series = [];

    function getDeltaL() {
      return params.L0 * (params.alpha * 1e-5) * params.dT;
    }

    function syncVisual(factor) {
      const baseLen = 2.4 + (params.L0 - 0.5) * 0.6;
      const visualDelta = factor * Math.min(1.6, getDeltaL() * 140);
      const len = baseLen + visualDelta;

      rod.scale.set(1, len, 1);
      rod.position.set(-2.05 + len / 2, 0.9, 0);

      const heat = Math.min(1, params.dT / 300) * factor;
      rodMat.emissive.setRGB(heat * 0.45, heat * 0.12, 0);
      flame.scale.setScalar(0.4 + 0.8 * heat);
      lblRod.position.set(-2.05 + len, 1.45, 0.2);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      progress = 0;
      series = [];
      syncVisual(0.15);
    }

    function step(dt) {
      t += dt;
      progress = Math.min(1, progress + dt * 0.35);
      syncVisual(progress);
      series.push({ time: t, value: getDeltaL() * 1000 * progress });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const dLmm = getDeltaL() * 1000 * Math.max(0.15, progress);
      const y = h * 0.52;
      const x0 = 28;
      const baseW = Math.min(w - 110, 140 + params.L0 * 35);
      const extW = Math.min(80, dLmm * 16);

      ctx.fillStyle = '#d69b32';
      ctx.fillRect(x0, y - 10, baseW, 20);
      ctx.fillStyle = '#45d18b';
      ctx.fillRect(x0 + baseW, y - 10, extW, 20);

      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText(`L₀=${params.L0.toFixed(1)}m`, x0, y - 18);
      ctx.fillText(`ΔL=${dLmm.toFixed(2)}mm`, x0 + baseW, y + 28);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const dLmm = getDeltaL() * 1000;
        return {
          time: t, series, range: [-5, 15],
          metrics: [
            { label: 'ΔL (total)', value: `${dLmm.toFixed(2)} mm` },
            { label: 'ΔT', value: `${params.dT} °C` },
            { label: 'α', value: `${params.alpha}e-5 /°C` },
            { label: 'Progress', value: `${Math.round(progress * 100)}%` }
          ],
          meta: [['Lab', 'Thermal Expansion 3D'], ['dL_mm', dLmm.toFixed(2)]]
        };
      }
    };
  }
};
