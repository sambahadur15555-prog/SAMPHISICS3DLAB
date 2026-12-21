import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const idealGas3dLab = {
  id: 'ideal-gas-3d',
  unit: 'Unit 2 · Heat & Thermodynamics',
  title: 'Ideal Gas & Piston (3D)',
  apparatus: '3D gas chamber & moving molecules',
  mode: '3D',
  description: 'Observe molecular motion, pressure (P), and volume (V) in a 3D chamber with 2D P-V schematic.',
  formulas: ['PV = nRT', 'v_rms = √(3kT / m)'],
  controls: [
    { id: 'T', label: 'Temperature (T)', min: 100, max: 900, step: 20, value: 300, unit: ' K', decimals: 0 },
    { id: 'V', label: 'Chamber volume (V)', min: 1.0, max: 3.5, step: 0.1, value: 2.2, unit: ' m³', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [4.5, 3.2, 7.2], [0, 1.3, 0]);
    const boxSize = 3.6;

    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(boxSize, 2.4, 2.4)),
      new THREE.LineBasicMaterial({ color: '#69d5f5' })
    );
    frame.position.set(0, 1.25, 0);
    stage.scene.add(frame);

    const piston = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.32, 2.32),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.8, roughness: 0.25 })
    );
    stage.scene.add(piston);

    const lblPiston = makeLabel3D('Piston (V)', '#ffd166', 0.55);
    stage.scene.add(lblPiston);

    const count = 36;
    const particles = [];
    const velocities = [];
    const pMat = new THREE.MeshStandardMaterial({ color: '#45d18b', metalness: 0.2, roughness: 0.3 });

    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), pMat);
      stage.scene.add(m);
      particles.push(m);
      velocities.push(new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2
      ).normalize());
    }

    let params = { T: 300, V: 2.2 };
    let t = 0, series = [];

    function getPistonX() {
      const frac = (params.V - 1.0) / 2.5;
      return -0.5 + frac * 2.1;
    }

    function getPressure() {
      return (params.T / 300) * (2.2 / params.V);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      const px = getPistonX();
      piston.position.set(px, 1.25, 0);
      lblPiston.position.set(px, 2.75, 0.2);

      particles.forEach((m, i) => {
        const minX = -boxSize / 2 + 0.2;
        const maxX = Math.max(minX + 0.4, px - 0.25);
        m.position.set(
          minX + Math.random() * (maxX - minX),
          0.35 + Math.random() * 1.8,
          -0.9 + Math.random() * 1.8
        );
        velocities[i].set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      });
    }

    function step(dt) {
      t += dt;
      const px = getPistonX();
      const minX = -boxSize / 2 + 0.2;
      const maxX = Math.max(minX + 0.4, px - 0.25);
      const speed = (params.T / 300) * 3.2;

      particles.forEach((m, i) => {
        const v = velocities[i];
        m.position.x += v.x * speed * dt;
        m.position.y += v.y * speed * dt;
        m.position.z += v.z * speed * dt;

        if (m.position.x < minX) { m.position.x = minX; v.x = Math.abs(v.x); }
        if (m.position.x > maxX) { m.position.x = maxX; v.x = -Math.abs(v.x); }
        if (m.position.y < 0.25) { m.position.y = 0.25; v.y = Math.abs(v.y); }
        if (m.position.y > 2.35) { m.position.y = 2.35; v.y = -Math.abs(v.y); }
        if (m.position.z < -1.0) { m.position.z = -1.0; v.z = Math.abs(v.z); }
        if (m.position.z > 1.0) { m.position.z = 1.0; v.z = -Math.abs(v.z); }
      });

      const P = getPressure();
      series.push({ time: t, value: P });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const P = getPressure();
      const padL = 36, padB = 26;
      ctx.strokeStyle = '#6da4c9';
      ctx.beginPath();
      ctx.moveTo(padL, 18); ctx.lineTo(padL, h - padB); ctx.lineTo(w - 18, h - padB);
      ctx.stroke();

      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const v = 1.0 + (i / 40) * 2.5;
        const p = (params.T / 300) * (2.2 / v);
        const x = padL + ((v - 1.0) / 2.5) * (w - padL - 28);
        const y = h - padB - Math.min(1, p / 6) * (h - padB - 28);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`P=${P.toFixed(2)} atm`, w - 92, 32);
      ctx.fillText(`V=${params.V.toFixed(1)} m³`, w - 92, h - 8);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const P = getPressure();
        const vRms = Math.sqrt((3 * 8.314 * params.T) / 0.028);
        return {
          time: t, series, range: [-6, 6],
          metrics: [
            { label: 'Pressure (P)', value: `${P.toFixed(2)} atm` },
            { label: 'Volume (V)', value: `${params.V.toFixed(1)} m³` },
            { label: 'Temp (T)', value: `${params.T} K` },
            { label: 'v_rms (N₂)', value: `${vRms.toFixed(0)} m/s` }
          ],
          meta: [['Lab', 'Ideal Gas 3D'], ['P', P.toFixed(2)]]
        };
      }
    };
  }
};
