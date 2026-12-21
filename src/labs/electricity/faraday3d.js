import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const faraday3dLab = {
  id: 'faraday-induction-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Faraday Induction (3D)',
  apparatus: 'Solenoid coil, oscillating bar magnet & EMF meter',
  mode: '3D',
  description: 'Observe induced EMF (ε = -N dΦ/dt) as a bar magnet oscillates through a 3D coil.',
  formulas: ['ε = -N (dΦ / dt)', 'Φ = B A cos θ'],
  controls: [
    { id: 'N', label: 'Coil turns (N)', min: 50, max: 500, step: 25, value: 200, unit: '', decimals: 0 },
    { id: 'freq', label: 'Oscillation (f)', min: 0.5, max: 4.0, step: 0.1, value: 1.6, unit: ' Hz', decimals: 1 },
    { id: 'B', label: 'Magnet strength', min: 0.2, max: 2.0, step: 0.1, value: 1.0, unit: ' T', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.3, 2.3, 7.2], [0, 1.0, 0]);

    const coil = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.05, 2.2, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#d69b32', metalness: 0.8, roughness: 0.25, wireframe: true
      })
    );
    coil.rotation.z = Math.PI / 2;
    coil.position.set(0, 1.0, 0);
    stage.scene.add(coil);

    const magnet = new THREE.Group();
    const north = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.42, 0.42),
      new THREE.MeshStandardMaterial({ color: '#ff5252', roughness: 0.35 })
    );
    north.position.x = 0.55;
    const south = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.42, 0.42),
      new THREE.MeshStandardMaterial({ color: '#4ea8de', roughness: 0.35 })
    );
    south.position.x = -0.55;
    magnet.add(north, south);
    magnet.position.set(0, 1.0, 0);
    stage.scene.add(magnet);

    const lblCoil = makeLabel3D('N-Turns Coil', '#ffd166', 0.52);
    lblCoil.position.set(0, 2.35, 0.2);
    stage.scene.add(lblCoil);

    let params = { N: 200, freq: 1.6, B: 1.0 };
    let t = 0, emf = 0, series = [];

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      emf = 0;
      series = [];
      magnet.position.x = -2.2;
    }

    function step(dt) {
      t += dt;
      const w = 2 * Math.PI * params.freq;
      magnet.position.x = Math.sin(w * t) * 2.2;
      emf = -params.N * params.B * 0.04 * w * Math.cos(w * t);
      series.push({ time: t, value: emf });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cy = h * 0.54;
      ctx.strokeStyle = '#6da4c9'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(16, cy); ctx.lineTo(w - 16, cy); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const x = 16 + u * (w - 32);
        const y = cy - Math.cos(u * Math.PI * 4) * (h * 0.3);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`ε = ${emf.toFixed(1)} V · N = ${params.N}`, 16, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        lblCoil.material?.map?.dispose();
        lblCoil.material?.dispose();
        stage.dispose();
      },
      getTelemetry: () => ({
        time: t, series, range: [-250, 250],
        metrics: [
          { label: 'Induced ε', value: `${emf.toFixed(1)} V` },
          { label: 'Turns N', value: `${params.N}` },
          { label: 'Freq f', value: `${params.freq.toFixed(1)} Hz` },
          { label: 'Field B', value: `${params.B.toFixed(1)} T` }
        ],
        meta: [['Lab', 'Faraday Induction 3D'], ['emf_V', emf.toFixed(1)]]
      })
    };
  }
};
