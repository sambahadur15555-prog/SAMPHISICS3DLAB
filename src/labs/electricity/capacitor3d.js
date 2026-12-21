import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const capacitor3dLab = {
  id: 'capacitor-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Capacitor & Dielectric (3D)',
  apparatus: '3D parallel plates & dielectric slab',
  mode: '3D',
  description: 'Explore capacitance (C = ε₀ εᵣ A / d) and stored energy with 3D plates, 2D field schematic, and live Q plot.',
  formulas: ['C = ε₀ εᵣ A / d', 'Q = C V', 'U = ½ C V²'],
  controls: [
    { id: 'eps', label: 'Dielectric (εᵣ)', min: 1.0, max: 8.0, step: 0.2, value: 2.6, unit: '', decimals: 1 },
    { id: 'd', label: 'Plate gap (d)', min: 0.5, max: 3.0, step: 0.1, value: 1.6, unit: ' mm', decimals: 1 },
    { id: 'V', label: 'Voltage (V)', min: 1, max: 24, step: 1, value: 12, unit: ' V', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [3.6, 2.5, 6.2], [0, 1.1, 0]);

    const plateMat = new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.22 });
    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 2.0), plateMat);
    const botPlate = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 2.0), plateMat);
    stage.scene.add(topPlate, botPlate);

    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 1.0, 1.8),
      new THREE.MeshPhysicalMaterial({
        color: '#69d5f5', transparent: true, opacity: 0.42, roughness: 0.1, clearcoat: 0.8
      })
    );
    stage.scene.add(slab);

    const lblPlus = makeLabel3D('+Q', '#ff7b7b', 0.52);
    const lblMinus = makeLabel3D('-Q', '#69d5f5', 0.52);
    stage.scene.add(lblPlus, lblMinus);

    let params = { eps: 2.6, d: 1.6, V: 12 };
    let t = 0, chargeFrac = 0, series = [];

    function getCapacitancePF() {
      return (8.854 * params.eps * 4.0) / params.d;
    }

    function syncPlates() {
      const gap = 0.6 + (params.d - 0.5) * 0.72;
      const midY = 1.15;
      topPlate.position.set(0, midY + gap / 2, 0);
      botPlate.position.set(0, midY - gap / 2, 0);

      slab.scale.set(1, Math.max(0.15, (gap - 0.16) / 1.0), 1);
      slab.position.set(0, midY, 0);

      lblPlus.position.set(0, midY + gap / 2 + 0.48, 0.2);
      lblMinus.position.set(0, midY - gap / 2 - 0.48, 0.2);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      chargeFrac = 0;
      series = [];
      syncPlates();
    }

    function step(dt) {
      t += dt;
      chargeFrac = Math.min(1, chargeFrac + dt * 0.55);
      const qPC = getCapacitancePF() * params.V * chargeFrac;
      series.push({ time: t, value: qPC * 0.1 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const gap = Math.min(96, 26 + params.d * 24);
      const cy = h * 0.52;
      const x0 = 40, x1 = w - 40;

      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x0, cy - gap / 2); ctx.lineTo(x1, cy - gap / 2); ctx.stroke();

      ctx.strokeStyle = '#69d5f5';
      ctx.beginPath(); ctx.moveTo(x0, cy + gap / 2); ctx.lineTo(x1, cy + gap / 2); ctx.stroke();

      ctx.fillStyle = 'rgba(105, 213, 245, 0.28)';
      ctx.fillRect(x0 + 14, cy - gap / 2 + 4, x1 - x0 - 28, gap - 8);

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`εᵣ=${params.eps.toFixed(1)} · d=${params.d.toFixed(1)}mm · V=${params.V}V`, x0, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const cPF = getCapacitancePF();
        const qPC = cPF * params.V * chargeFrac;
        return {
          time: t, series, range: [-20, 80],
          metrics: [
            { label: 'Capacitance', value: `${cPF.toFixed(1)} pF` },
            { label: 'Charge (Q)', value: `${qPC.toFixed(1)} pC` },
            { label: 'Voltage (V)', value: `${params.V} V` },
            { label: 'Dielectric εᵣ', value: params.eps.toFixed(1) }
          ],
          meta: [['Lab', 'Capacitor 3D'], ['C_pF', cPF.toFixed(1)]]
        };
      }
    };
  }
};
