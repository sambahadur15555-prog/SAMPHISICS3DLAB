import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const potentiometer3dLab = {
  id: 'potentiometer-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Potentiometer (3D)',
  apparatus: 'Long uniform wire, driver cell & null jockey',
  mode: '3D',
  description: 'Determine unknown EMF (E₂ = k l) by locating the null-deflection balance length (l).',
  formulas: ['k = V_driver / L', 'E₂ = k l'],
  controls: [
    { id: 'Vdrv', label: 'Driver V (L=10m)', min: 2, max: 12, step: 0.5, value: 6.0, unit: ' V', decimals: 1 },
    { id: 'E2', label: 'Unknown EMF (E₂)', min: 0.5, max: 5.5, step: 0.1, value: 3.3, unit: ' V', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.3, 2.2, 6.8], [0, 0.8, 0]);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.16, 1.8),
      new THREE.MeshStandardMaterial({ color: '#2b3e4e', metalness: 0.5, roughness: 0.55 })
    );
    base.position.set(0, 0.1, 0);
    stage.scene.add(base);

    const wire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 4.8, 12),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.25 })
    );
    wire.rotation.z = Math.PI / 2;
    wire.position.set(0, 0.24, 0.3);
    stage.scene.add(wire);

    const jockey = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.05, 0.85, 16),
      new THREE.MeshStandardMaterial({ color: '#45d18b', metalness: 0.5, roughness: 0.3 })
    );
    stage.scene.add(jockey);

    let lblNull = makeLabel3D('l = 5.5 m', '#ffd166', 0.52);
    stage.scene.add(lblNull);

    let params = { Vdrv: 6.0, E2: 3.3 };
    let t = 0, series = [];

    function getBalanceM() {
      const k = params.Vdrv / 10.0;
      return Math.min(10.0, Math.max(0.0, params.E2 / Math.max(0.01, k)));
    }

    function disposeSprite(sprite) {
      if (!sprite) return;
      stage.scene.remove(sprite);
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    }

    function syncJockey() {
      const l = getBalanceM();
      const xPos = -2.4 + (l / 10.0) * 4.8;
      jockey.position.set(xPos, 0.62, 0.3);

      disposeSprite(lblNull);
      lblNull = makeLabel3D(`l = ${l.toFixed(2)} m`, '#ffd166', 0.52);
      lblNull.position.set(xPos, 1.38, 0.4);
      stage.scene.add(lblNull);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      syncJockey();
    }

    function step(dt) {
      t += dt;
      const k = params.Vdrv / 10.0;
      const eCalc = k * getBalanceM();
      series.push({ time: t, value: eCalc - params.E2 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const l = getBalanceM();
      const k = params.Vdrv / 10.0;
      const pad = 24;
      const barW = w - pad * 2;
      const y = h * 0.56;

      ctx.strokeStyle = '#d69b32'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();

      const jx = pad + (l / 10.0) * barW;
      ctx.fillStyle = '#45d18b';
      ctx.fillRect(jx - 5, y - 28, 10, 32);

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`k = ${k.toFixed(2)} V/m · Null l = ${l.toFixed(2)} m`, pad, 24);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => { disposeSprite(lblNull); stage.dispose(); },
      getTelemetry: () => {
        const l = getBalanceM();
        const k = params.Vdrv / 10.0;
        return {
          time: t, series, range: [-2, 2],
          metrics: [
            { label: 'Balance l', value: `${l.toFixed(2)} m` },
            { label: 'Grad k', value: `${k.toFixed(2)} V/m` },
            { label: 'EMF E₂', value: `${params.E2.toFixed(1)} V` },
            { label: 'Driver V', value: `${params.Vdrv.toFixed(1)} V` }
          ],
          meta: [['Lab', 'Potentiometer 3D'], ['l_m', l.toFixed(2)]]
        };
      }
    };
  }
};
