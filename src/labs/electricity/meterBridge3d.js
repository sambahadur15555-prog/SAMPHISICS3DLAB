import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const meterBridge3dLab = {
  id: 'meter-bridge-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Meter Bridge (3D)',
  apparatus: '1m resistance wire, jockey & known box R',
  mode: '3D',
  description: 'Slide the jockey along a 100 cm wire to find balance length (l) and unknown resistance X.',
  formulas: ['X = R (100 - l) / l', 'Balance: I_g = 0'],
  controls: [
    { id: 'R', label: 'Known resistance (R)', min: 1, max: 50, step: 1, value: 10, unit: ' Ω', decimals: 0 },
    { id: 'X', label: 'Unknown resistance (X)', min: 1, max: 50, step: 1, value: 15, unit: ' Ω', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.3, 2.2, 6.8], [0, 0.8, 0]);

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.16, 1.8),
      new THREE.MeshStandardMaterial({ color: '#2b3e4e', metalness: 0.5, roughness: 0.55 })
    );
    board.position.set(0, 0.1, 0);
    stage.scene.add(board);

    const wire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 4.8, 12),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.25 })
    );
    wire.rotation.z = Math.PI / 2;
    wire.position.set(0, 0.24, 0.35);
    stage.scene.add(wire);

    const jockey = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.05, 0.85, 16),
      new THREE.MeshStandardMaterial({ color: '#69d5f5', metalness: 0.5, roughness: 0.3 })
    );
    stage.scene.add(jockey);

    let lblJockey = makeLabel3D('l = 40.0 cm', '#ffd166', 0.52);
    stage.scene.add(lblJockey);

    let params = { R: 10, X: 15 };
    let t = 0, series = [];

    function getBalanceCm() {
      return (100 * params.R) / (params.R + params.X);
    }

    function disposeSprite(sprite) {
      if (!sprite) return;
      stage.scene.remove(sprite);
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    }

    function syncJockey() {
      const l = getBalanceCm();
      const xPos = -2.4 + (l / 100) * 4.8;
      jockey.position.set(xPos, 0.62, 0.35);

      disposeSprite(lblJockey);
      lblJockey = makeLabel3D(`l = ${l.toFixed(1)} cm`, '#ffd166', 0.52);
      lblJockey.position.set(xPos, 1.38, 0.45);
      stage.scene.add(lblJockey);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      syncJockey();
    }

    function step(dt) {
      t += dt;
      const l = getBalanceCm();
      const calcX = (params.R * (100 - l)) / Math.max(0.1, l);
      series.push({ time: t, value: calcX - params.X });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const l = getBalanceCm();
      const pad = 24;
      const wireW = w - pad * 2;
      const y = h * 0.55;

      ctx.fillStyle = '#2b3e4e';
      ctx.fillRect(pad, y - 22, wireW, 44);

      ctx.strokeStyle = '#d69b32'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(pad + 10, y + 6); ctx.lineTo(w - pad - 10, y + 6); ctx.stroke();

      const jx = pad + 10 + (l / 100) * (wireW - 20);
      ctx.fillStyle = '#69d5f5';
      ctx.fillRect(jx - 5, y - 26, 10, 34);

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`Balance l = ${l.toFixed(1)} cm · 100-l = ${(100 - l).toFixed(1)} cm`, pad, 24);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: () => { disposeSprite(lblJockey); stage.dispose(); },
      getTelemetry: () => {
        const l = getBalanceCm();
        const calcX = (params.R * (100 - l)) / Math.max(0.1, l);
        return {
          time: t, series, range: [-25, 25],
          metrics: [
            { label: 'Balance l', value: `${l.toFixed(1)} cm` },
            { label: 'Calc X', value: `${calcX.toFixed(1)} Ω` },
            { label: 'Known R', value: `${params.R} Ω` },
            { label: 'Error ΔX', value: `${(calcX - params.X).toFixed(2)} Ω` }
          ],
          meta: [['Lab', 'Meter Bridge 3D'], ['balance_cm', l.toFixed(1)]]
        };
      }
    };
  }
};
