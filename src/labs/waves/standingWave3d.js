import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const standingWave3dLab = {
  id: 'standing-wave-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'Standing Waves & Harmonics (3D)',
  apparatus: 'Vibrator, stretched string & fixed bridge',
  mode: '3D',
  description: 'Observe harmonics (n), nodes, and antinodes on a 3D string with 2D envelope and live antinode plot.',
  formulas: ['f_n = n v / (2 L)', 'λ_n = 2 L / n'],
  controls: [
    { id: 'n', label: 'Harmonic (n)', min: 1, max: 5, step: 1, value: 2, unit: '', decimals: 0 },
    { id: 'amp', label: 'Amplitude (A)', min: 0.2, max: 1.2, step: 0.05, value: 0.75, unit: ' m', decimals: 2 },
    { id: 'L', label: 'String length (L)', min: 1.0, max: 3.0, step: 0.1, value: 2.0, unit: ' m', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.1, 7.6], [0, 1.0, 0]);
    const span = 5.2;

    const postL = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 1.9, 0.45),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.8, roughness: 0.3 })
    );
    postL.position.set(-span / 2, 0.85, 0);

    const postR = postL.clone();
    postR.position.set(span / 2, 0.85, 0);
    stage.scene.add(postL, postR);

    const lblNode = makeLabel3D('Nodes (N)', '#69d5f5', 0.5);
    lblNode.position.set(0, 2.15, 0.2);
    stage.scene.add(lblNode);

    let waveMesh = null;
    let params = { n: 2, amp: 0.75, L: 2.0 };
    let t = 0, series = [];

    function buildWave(phaseT) {
      if (waveMesh) {
        stage.scene.remove(waveMesh);
        waveMesh.geometry.dispose();
        waveMesh.material.dispose();
      }
      const pts = [];
      const segs = 90;
      const cosFactor = Math.cos(phaseT * 6.5);
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const x = -span / 2 + u * span;
        const y = 1.15 + params.amp * Math.sin(params.n * Math.PI * u) * cosFactor;
        pts.push(new THREE.Vector3(x, y, 0));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      waveMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 100, 0.045, 10, false),
        new THREE.MeshStandardMaterial({ color: '#ffd166', metalness: 0.35, roughness: 0.25 })
      );
      stage.scene.add(waveMesh);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      buildWave(0);
    }

    function step(dt) {
      t += dt;
      buildWave(t);
      const yAnti = params.amp * Math.cos(t * 6.5);
      series.push({ time: t, value: yAnti });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cy = h * 0.52;
      const pad = 24;
      const plotW = w - pad * 2;
      const envH = Math.min(h * 0.34, params.amp * 52);

      ctx.strokeStyle = '#6da4c9'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(pad, cy); ctx.lineTo(w - pad, cy); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = 'rgba(105, 213, 245, 0.55)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const x = pad + u * plotW;
        const y = cy - Math.abs(Math.sin(params.n * Math.PI * u)) * envH;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      const cosFactor = Math.cos(t * 6.5);
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const x = pad + u * plotW;
        const y = cy - Math.sin(params.n * Math.PI * u) * envH * cosFactor;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      const lambda = (2 * params.L) / params.n;
      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`n=${params.n} · λ=${lambda.toFixed(2)}m · Nodes=${params.n + 1}`, pad, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        if (waveMesh) {
          stage.scene.remove(waveMesh);
          waveMesh.geometry.dispose();
          waveMesh.material.dispose();
        }
        lblNode.material?.map?.dispose();
        lblNode.material?.dispose();
        stage.dispose();
      },
      getTelemetry: () => {
        const lambda = (2 * params.L) / params.n;
        const freq = 120 / lambda;
        return {
          time: t, series, range: [-1.5, 1.5],
          metrics: [
            { label: 'Harmonic n', value: `${params.n}` },
            { label: 'Wavelength λ', value: `${lambda.toFixed(2)} m` },
            { label: 'Freq (v=120)', value: `${freq.toFixed(1)} Hz` },
            { label: 'Antinodes', value: `${params.n}` }
          ],
          meta: [['Lab', 'Standing Waves 3D'], ['lambda', lambda.toFixed(2)]]
        };
      }
    };
  }
};
