import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const deBroglie3dLab = {
  id: 'de-broglie-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'De Broglie Matter Wave (3D)',
  apparatus: 'Electron beam & 3D wave packet',
  mode: '3D',
  description: 'Visualize matter wavelength (λ = h / p) as accelerating voltage changes electron momentum.',
  formulas: ['λ = h / p', 'λ_e ≈ 1.227 / √V nm'],
  controls: [
    { id: 'V', label: 'Accelerating V', min: 10, max: 500, step: 10, value: 150, unit: ' V', decimals: 0 },
    { id: 'amp', label: 'Packet amp', min: 0.2, max: 1.0, step: 0.05, value: 0.65, unit: '', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.2, 7.6], [0, 1.0, 0]);

    const lblWave = makeLabel3D('λ_dB', '#69d5f5', 0.54);
    lblWave.position.set(0, 2.35, 0.2);
    stage.scene.add(lblWave);

    let waveLine = null;
    let params = { V: 150, amp: 0.65 };
    let t = 0, series = [];

    function getLambdaNm() {
      return 1.227 / Math.sqrt(Math.max(1, params.V));
    }

    function rebuildPacket(phaseT) {
      if (waveLine) {
        stage.scene.remove(waveLine);
        waveLine.geometry.dispose();
        waveLine.material.dispose();
      }
      const lam = getLambdaNm();
      const kScale = Math.min(34, Math.max(6, 12 / Math.max(0.05, lam)));
      const pts = [];
      for (let i = 0; i <= 140; i++) {
        const u = i / 140;
        const x = -3.4 + u * 6.8;
        const env = Math.exp(-Math.pow((u - 0.5) * 4.2, 2));
        const y = 1.05 + env * params.amp * Math.sin(u * Math.PI * kScale - phaseT * 10);
        pts.push(new THREE.Vector3(x, y, 0));
      }
      waveLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: '#69d5f5' })
      );
      stage.scene.add(waveLine);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuildPacket(0);
    }

    function step(dt) {
      t += dt;
      rebuildPacket(t);
      series.push({ time: t, value: getLambdaNm() * 10 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const lam = getLambdaNm();
      const cy = h * 0.56;
      const kScale = Math.min(36, Math.max(6, 12 / Math.max(0.05, lam)));

      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const x = 16 + u * (w - 32);
        const env = Math.exp(-Math.pow((u - 0.5) * 4.2, 2));
        const y = cy - env * Math.sin(u * Math.PI * kScale) * (h * 0.34);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`V = ${params.V} V · λ = ${lam.toFixed(3)} nm`, 14, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        if (waveLine) {
          stage.scene.remove(waveLine);
          waveLine.geometry.dispose();
          waveLine.material.dispose();
        }
        lblWave.material?.map?.dispose();
        lblWave.material?.dispose();
        stage.dispose();
      },
      getTelemetry: () => {
        const lam = getLambdaNm();
        return {
          time: t, series, range: [-2, 12],
          metrics: [
            { label: 'Wavelength', value: `${lam.toFixed(3)} nm` },
            { label: 'Voltage V', value: `${params.V} V` },
            { label: 'Momentum p', value: `${(Math.sqrt(params.V) * 0.054).toFixed(2)}e-24` },
            { label: 'Particle', value: 'Electron' }
          ],
          meta: [['Lab', 'De Broglie 3D'], ['lambda_nm', lam.toFixed(3)]]
        };
      }
    };
  }
};
