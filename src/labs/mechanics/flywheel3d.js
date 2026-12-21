import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const flywheel3dLab = {
  id: 'flywheel-3d',
  unit: 'Unit 1 · Mechanics',
  title: 'Flywheel & Inertia (3D)',
  apparatus: '3D rotating disc, axle & radial markers',
  mode: '3D',
  description: 'Explore moment of inertia (I = ½ m R²), torque (τ = Iα), and angular momentum (L = Iω).',
  formulas: ['I = ½ m R²', 'τ = I α', 'L = I ω'],
  controls: [
    { id: 'mass', label: 'Disc mass (m)', min: 1, max: 12, step: 0.5, value: 4.0, unit: ' kg', decimals: 1 },
    { id: 'R', label: 'Radius (R)', min: 0.4, max: 1.6, step: 0.1, value: 1.0, unit: ' m', decimals: 1 },
    { id: 'torque', label: 'Torque (τ)', min: 0.5, max: 15, step: 0.5, value: 5.0, unit: ' N·m', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [3.2, 2.6, 5.8], [0, 1.0, 0]);

    const axle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 2.8, 20),
      new THREE.MeshStandardMaterial({ color: '#9fb3c4', metalness: 0.85, roughness: 0.25 })
    );
    axle.position.set(0, 1.0, 0);
    stage.scene.add(axle);

    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, 1.0, 0);
    stage.scene.add(wheelGroup);

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 1.0, 0.28, 36),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.75, roughness: 0.3 })
    );
    wheelGroup.add(disc);

    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 0.31, 0.14),
      new THREE.MeshStandardMaterial({ color: '#ffd166', metalness: 0.5, roughness: 0.3 })
    );
    wheelGroup.add(spoke);

    let lblI = makeLabel3D('I = 2.00', '#45d18b', 0.52);
    lblI.position.set(0, 2.6, 0.2);
    stage.scene.add(lblI);

    let params = { mass: 4.0, R: 1.0, torque: 5.0 };
    let omega = 0, angle = 0, t = 0, series = [];

    function getInertia() {
      return 0.5 * params.mass * params.R * params.R;
    }

    function disposeSprite(sprite) {
      if (!sprite) return;
      stage.scene.remove(sprite);
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    }

    function syncWheel() {
      disc.scale.set(params.R, 1, params.R);
      spoke.scale.set(params.R, 1, 1);
      const I = getInertia();
      disposeSprite(lblI);
      lblI = makeLabel3D(`I = ${I.toFixed(2)}`, '#45d18b', 0.52);
      lblI.position.set(0, 1.0 + params.R + 0.55, 0.2);
      stage.scene.add(lblI);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      omega = 0;
      angle = 0;
      t = 0;
      series = [];
      wheelGroup.rotation.y = 0;
      syncWheel();
    }

    function step(dt) {
      t += dt;
      const alpha = params.torque / Math.max(0.05, getInertia());
      omega = Math.min(18, omega + alpha * dt * 0.45);
      angle += omega * dt;
      wheelGroup.rotation.y = angle;

      series.push({ time: t, value: omega });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const I = getInertia();
      const cx = w * 0.5, cy = h * 0.54;
      const rPx = Math.min(cx, cy) - 22;

      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(cx, cy, rPx, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(angle) * rPx, cy - Math.sin(angle) * rPx);
      ctx.lineTo(cx + Math.cos(angle) * rPx, cy + Math.sin(angle) * rPx);
      ctx.stroke();

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`I=${I.toFixed(2)} kg·m² · ω=${omega.toFixed(1)} rad/s`, 14, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => { disposeSprite(lblI); stage.dispose(); },
      getTelemetry: () => {
        const I = getInertia();
        return {
          time: t, series, range: [-5, 22],
          metrics: [
            { label: 'Inertia I', value: `${I.toFixed(2)} kg·m²` },
            { label: 'Omega ω', value: `${omega.toFixed(1)} rad/s` },
            { label: 'Torque τ', value: `${params.torque.toFixed(1)} N·m` },
            { label: 'Momentum L', value: `${(I * omega).toFixed(1)} J·s` }
          ],
          meta: [['Lab', 'Flywheel 3D'], ['I', I.toFixed(2)]]
        };
      }
    };
  }
};
