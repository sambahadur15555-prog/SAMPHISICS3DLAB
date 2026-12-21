import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const photoelectric3dLab = {
  id: 'photoelectric-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'Photoelectric Effect (3D)',
  apparatus: 'Vacuum tube, cathode plate & UV/visible beam',
  mode: '3D',
  description: 'Test threshold frequency (f₀), max kinetic energy (K_max = hf - φ), and photocurrent.',
  formulas: ['K_max = h f - φ', 'e V₀ = K_max'],
  controls: [
    { id: 'freq', label: 'Frequency (f)', min: 3, max: 15, step: 0.5, value: 9.5, unit: ' ×10¹⁴Hz', decimals: 1 },
    { id: 'phi', label: 'Work function (φ)', min: 1.5, max: 5.0, step: 0.1, value: 2.5, unit: ' eV', decimals: 1 },
    { id: 'V', label: 'Retarding V', min: 0, max: 5, step: 0.1, value: 0.8, unit: ' V', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.1, 7.2], [0, 1.0, 0]);

    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 4.4, 24, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: '#aee8ff', transparent: true, opacity: 0.25, side: THREE.DoubleSide
      })
    );
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0, 1.1, 0);
    stage.scene.add(tube);

    const cathode = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.7, 1.3),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.8, roughness: 0.25 })
    );
    cathode.position.set(-1.6, 1.1, 0);

    const anode = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.7, 1.3),
      new THREE.MeshStandardMaterial({ color: '#69d5f5', metalness: 0.8, roughness: 0.25 })
    );
    anode.position.set(1.6, 1.1, 0);
    stage.scene.add(cathode, anode);

    const lblC = makeLabel3D('Cathode', '#ffd166', 0.48);
    lblC.position.set(-1.6, 2.25, 0.2);
    const lblA = makeLabel3D('Anode', '#69d5f5', 0.48);
    lblA.position.set(1.6, 2.25, 0.2);
    stage.scene.add(lblC, lblA);

    const electrons = [];
    const eMat = new THREE.MeshBasicMaterial({ color: '#45d18b' });
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), eMat);
      stage.scene.add(m);
      electrons.push(m);
    }

    let params = { freq: 9.5, phi: 2.5, V: 0.8 };
    let t = 0, phase = 0, series = [];

    function calcPE() {
      const hEv = 4.1357e-15; // eV·s
      const energy = hEv * params.freq * 1e14;
      const kMax = Math.max(0, energy - params.phi);
      const emitted = energy > params.phi;
      const current = emitted && params.V < kMax ? (kMax - params.V) * 1.4 : 0;
      return { energy, kMax, emitted, current };
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      phase = 0;
      series = [];
      electrons.forEach((m, i) => m.position.set(-1.45 + i * 0.25, 1.1, 0));
    }

    function step(dt) {
      t += dt;
      const { emitted, current } = calcPE();
      if (emitted && current > 0) {
        phase = (phase + dt * Math.min(2.6, 0.6 + current * 0.35)) % 1;
        electrons.forEach((m, i) => {
          const u = (i / electrons.length + phase) % 1;
          m.position.set(-1.45 + u * 2.9, 1.1 + Math.sin(u * Math.PI * 2 + i) * 0.32, 0);
        });
      }
      series.push({ time: t, value: current });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const { energy, kMax, emitted, current } = calcPE();
      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`hν = ${energy.toFixed(2)} eV · K_max = ${kMax.toFixed(2)} eV`, 16, 26);
      ctx.fillStyle = emitted ? '#45d18b' : '#ff5252';
      ctx.fillText(emitted ? `Emission ON · I = ${current.toFixed(2)} μA` : 'Below threshold (f < f₀)', 16, 52);

      const barW = Math.min(w - 40, Math.max(8, (kMax / 4) * (w - 40)));
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(20, h - 38, barW, 14);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        [lblC, lblA].forEach(s => { s.material?.map?.dispose(); s.material?.dispose(); });
        stage.dispose();
      },
      getTelemetry: () => {
        const { kMax, emitted, current } = calcPE();
        return {
          time: t, series, range: [-2, 10],
          metrics: [
            { label: 'K_max', value: `${kMax.toFixed(2)} eV` },
            { label: 'Current', value: `${current.toFixed(2)} μA` },
            { label: 'Status', value: emitted ? 'Active' : 'Cut-off' },
            { label: 'Work φ', value: `${params.phi.toFixed(1)} eV` }
          ],
          meta: [['Lab', 'Photoelectric 3D'], ['K_max_eV', kMax.toFixed(2)]]
        };
      }
    };
  }
};
