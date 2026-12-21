import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const bohrAtom3dLab = {
  id: 'bohr-atom-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'Bohr Atom & Orbits (3D)',
  apparatus: '3D nucleus, quantized shells & orbiting electron',
  mode: '3D',
  description: 'Explore quantized radii (r_n = n² a₀), energy levels (-13.6/n² eV), and orbital speed.',
  formulas: ['r_n = n² a₀', 'E_n = -13.6 / n² eV'],
  controls: [
    { id: 'n', label: 'Orbit quantum (n)', min: 1, max: 4, step: 1, value: 2, unit: '', decimals: 0 },
    { id: 'Z', label: 'Atomic number (Z)', min: 1, max: 3, step: 1, value: 1, unit: '', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.5, 6.8], [0, 1.0, 0]);

    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 20, 16),
      new THREE.MeshStandardMaterial({ color: '#ff5252', roughness: 0.25 })
    );
    nucleus.position.set(0, 1.0, 0);
    stage.scene.add(nucleus);

    const orbits = [];
    for (let k = 1; k <= 4; k++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(k * 0.55, 0.015, 10, 48),
        new THREE.MeshBasicMaterial({ color: k === 2 ? '#45d18b' : '#5c7f99' })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 1.0, 0);
      stage.scene.add(ring);
      orbits.push(ring);
    }

    const electron = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 12),
      new THREE.MeshBasicMaterial({ color: '#ffd166' })
    );
    stage.scene.add(electron);

    let lblOrbit = makeLabel3D('n = 2', '#45d18b', 0.5);
    lblOrbit.position.set(0, 2.65, 0.2);
    stage.scene.add(lblOrbit);

    let params = { n: 2, Z: 1 };
    let t = 0, angle = 0, series = [];

    function getEnergyEV() {
      return (-13.6 * params.Z * params.Z) / (params.n * params.n);
    }

    function disposeSprite(sprite) {
      if (!sprite) return;
      stage.scene.remove(sprite);
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    }

    function syncOrbits() {
      orbits.forEach((ring, idx) => {
        const active = idx + 1 === params.n;
        ring.material.color.set(active ? '#45d18b' : '#4a6b82');
      });
      disposeSprite(lblOrbit);
      lblOrbit = makeLabel3D(`n = ${params.n}`, '#45d18b', 0.5);
      lblOrbit.position.set(0, 2.65, 0.2);
      stage.scene.add(lblOrbit);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      angle = 0;
      series = [];
      syncOrbits();
      const r = params.n * 0.55;
      electron.position.set(r, 1.0, 0);
    }

    function step(dt) {
      t += dt;
      const speed = (4.5 * params.Z) / (params.n * params.n);
      angle += speed * dt;
      const r = params.n * 0.55;
      electron.position.set(Math.cos(angle) * r, 1.0, Math.sin(angle) * r);
      series.push({ time: t, value: getEnergyEV() });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const E = getEnergyEV();
      const pad = 28;
      for (let k = 1; k <= 4; k++) {
        const y = 32 + (k - 1) * 32;
        if (y > h - 18) break;
        const active = k === params.n;
        ctx.strokeStyle = active ? '#45d18b' : '#5c7f99';
        ctx.lineWidth = active ? 2.6 : 1.3;
        ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();

        const ek = (-13.6 * params.Z * params.Z) / (k * k);
        ctx.fillStyle = active ? '#ffd166' : '#9fc5e0';
        ctx.font = 'bold 11px Arial';
        ctx.fillText(`n=${k}: ${ek.toFixed(2)} eV`, pad + 6, y - 5);
      }
      ctx.fillStyle = '#d8f1ff';
      ctx.fillText(`Active E = ${E.toFixed(2)} eV`, w - 122, h - 10);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => { disposeSprite(lblOrbit); stage.dispose(); },
      getTelemetry: () => {
        const E = getEnergyEV();
        const rA = params.n * params.n * 0.529;
        return {
          time: t, series, range: [-60, 20],
          metrics: [
            { label: 'Energy E_n', value: `${E.toFixed(2)} eV` },
            { label: 'Radius r_n', value: `${rA.toFixed(2)} Å` },
            { label: 'Shell n', value: `${params.n}` },
            { label: 'Z', value: `${params.Z}` }
          ],
          meta: [['Lab', 'Bohr Atom 3D'], ['E_eV', E.toFixed(2)]]
        };
      }
    };
  }
};
