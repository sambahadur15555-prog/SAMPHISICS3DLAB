import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const radioactive3dLab = {
  id: 'radioactive-decay-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'Radioactive Decay (3D)',
  apparatus: '3D parent/daughter nuclei lattice & counter',
  mode: '3D',
  description: 'Observe exponential decay N(t) = N₀ e^(-λt) and half-life (T₁/₂) with 2D curve and live N plot.',
  formulas: ['N(t) = N₀ (1/2)^(t / T₁/₂)', 'λ = ln(2) / T₁/₂'],
  controls: [
    { id: 'N0', label: 'Initial nuclei (N₀)', min: 20, max: 120, step: 10, value: 80, unit: '', decimals: 0 },
    { id: 'halfLife', label: 'Half-life (T₁/₂)', min: 1.0, max: 10.0, step: 0.5, value: 3.5, unit: ' s', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.4, 7.6], [0, 1.0, 0]);
    const nucleiGroup = new THREE.Group();
    stage.scene.add(nucleiGroup);

    const parentMat = new THREE.MeshStandardMaterial({ color: '#ff5252', roughness: 0.3 });
    const daughterMat = new THREE.MeshStandardMaterial({ color: '#45d18b', roughness: 0.3 });

    const count = 48;
    const atoms = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), parentMat);
      const col = i % 8;
      const row = Math.floor(i / 8);
      m.position.set(-2.1 + col * 0.6, 0.25 + row * 0.52, ((i % 3) - 1) * 0.45);
      nucleiGroup.add(m);
      atoms.push(m);
    }

    const lblSample = makeLabel3D('N(t)', '#ffd166', 0.52);
    lblSample.position.set(0, 3.45, 0.2);
    stage.scene.add(lblSample);

    let params = { N0: 80, halfLife: 3.5 };
    let t = 0, series = [];

    function getRemainingN() {
      return params.N0 * Math.pow(0.5, t / Math.max(0.1, params.halfLife));
    }

    function syncAtoms() {
      const frac = Math.max(0, Math.min(1, getRemainingN() / Math.max(1, params.N0)));
      const alive = Math.round(frac * atoms.length);
      atoms.forEach((m, i) => {
        m.material = i < alive ? parentMat : daughterMat;
      });
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      syncAtoms();
    }

    function step(dt) {
      t += dt;
      const nNow = getRemainingN();
      syncAtoms();
      series.push({ time: t, value: nNow });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const nNow = getRemainingN();
      const padL = 34, padB = 26;
      ctx.strokeStyle = '#6da4c9';
      ctx.beginPath();
      ctx.moveTo(padL, 18); ctx.lineTo(padL, h - padB); ctx.lineTo(w - 16, h - padB);
      ctx.stroke();

      ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const ti = (i / 40) * 12;
        const ni = params.N0 * Math.pow(0.5, ti / Math.max(0.1, params.halfLife));
        const x = padL + (i / 40) * (w - padL - 24);
        const y = h - padB - (ni / Math.max(1, params.N0)) * (h - padB - 28);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`N = ${nNow.toFixed(1)} / ${params.N0} · T½ = ${params.halfLife}s`, padL + 8, 28);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        lblSample.material?.map?.dispose();
        lblSample.material?.dispose();
        parentMat.dispose();
        daughterMat.dispose();
        stage.dispose();
      },
      getTelemetry: () => {
        const nNow = getRemainingN();
        const lambda = Math.LN2 / Math.max(0.1, params.halfLife);
        return {
          time: t, series, range: [-20, 130],
          metrics: [
            { label: 'Remaining N', value: nNow.toFixed(1) },
            { label: 'Decay λ', value: `${lambda.toFixed(3)} /s` },
            { label: 'Half-life', value: `${params.halfLife.toFixed(1)} s` },
            { label: 'Activity', value: (lambda * nNow).toFixed(1) }
          ],
          meta: [['Lab', 'Radioactive Decay 3D'], ['N', nNow.toFixed(1)]]
        };
      }
    };
  }
};
