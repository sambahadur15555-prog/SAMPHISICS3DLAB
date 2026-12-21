import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const dcCircuit3dLab = {
  id: 'dc-circuit-3d',
  unit: 'Unit 4 · Electricity',
  title: "DC Circuit & Ohm's Law (3D)",
  apparatus: '3D battery loop, resistor & moving charges',
  mode: '3D',
  description: 'Observe current (I = V/R), power dissipation, and electron drift in a 3D loop with 2D schematic.',
  formulas: ['I = V / R', 'P = V I = I² R'],
  controls: [
    { id: 'V', label: 'EMF / Voltage (V)', min: 1, max: 24, step: 1, value: 12, unit: ' V', decimals: 0 },
    { id: 'R', label: 'Resistance (R)', min: 2, max: 50, step: 1, value: 12, unit: ' Ω', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.4, 3.2, 7.2], [0, 0.9, 0]);

    const loopPts = [
      new THREE.Vector3(-2.4, 0.2, 0),
      new THREE.Vector3(2.4, 0.2, 0),
      new THREE.Vector3(2.4, 2.0, 0),
      new THREE.Vector3(-2.4, 2.0, 0)
    ];
    const curve = new THREE.CatmullRomCurve3(loopPts, true, 'catmullrom', 0.04);

    const wire = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 100, 0.045, 10, true),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.8, roughness: 0.25 })
    );
    stage.scene.add(wire);

    const resistor = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.42, 0.42),
      new THREE.MeshStandardMaterial({ color: '#d9534f', roughness: 0.45 })
    );
    resistor.position.set(0, 2.0, 0);
    stage.scene.add(resistor);

    const lblR = makeLabel3D('R', '#ff8a8a', 0.52);
    lblR.position.set(0, 2.62, 0.2);
    const lblV = makeLabel3D('V (DC)', '#ffd166', 0.55);
    lblV.position.set(-2.9, 1.1, 0.2);
    stage.scene.add(lblR, lblV);

    const carriers = [];
    const cMat = new THREE.MeshBasicMaterial({ color: '#69d5f5' });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), cMat);
      stage.scene.add(m);
      carriers.push(m);
    }

    let params = { V: 12, R: 12 };
    let t = 0, phase = 0, series = [];

    function getCurrent() {
      return params.V / Math.max(0.1, params.R);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      phase = 0;
      series = [];
      carriers.forEach((m, i) => m.position.copy(curve.getPointAt(i / carriers.length)));
    }

    function step(dt) {
      t += dt;
      const I = getCurrent();
      phase = (phase + dt * Math.min(2.5, I * 0.22)) % 1;
      carriers.forEach((m, i) => {
        m.position.copy(curve.getPointAt((i / carriers.length + phase) % 1));
      });
      series.push({ time: t, value: I });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const I = getCurrent();
      const x0 = 36, x1 = w - 36, y0 = h - 28, y1 = 36;

      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.4;
      ctx.strokeRect(x0, y1, x1 - x0, y0 - y1);

      ctx.fillStyle = '#d9534f';
      ctx.fillRect((x0 + x1) / 2 - 28, y1 - 8, 56, 16);

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`V=${params.V}V · R=${params.R}Ω · I=${I.toFixed(2)}A`, x0, 20);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const I = getCurrent();
        const P = params.V * I;
        return {
          time: t, series, range: [-2, 14],
          metrics: [
            { label: 'Current (I)', value: `${I.toFixed(2)} A` },
            { label: 'Power (P)', value: `${P.toFixed(1)} W` },
            { label: 'Voltage (V)', value: `${params.V} V` },
            { label: 'Resistance', value: `${params.R} Ω` }
          ],
          meta: [['Lab', 'DC Circuit 3D'], ['I_A', I.toFixed(2)]]
        };
      }
    };
  }
};
