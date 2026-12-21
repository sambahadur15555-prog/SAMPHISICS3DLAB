import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const friction3dLab = {
  id: 'friction-3d',
  unit: 'Unit 1 · Mechanics',
  title: 'Inclined Plane & Friction',
  apparatus: '3D ramp & sliding block',
  mode: '3D',
  description: 'Study angle of repose, static/kinetic friction, and acceleration on a 3D inclined plane.',
  formulas: ['f_max = μ_s N', 'a = g (sin θ - μ_k cos θ)'],
  controls: [
    { id: 'deg', label: 'Slope angle (θ)', min: 5, max: 50, step: 1, value: 28, unit: '°', decimals: 0 },
    { id: 'mu', label: 'Friction coeff (μ)', min: 0.05, max: 0.9, step: 0.01, value: 0.35, unit: '', decimals: 2 },
    { id: 'g', label: 'Gravity (g)', min: 1.6, max: 20, step: 0.1, value: 9.81, unit: ' m/s²', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [4.6, 3.3, 7.6], [0, 1.3, 0]);
    const rampGroup = new THREE.Group();
    rampGroup.position.set(0, 0.2, 0);
    stage.scene.add(rampGroup);

    const slopeLen = 5.4;
    const ramp = new THREE.Mesh(
      new THREE.BoxGeometry(slopeLen, 0.18, 1.8),
      new THREE.MeshStandardMaterial({ color: '#4f6d85', metalness: 0.4, roughness: 0.6 })
    );
    rampGroup.add(ramp);

    const block = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.55, 0.95),
      new THREE.MeshStandardMaterial({ color: '#ff9d2e', metalness: 0.25, roughness: 0.35 })
    );
    rampGroup.add(block);

    const lblBlock = makeLabel3D('m (Block)', '#ffd166', 0.62);
    rampGroup.add(lblBlock);

    let params = { deg: 28, mu: 0.35, g: 9.81 };
    let dist = -1.6, vel = 0, t = 4.6, series = [];

    function getAcc() {
      const rad = (params.deg * Math.PI) / 180;
      const raw = params.g * (Math.sin(rad) - params.mu * Math.cos(rad));
      return raw > 0 ? raw : 0;
    }

    function syncRamp() {
      const rad = (params.deg * Math.PI) / 180;
      rampGroup.rotation.z = -rad;
      block.position.set(dist, 0.36, 0);
      lblBlock.position.set(dist, 1.05, 0.3);
    }

    function seedSeries() {
      series = [];
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      dist = -1.6;
      vel = 0;
      t = 0;
      syncRamp();
      seedSeries();
    }

    function step(dt) {
      const a = getAcc();
      t += dt;
      if (a > 0 && dist < 1.8) {
        vel += a * dt;
        dist = Math.min(1.8, dist + vel * dt * 0.25);
      }
      series.push({ time: t, value: vel });
      if (series.length > 500) series.shift();
      syncRamp();
    }

    function render2d(ctx, w, h) {
      const rad = (params.deg * Math.PI) / 180;
      const x0 = 28, y0 = h - 26;
      const len = Math.min(w - 70, 230);
      const x1 = x0 + Math.cos(rad) * len;
      const y1 = y0 - Math.sin(rad) * len;

      ctx.strokeStyle = '#6da4c9'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x1, y0); ctx.closePath(); ctx.stroke();

      const frac = (dist + 1.6) / 3.4;
      const bx = x0 + Math.cos(rad) * (len * (0.2 + 0.6 * frac));
      const by = y0 - Math.sin(rad) * (len * (0.2 + 0.6 * frac));

      ctx.fillStyle = '#ff9d2e';
      ctx.fillRect(bx - 12, by - 14, 24, 14);
      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText(`θ=${params.deg}°`, x0 + 38, y0 - 8);
      ctx.fillText(`v=${vel.toFixed(1)}m/s`, bx - 18, by - 20);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const a = getAcc();
        const tanRepose = Math.tan((params.deg * Math.PI) / 180);
        return {
          time: t, series, range: [0, 12],
          metrics: [
            { label: 'Acceleration', value: `${a.toFixed(2)} m/s²` },
            { label: 'Velocity', value: `${vel.toFixed(2)} m/s` },
            { label: 'μ (friction)', value: params.mu.toFixed(2) },
            { label: 'State', value: a > 0 ? 'Sliding' : 'At Rest' }
          ],
          meta: [['Lab', 'Inclined Plane 3D'], ['a', a.toFixed(2)]]
        };
      }
    };
  }
};
