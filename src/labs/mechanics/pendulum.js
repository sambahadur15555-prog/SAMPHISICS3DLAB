import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const pendulumLab = {
  id: 'pendulum',
  unit: 'Unit 1 · Mechanics',
  title: 'Simple Pendulum',
  apparatus: 'Pendulum apparatus',
  mode: '3D',
  description: 'Determine acceleration due to gravity with 3D labels, 2D arc schematic, and live θ(t) plot.',
  formulas: ['T = 2π √(L / g)', 'g = 4π²L / T²'],
  controls: [
    { id: 'L', label: 'String length (L)', min: 0.4, max: 1.6, step: 0.01, value: 1.0, unit: ' m', decimals: 2 },
    { id: 'deg', label: 'Release angle (θ)', min: 5, max: 45, step: 1, value: 20, unit: '°', decimals: 0 },
    { id: 'g', label: 'Gravity (g)', min: 1, max: 20, step: 0.01, value: 9.81, unit: ' m/s²', decimals: 2 },
    { id: 'damp', label: 'Damping', min: 0, max: 0.2, step: 0.001, value: 0.02, unit: '', decimals: 3 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [3.8, 3.1, 5.5], [0, 1.2, 0]);
    const metal = new THREE.MeshStandardMaterial({ color: '#b8c4ce', metalness: 0.85, roughness: 0.22 });
    const dark = new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.8, roughness: 0.3 });
    const gold = new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.2 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(2, 0.18, 1), dark);
    base.position.set(0, -0.1, 0);
    stage.scene.add(base);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.35, 24), metal);
    post.position.set(0, 1.15, 0);
    stage.scene.add(post);

    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.16), dark);
    bar.position.set(0, 2.35, 0);
    stage.scene.add(bar);

    const pivot = new THREE.Group();
    pivot.position.set(0, 2.28, 0.28);
    stage.scene.add(pivot);

    pivot.add(new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 16), gold));
    const lblPivot = makeLabel3D('O (Pivot)', '#ffd166', 0.45);
    lblPivot.position.set(0, 0.32, 0.2);
    pivot.add(lblPivot);

    const pendulum = new THREE.Group();
    pivot.add(pendulum);

    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 12), metal);
    pendulum.add(str);

    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 32, 24), metal);
    pendulum.add(bob);

    const lblBob = makeLabel3D('Bob (m)', '#69d5f5', 0.45);
    pendulum.add(lblBob);

    let params = { L: 1.0, deg: 20, g: 9.81, damp: 0.02 };
    let theta = 20 * Math.PI / 180, omega = 0, t = 0, prevTheta = theta;
    let lastCross = null, period = null, calcG = null;
    let series = [], lastSample = 0;

    function syncGeom() {
      const sLen = Math.max(0.05, params.L - 0.14);
      str.scale.y = sLen;
      str.position.y = -sLen / 2;
      bob.position.set(0, -params.L, 0);
      lblBob.position.set(0, -params.L - 0.34, 0.2);
    }

    function seedSeries() {
      series = [];
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      theta = params.deg * Math.PI / 180;
      omega = 0; t = 0; prevTheta = theta;
      lastCross = null; period = null; calcG = null;
      lastSample = 0;
      syncGeom();
      pendulum.rotation.z = theta;
      seedSeries();
    }

    function step(dt) {
      const acc = -(params.g / params.L) * Math.sin(theta) - params.damp * omega;
      omega += acc * dt;
      theta += omega * dt;
      t += dt;

      if (prevTheta > 0 && theta <= 0 && omega < 0) {
        if (lastCross !== null) {
          period = t - lastCross;
          calcG = (4 * Math.PI * Math.PI * params.L) / (period * period);
        }
        lastCross = t;
      }
      prevTheta = theta;

      if (t - lastSample >= 0.05) {
        series.push({ time: t, value: theta * 180 / Math.PI });
        if (series.length > 500) series.shift();
        lastSample = t;
      }
      pendulum.rotation.z = theta;
    }

    function render2d(ctx, w, h) {
      const px = w * 0.5;
      const py = 32;
      const len = Math.min(h - 68, params.L * 105);
      const bx = px + Math.sin(theta) * len;
      const by = py + Math.cos(theta) * len;

      ctx.strokeStyle = '#6da4c9';
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + len + 16); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();

      ctx.fillStyle = '#69d5f5';
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('O', px - 4, py - 10);
      ctx.fillText(`L=${params.L.toFixed(2)}m`, (px + bx) * 0.5 + 8, (py + by) * 0.5);
      ctx.fillText(`θ=${(theta * 180 / Math.PI).toFixed(1)}°`, bx + 14, by + 4);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => ({
        time: t, series, range: [-45, 45],
        metrics: [
          { label: 'Time', value: `${t.toFixed(2)} s` },
          { label: 'Period (T)', value: period ? `${period.toFixed(3)} s` : '-- s' },
          { label: 'Frequency', value: period ? `${(1 / period).toFixed(3)} Hz` : '-- Hz' },
          { label: 'Calculated g', value: calcG ? `${calcG.toFixed(3)} m/s²` : 'Pending' }
        ],
        meta: [['Lab', 'Simple Pendulum'], ['L (m)', params.L], ['g (m/s²)', params.g]]
      })
    };
  }
};
