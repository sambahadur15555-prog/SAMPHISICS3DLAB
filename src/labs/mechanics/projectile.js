import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const projectileLab = {
  id: 'projectile',
  unit: 'Unit 1 · Mechanics',
  title: 'Projectile Motion',
  apparatus: '3D launch trajectory',
  mode: '3D',
  description: 'Explore range (R), maximum height (H), and trajectory with 3D & 2D labels.',
  formulas: ['R = u² sin(2θ) / g', 'H = u² sin²(θ) / (2g)'],
  controls: [
    { id: 'u', label: 'Initial speed (u)', min: 5, max: 30, step: 0.5, value: 18, unit: ' m/s', decimals: 1 },
    { id: 'angle', label: 'Launch angle (θ)', min: 10, max: 80, step: 1, value: 45, unit: '°', decimals: 0 },
    { id: 'g', label: 'Gravity (g)', min: 1.6, max: 20, step: 0.1, value: 9.81, unit: ' m/s²', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [9, 6, 14], [6, 1.5, 0]);
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 24, 16),
      new THREE.MeshStandardMaterial({ color: '#ff9d2e', metalness: 0.4, roughness: 0.3 })
    );
    stage.scene.add(ball);

    const lblStart = makeLabel3D('O (u, θ)', '#ffd166', 0.85);
    lblStart.position.set(0, 0.9, 0.4);
    stage.scene.add(lblStart);

    const lblPeak = makeLabel3D('H_max', '#45d18b', 0.85);
    stage.scene.add(lblPeak);

    const lblRange = makeLabel3D('R', '#69d5f5', 0.85);
    stage.scene.add(lblRange);

    let trailLine = null;
    let params = { u: 18, angle: 45, g: 9.81 };
    let t = 0, series = [];

    function rebuildTrail() {
      if (trailLine) stage.scene.remove(trailLine);
      const rad = params.angle * Math.PI / 180;
      const flightT = (2 * params.u * Math.sin(rad)) / params.g;
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const ti = (i / 60) * flightT;
        const x = params.u * Math.cos(rad) * ti;
        const y = Math.max(0, params.u * Math.sin(rad) * ti - 0.5 * params.g * ti * ti);
        pts.push(new THREE.Vector3(x * 0.35, y * 0.35, 0));
      }
      trailLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: '#69d5f5' })
      );
      stage.scene.add(trailLine);

      const range = params.u * Math.cos(rad) * flightT;
      const maxH = (params.u * params.u * Math.sin(rad) ** 2) / (2 * params.g);
      lblPeak.position.set(range * 0.175, maxH * 0.35 + 0.8, 0.4);
      lblRange.position.set(range * 0.35, 0.5, 0.4);
    }

    function seedSeries() {
      series = [];
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      ball.position.set(0, 0, 0);
      rebuildTrail();
      seedSeries();
    }

    function step(dt) {
      const rad = params.angle * Math.PI / 180;
      const flightT = (2 * params.u * Math.sin(rad)) / params.g;
      t = Math.min(t + dt, flightT);

      const x = params.u * Math.cos(rad) * t;
      const y = Math.max(0, params.u * Math.sin(rad) * t - 0.5 * params.g * t * t);
      ball.position.set(x * 0.35, y * 0.35, 0);
      series.push({ time: t, value: y });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const rad = params.angle * Math.PI / 180;
      const flightT = (2 * params.u * Math.sin(rad)) / params.g;
      const range = Math.max(1, params.u * Math.cos(rad) * flightT);
      const maxH = Math.max(1, (params.u * params.u * Math.sin(rad) ** 2) / (2 * params.g));

      ctx.strokeStyle = '#6da4c9';
      ctx.beginPath(); ctx.moveTo(24, h - 28); ctx.lineTo(w - 18, h - 28); ctx.stroke();

      ctx.strokeStyle = '#69d5f5';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const ti = (i / 50) * flightT;
        const x = 24 + ((params.u * Math.cos(rad) * ti) / range) * (w - 48);
        const y = h - 28 - ((params.u * Math.sin(rad) * ti - 0.5 * params.g * ti * ti) / maxH) * (h - 68);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('O', 18, h - 12);
      ctx.fillStyle = '#45d18b';
      ctx.fillText(`H=${maxH.toFixed(1)}m`, w * 0.5 - 18, 22);
      ctx.fillStyle = '#69d5f5';
      ctx.fillText(`R=${range.toFixed(1)}m`, w - 64, h - 12);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const rad = params.angle * Math.PI / 180;
        const range = (params.u * params.u * Math.sin(2 * rad)) / params.g;
        const maxH = (params.u * params.u * Math.sin(rad) ** 2) / (2 * params.g);
        return {
          time: t, series, range: [0, Math.max(10, maxH * 1.2)],
          metrics: [
            { label: 'Time', value: `${t.toFixed(2)} s` },
            { label: 'Range (R)', value: `${range.toFixed(2)} m` },
            { label: 'Max height (H)', value: `${maxH.toFixed(2)} m` },
            { label: 'Speed', value: `${params.u.toFixed(1)} m/s` }
          ],
          meta: [['Lab', 'Projectile 3D'], ['Range (m)', range.toFixed(2)]]
        };
      }
    };
  }
};
