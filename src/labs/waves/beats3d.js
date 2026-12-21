import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const beats3dLab = {
  id: 'beats-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'Beats & Superposition (3D)',
  apparatus: 'Dual tuning forks & superposition wave',
  mode: '3D',
  description: 'Visualize beat frequency (f_beat = |f₁ - f₂|) from superposition of two close frequencies.',
  formulas: ['f_beat = |f₁ - f₂|', 'y = A cos(π Δf t) sin(2π f_avg t)'],
  controls: [
    { id: 'f1', label: 'Fork 1 (f₁)', min: 200, max: 600, step: 2, value: 440, unit: ' Hz', decimals: 0 },
    { id: 'f2', label: 'Fork 2 (f₂)', min: 200, max: 600, step: 2, value: 448, unit: ' Hz', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.2, 7.6], [0, 1.0, 0]);

    const lblBeat = makeLabel3D('f_beat = 8 Hz', '#ffd166', 0.56);
    lblBeat.position.set(0, 2.45, 0.2);
    stage.scene.add(lblBeat);

    let waveLine = null;
    let params = { f1: 440, f2: 448 };
    let t = 0, series = [];

    function getBeatFreq() {
      return Math.abs(params.f1 - params.f2);
    }

    function rebuildWave(phaseT) {
      if (waveLine) {
        stage.scene.remove(waveLine);
        waveLine.geometry.dispose();
        waveLine.material.dispose();
      }
      const pts = [];
      const df = getBeatFreq();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const x = -3.4 + u * 6.8;
        const env = Math.cos(Math.PI * (df * 0.25) * u - phaseT * 2.2);
        const y = 1.05 + env * Math.sin(u * Math.PI * 22 + phaseT * 12) * 0.85;
        pts.push(new THREE.Vector3(x, y, 0));
      }
      waveLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: '#45d18b' })
      );
      stage.scene.add(waveLine);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuildWave(0);
    }

    function step(dt) {
      t += dt;
      rebuildWave(t);
      const df = getBeatFreq();
      const beatVal = Math.cos(Math.PI * df * t);
      series.push({ time: t, value: beatVal });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const df = getBeatFreq();
      const cy = h * 0.55;
      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const x = 16 + u * (w - 32);
        const y = cy - Math.cos(Math.PI * (df * 0.25) * u) * Math.sin(u * Math.PI * 20) * (h * 0.34);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`f₁=${params.f1}Hz · f₂=${params.f2}Hz · Beat=${df}Hz`, 14, 22);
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
        lblBeat.material?.map?.dispose();
        lblBeat.material?.dispose();
        stage.dispose();
      },
      getTelemetry: () => {
        const df = getBeatFreq();
        return {
          time: t, series, range: [-1.5, 1.5],
          metrics: [
            { label: 'Beat Freq', value: `${df} Hz` },
            { label: 'Avg Freq', value: `${((params.f1 + params.f2) / 2).toFixed(0)} Hz` },
            { label: 'f₁', value: `${params.f1} Hz` },
            { label: 'f₂', value: `${params.f2} Hz` }
          ],
          meta: [['Lab', 'Beats 3D'], ['beat_Hz', df]]
        };
      }
    };
  }
};
