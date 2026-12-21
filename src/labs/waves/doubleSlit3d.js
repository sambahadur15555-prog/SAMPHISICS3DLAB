import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const doubleSlit3dLab = {
  id: 'double-slit-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: "Young's Double Slit (3D)",
  apparatus: 'Double-slit mask & interference screen',
  mode: '3D',
  description: 'Explore fringe spacing (β = λD/d) with 3D beams, 2D intensity profile, and live β telemetry.',
  formulas: ['β = λ D / d', 'y_n = n λ D / d'],
  controls: [
    { id: 'wl', label: 'Wavelength (λ)', min: 400, max: 700, step: 10, value: 550, unit: ' nm', decimals: 0 },
    { id: 'd', label: 'Slit spacing (d)', min: 0.2, max: 1.5, step: 0.05, value: 0.6, unit: ' mm', decimals: 2 },
    { id: 'D', label: 'Screen dist (D)', min: 0.5, max: 2.5, step: 0.1, value: 1.5, unit: ' m', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.2, 7.6], [0, 1.0, 0]);

    const mask = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.5, 1.4),
      new THREE.MeshStandardMaterial({ color: '#344653', metalness: 0.7, roughness: 0.35 })
    );
    mask.position.set(-2.0, 1.0, 0);
    stage.scene.add(mask);

    const screenMat = new THREE.MeshStandardMaterial({ color: '#132a3e', roughness: 0.6 });
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.7, 1.8), screenMat);
    screen.position.set(2.3, 1.0, 0);
    stage.scene.add(screen);

    const lblScreen = makeLabel3D('Fringes', '#ffd166', 0.52);
    lblScreen.position.set(2.3, 2.65, 0.2);
    stage.scene.add(lblScreen);

    const raysGroup = new THREE.Group();
    stage.scene.add(raysGroup);

    let params = { wl: 550, d: 0.6, D: 1.5 };
    let t = 0, series = [];

    function wlToColor(nm) {
      if (nm < 490) return 0x4ea8de;
      if (nm < 540) return 0x45d18b;
      if (nm < 590) return 0xffe66d;
      return 0xff5252;
    }

    function getBetaMM() {
      return (params.wl * 1e-6 * params.D * 1000) / params.d;
    }

    function rebuildRays() {
      raysGroup.clear();
      const col = wlToColor(params.wl);
      const slitGap = 0.25 + (params.d - 0.2) * 0.35;
      const s1 = new THREE.Vector3(-1.9, 1.0 + slitGap, 0);
      const s2 = new THREE.Vector3(-1.9, 1.0 - slitGap, 0);

      for (let k = -2; k <= 2; k++) {
        const yTarget = 1.0 + k * 0.45;
        const target = new THREE.Vector3(2.22, yTarget, 0);
        [s1, s2].forEach(src => {
          const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([src, target]),
            new THREE.LineBasicMaterial({ color: col })
          );
          raysGroup.add(line);
        });
      }
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuildRays();
    }

    function step(dt) {
      t += dt;
      const beta = getBetaMM();
      series.push({ time: t, value: beta * Math.cos(t * 2.0) });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const beta = getBetaMM();
      const col = '#' + wlToColor(params.wl).toString(16).padStart(6, '0');
      const pad = 24;
      const plotW = w - pad * 2;
      const cy = h * 0.56;

      ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const x = pad + u * plotW;
        const phase = ((u - 0.5) * 14) / Math.max(0.25, beta * 0.45);
        const inten = Math.pow(Math.cos(phase), 2);
        const y = cy - inten * (h * 0.36);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`β = ${beta.toFixed(2)} mm · λ = ${params.wl} nm`, pad, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        lblScreen.material?.map?.dispose();
        lblScreen.material?.dispose();
        stage.dispose();
      },
      getTelemetry: () => {
        const beta = getBetaMM();
        return {
          time: t, series, range: [-5, 5],
          metrics: [
            { label: 'Fringe β', value: `${beta.toFixed(2)} mm` },
            { label: 'Wavelength', value: `${params.wl} nm` },
            { label: 'Slit d', value: `${params.d.toFixed(2)} mm` },
            { label: 'Screen D', value: `${params.D.toFixed(1)} m` }
          ],
          meta: [['Lab', 'Double Slit 3D'], ['beta_mm', beta.toFixed(2)]]
        };
      }
    };
  }
};
