import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const banking3dLab = {
  id: 'banking-3d',
  unit: 'Unit 1 · Mechanics',
  title: 'Banking of Roads (3D)',
  apparatus: '3D banked track, vehicle block & orbit ring',
  mode: '3D',
  description: 'Explore optimal banking angle (tan θ = v² / rg) and centripetal force in 3D and 2D.',
  formulas: ['tan θ = v² / (r g)', 'F_c = m v² / r'],
  controls: [
    { id: 'v', label: 'Speed (v)', min: 5, max: 35, step: 1, value: 18, unit: ' m/s', decimals: 0 },
    { id: 'r', label: 'Curve radius (r)', min: 20, max: 120, step: 5, value: 60, unit: ' m', decimals: 0 },
    { id: 'theta', label: 'Bank angle (θ)', min: 2, max: 40, step: 1, value: 28, unit: '°', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [4.2, 3.0, 6.6], [0, 1.0, 0]);

    const trackGroup = new THREE.Group();
    trackGroup.position.set(0, 0.9, 0);
    stage.scene.add(trackGroup);

    const road = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.4, roughness: 0.65 })
    );
    trackGroup.add(road);

    const car = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.42, 0.52),
      new THREE.MeshStandardMaterial({ color: '#ffd166', roughness: 0.3 })
    );
    car.position.set(0, 0.3, 0);
    trackGroup.add(car);

    let lblAngle = makeLabel3D('θ = 28°', '#45d18b', 0.52);
    lblAngle.position.set(0, 2.45, 0.2);
    stage.scene.add(lblAngle);

    let params = { v: 18, r: 60, theta: 28 };
    let t = 0, series = [];

    function getOptimalDeg() {
      const g = 9.81;
      const rad = Math.atan((params.v * params.v) / (params.r * g));
      return (rad * 180) / Math.PI;
    }

    function disposeSprite(sprite) {
      if (!sprite) return;
      stage.scene.remove(sprite);
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    }

    function syncBank() {
      const rad = (params.theta * Math.PI) / 180;
      trackGroup.rotation.z = rad;
      disposeSprite(lblAngle);
      lblAngle = makeLabel3D(`θ = ${params.theta}°`, '#45d18b', 0.52);
      lblAngle.position.set(0, 2.45, 0.2);
      stage.scene.add(lblAngle);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      syncBank();
    }

    function step(dt) {
      t += dt;
      const opt = getOptimalDeg();
      car.position.z = Math.sin(t * (params.v * 0.12)) * 0.75;
      series.push({ time: t, value: params.theta - opt });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const opt = getOptimalDeg();
      const rad = (params.theta * Math.PI) / 180;
      const cx = w * 0.5, cy = h * 0.65;
      const len = Math.min(w * 0.36, 110);

      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(rad) * len * 0.5, cy + Math.sin(rad) * len * 0.5);
      ctx.lineTo(cx + Math.cos(rad) * len * 0.5, cy - Math.sin(rad) * len * 0.5);
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`θ=${params.theta}° · Optimal θ_opt=${opt.toFixed(1)}°`, 14, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => { disposeSprite(lblAngle); stage.dispose(); },
      getTelemetry: () => {
        const opt = getOptimalDeg();
        const fc = (params.v * params.v) / params.r;
        return {
          time: t, series, range: [-30, 30],
          metrics: [
            { label: 'Optimal θ', value: `${opt.toFixed(1)}°` },
            { label: 'Accel v²/r', value: `${fc.toFixed(2)} m/s²` },
            { label: 'Speed v', value: `${params.v} m/s` },
            { label: 'Radius r', value: `${params.r} m` }
          ],
          meta: [['Lab', 'Banking 3D'], ['opt_deg', opt.toFixed(1)]]
        };
      }
    };
  }
};
