import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const doppler3dLab = {
  id: 'doppler-3d',
  unit: 'Unit 5 · Waves & Modern Physics',
  title: 'Doppler Effect (3D)',
  apparatus: 'Moving wave source & expanding wavefronts',
  mode: '3D',
  description: 'Visualize wavefront compression ahead of a moving source and apparent frequency f′.',
  formulas: ["f' = f (v / (v - v_s))", 'λ_front = (v - v_s) / f'],
  controls: [
    { id: 'f0', label: 'Source freq (f₀)', min: 200, max: 900, step: 20, value: 440, unit: ' Hz', decimals: 0 },
    { id: 'vs', label: 'Source speed (v_s)', min: -180, max: 260, step: 10, value: 120, unit: ' m/s', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.5, 7.6], [0, 1.0, 0]);

    const source = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 14),
      new THREE.MeshStandardMaterial({ color: '#ffd166', roughness: 0.25 })
    );
    source.position.set(0, 1.0, 0);
    stage.scene.add(source);

    const rings = [];
    for (let i = 0; i < 6; i++) {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(0.5 + i * 0.45, 0.016, 10, 48),
        new THREE.MeshBasicMaterial({ color: '#69d5f5' })
      );
      r.position.set(0, 1.0, 0);
      stage.scene.add(r);
      rings.push(r);
    }

    const lblSrc = makeLabel3D('Source', '#ffd166', 0.48);
    lblSrc.position.set(0, 1.85, 0.2);
    stage.scene.add(lblSrc);

    let params = { f0: 440, vs: 120 };
    const vSound = 343;
    let t = 0, phase = 0, series = [];

    function getApparentFreq() {
      const denom = Math.max(40, vSound - params.vs);
      return params.f0 * (vSound / denom);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      phase = 0;
      series = [];
    }

    function step(dt) {
      t += dt;
      phase += dt * 1.4;
      const shift = (params.vs / vSound) * 0.55;
      source.position.x = Math.sin(t * 1.2) * 1.4;
      rings.forEach((r, i) => {
        const age = (phase + i * 0.22) % 1.4;
        const rad = 0.25 + age * 2.1;
        r.scale.setScalar(rad);
        r.position.x = source.position.x + age * shift * 2.0;
      });
      const fApp = getApparentFreq();
      series.push({ time: t, value: fApp - params.f0 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const fApp = getApparentFreq();
      const cy = h * 0.55;
      const shift = (params.vs / vSound) * 16;

      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 1.6;
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(w * 0.5 + i * shift * 0.35, cy, i * 18, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(w * 0.5, cy, 6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`f₀ = ${params.f0} Hz · f' = ${fApp.toFixed(0)} Hz`, 14, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView,
      dispose: () => {
        lblSrc.material?.map?.dispose();
        lblSrc.material?.dispose();
        stage.dispose();
      },
      getTelemetry: () => {
        const fApp = getApparentFreq();
        return {
          time: t, series, range: [-400, 500],
          metrics: [
            { label: "Freq f'", value: `${fApp.toFixed(0)} Hz` },
            { label: 'Shift Δf', value: `${(fApp - params.f0).toFixed(0)} Hz` },
            { label: 'Source v_s', value: `${params.vs} m/s` },
            { label: 'Base f₀', value: `${params.f0} Hz` }
          ],
          meta: [['Lab', 'Doppler Effect 3D'], ['f_prime', fApp.toFixed(0)]]
        };
      }
    };
  }
};
