import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const refraction3dLab = {
  id: 'refraction-tir-3d',
  unit: 'Unit 3 · Optics',
  title: 'Refraction & TIR (3D)',
  apparatus: '3D glass block & laser beam',
  mode: '3D',
  description: 'Observe Snell’s law (n₁ sin θ₁ = n₂ sin θ₂) and Total Internal Reflection in 3D & 2D.',
  formulas: ['n₁ sin θ₁ = n₂ sin θ₂', 'sin θ_c = n₂ / n₁'],
  controls: [
    { id: 'theta1', label: 'Incident angle (θ₁)', min: 5, max: 80, step: 1, value: 35, unit: '°', decimals: 0 },
    { id: 'n1', label: 'Medium 1 index (n₁)', min: 1.0, max: 2.2, step: 0.05, value: 1.5, unit: '', decimals: 2 },
    { id: 'n2', label: 'Medium 2 index (n₂)', min: 1.0, max: 2.2, step: 0.05, value: 1.0, unit: '', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.2, 6.6], [0, 1.1, 0]);
    const group = new THREE.Group();
    stage.scene.add(group);

    const block = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.6, 1.8),
      new THREE.MeshPhysicalMaterial({
        color: '#69d5f5',
        transparent: true,
        opacity: 0.35,
        roughness: 0.08,
        clearcoat: 1.0
      })
    );
    block.position.set(0, 0.55, 0);
    stage.scene.add(block);

    const lblMed = makeLabel3D('Boundary', '#ffd166', 0.52);
    lblMed.position.set(2.1, 1.65, 0.2);
    stage.scene.add(lblMed);

    let params = { theta1: 35, n1: 1.5, n2: 1.0 };
    let t = 0, series = [];

    function calcRay() {
      const rad1 = (params.theta1 * Math.PI) / 180;
      const sin2 = (params.n1 / params.n2) * Math.sin(rad1);
      const isTIR = sin2 > 1;
      const rad2 = isTIR ? rad1 : Math.asin(sin2);
      const critDeg = params.n1 > params.n2 ? (Math.asin(params.n2 / params.n1) * 180) / Math.PI : null;
      return { rad1, rad2, isTIR, critDeg };
    }

    function rebuild() {
      group.clear();
      const { rad1, rad2, isTIR } = calcRay();
      const boundaryY = 1.35;

      const incStart = new THREE.Vector3(-Math.sin(rad1) * 2.8, boundaryY - Math.cos(rad1) * 2.8, 0);
      const hitPt = new THREE.Vector3(0, boundaryY, 0);
      const outEnd = isTIR
        ? new THREE.Vector3(Math.sin(rad1) * 2.8, boundaryY - Math.cos(rad1) * 2.8, 0)
        : new THREE.Vector3(Math.sin(rad2) * 2.8, boundaryY + Math.cos(rad2) * 2.8, 0);

      group.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([incStart, hitPt]),
          new THREE.LineBasicMaterial({ color: 0xffd166 })
        )
      );
      group.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([hitPt, outEnd]),
          new THREE.LineBasicMaterial({ color: isTIR ? 0xff5252 : 0x45d18b })
        )
      );
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuild();
    }

    function step(dt) {
      t += dt;
      const { rad2, isTIR } = calcRay();
      const deg2 = isTIR ? -params.theta1 : (rad2 * 180) / Math.PI;
      series.push({ time: t, value: deg2 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const { rad1, rad2, isTIR } = calcRay();
      const cx = w * 0.5, cy = h * 0.52;

      ctx.strokeStyle = '#69d5f5';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(18, cy); ctx.lineTo(w - 18, cy); ctx.stroke();

      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#7c99b0';
      ctx.beginPath(); ctx.moveTo(cx, 14); ctx.lineTo(cx, h - 14); ctx.stroke();
      ctx.setLineDash([]);

      const len = Math.min(cx, cy) - 24;
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - Math.sin(rad1) * len, cy + Math.cos(rad1) * len);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.strokeStyle = isTIR ? '#ff5252' : '#45d18b';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      if (isTIR) {
        ctx.lineTo(cx + Math.sin(rad1) * len, cy + Math.cos(rad1) * len);
      } else {
        ctx.lineTo(cx + Math.sin(rad2) * len, cy - Math.cos(rad2) * len);
      }
      ctx.stroke();

      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText(isTIR ? 'TIR Active!' : `θ₂ = ${((rad2 * 180) / Math.PI).toFixed(1)}°`, 16, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const { rad2, isTIR, critDeg } = calcRay();
        return {
          time: t, series, range: [-90, 90],
          metrics: [
            { label: 'State', value: isTIR ? 'TIR' : 'Refracted' },
            { label: 'Angle θ₂', value: isTIR ? 'Reflected' : `${((rad2 * 180) / Math.PI).toFixed(1)}°` },
            { label: 'Critical θc', value: critDeg ? `${critDeg.toFixed(1)}°` : 'N/A' },
            { label: 'n₁ / n₂', value: `${(params.n1 / params.n2).toFixed(2)}` }
          ],
          meta: [['Lab', 'Refraction & TIR 3D'], ['TIR', isTIR]]
        };
      }
    };
  }
};
