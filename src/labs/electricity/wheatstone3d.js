import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const wheatstone3dLab = {
  id: 'wheatstone-3d',
  unit: 'Unit 4 · Electricity',
  title: 'Wheatstone Bridge (3D)',
  apparatus: '3D 4-arm resistor bridge & galvanometer',
  mode: '3D',
  description: 'Balance the bridge (P/Q = R/X) to zero galvanometer deflection with 2D bridge schematic.',
  formulas: ['P / Q = R / X', 'I_g = 0 at balance'],
  controls: [
    { id: 'P', label: 'Arm P', min: 1, max: 20, step: 1, value: 6, unit: ' Ω', decimals: 0 },
    { id: 'Q', label: 'Arm Q', min: 1, max: 20, step: 1, value: 12, unit: ' Ω', decimals: 0 },
    { id: 'R', label: 'Known R', min: 1, max: 20, step: 1, value: 5, unit: ' Ω', decimals: 0 },
    { id: 'X', label: 'Unknown X', min: 1, max: 20, step: 1, value: 10, unit: ' Ω', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.5, 6.8], [0, 0.9, 0]);
    const group = new THREE.Group();
    stage.scene.add(group);

    let params = { P: 6, Q: 12, R: 5, X: 10 };
    let t = 0, series = [];

    function getImbalance() {
      return params.P * params.X - params.Q * params.R;
    }

    function rebuild() {
      group.clear();
      const top = new THREE.Vector3(0, 2.1, 0);
      const bot = new THREE.Vector3(0, 0.15, 0);
      const left = new THREE.Vector3(-1.8, 1.12, 0);
      const right = new THREE.Vector3(1.8, 1.12, 0);

      const arms = [
        [top, left, 0xffd166],
        [top, right, 0x69d5f5],
        [left, bot, 0x45d18b],
        [right, bot, 0xff9d2e],
        [left, right, Math.abs(getImbalance()) < 0.01 ? 0x90ee90 : 0xff5252]
      ];

      arms.forEach(([a, b, col]) => {
        group.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([a, b]),
            new THREE.LineBasicMaterial({ color: col })
          )
        );
      });

      const lblG = makeLabel3D(Math.abs(getImbalance()) < 0.01 ? 'G = 0 (Balanced)' : 'G ≠ 0', '#ffd166', 0.56);
      lblG.position.set(0, 1.55, 0.2);
      group.add(lblG);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuild();
    }

    function step(dt) {
      t += dt;
      series.push({ time: t, value: getImbalance() });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cx = w * 0.5, cy = h * 0.52;
      const rx = Math.min(82, w * 0.28), ry = Math.min(44, h * 0.34);
      const balanced = Math.abs(getImbalance()) < 0.01;

      ctx.strokeStyle = '#69d5f5'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry); ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry); ctx.lineTo(cx - rx, cy);
      ctx.closePath(); ctx.stroke();

      ctx.strokeStyle = balanced ? '#45d18b' : '#ff5252';
      ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.lineTo(cx + rx, cy); ctx.stroke();

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(balanced ? 'Balanced (I_g = 0)' : `Imbalance = ${getImbalance()}`, 14, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const imb = getImbalance();
        const xCalc = (params.Q * params.R) / params.P;
        return {
          time: t, series, range: [-120, 120],
          metrics: [
            { label: 'Bridge', value: Math.abs(imb) < 0.01 ? 'Balanced' : 'Unbalanced' },
            { label: 'Calc X', value: `${xCalc.toFixed(1)} Ω` },
            { label: 'P / Q', value: `${(params.P / params.Q).toFixed(2)}` },
            { label: 'R / X', value: `${(params.R / params.X).toFixed(2)}` }
          ],
          meta: [['Lab', 'Wheatstone Bridge 3D'], ['Imbalance', imb]]
        };
      }
    };
  }
};
