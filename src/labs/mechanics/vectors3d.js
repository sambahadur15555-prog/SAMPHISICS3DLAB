import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

function makeVectorShaft(origin, vec, color) {
  const g = new THREE.Group();
  const len = Math.max(0.05, vec.length());
  const dir = vec.clone().normalize();

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, len * 0.82, 14),
    new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.3 })
  );
  shaft.position.copy(origin).addScaledVector(dir, len * 0.41);
  shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  g.add(shaft);

  const head = new THREE.Mesh(
    new THREE.ConeGeometry(0.15, len * 0.24, 14),
    new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.3 })
  );
  head.position.copy(origin).addScaledVector(dir, len * 0.92);
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  g.add(head);

  return g;
}

export const vectors3dLab = {
  id: 'vectors-3d',
  unit: 'Unit 1 · Mechanics',
  title: '3D Vector Addition',
  apparatus: '3D coordinate vector rig',
  mode: '3D',
  description: 'Parallelogram & triangle law of vectors in 3D with A, B, R labels, 2D view, and live |R| plot.',
  formulas: ['R = √(A² + B² + 2AB cos θ)', 'tan α = (B sin θ) / (A + B cos θ)'],
  controls: [
    { id: 'A', label: 'Magnitude |A|', min: 1, max: 5, step: 0.1, value: 3.2, unit: ' N', decimals: 1 },
    { id: 'B', label: 'Magnitude |B|', min: 1, max: 5, step: 0.1, value: 2.4, unit: ' N', decimals: 1 },
    { id: 'deg', label: 'Angle (θ)', min: 0, max: 180, step: 1, value: 60, unit: '°', decimals: 0 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [4.5, 4.2, 8.2], [1.6, 0.9, 0]);
    let group = null;
    let params = { A: 3.2, B: 2.4, deg: 60 };
    let t = 4.6, series = [];

    function computeR() {
      const rad = (params.deg * Math.PI) / 180;
      const vecA = new THREE.Vector3(params.A, 0, 0);
      const vecB = new THREE.Vector3(params.B * Math.cos(rad), params.B * Math.sin(rad), 0);
      const vecR = vecA.clone().add(vecB);
      return { vecA, vecB, vecR, magR: vecR.length() };
    }

    function seedSeries() {
      series = [];
    }

    function rebuild() {
      if (group) stage.scene.remove(group);
      group = new THREE.Group();
      const origin = new THREE.Vector3(0, 0.1, 0);
      const { vecA, vecB, vecR } = computeR();

      group.add(makeVectorShaft(origin, vecA, 0xffd166));
      group.add(makeVectorShaft(origin, vecB, 0x69d5f5));
      group.add(makeVectorShaft(origin, vecR, 0x45d18b));

      const ghost1 = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          origin.clone().add(vecA),
          origin.clone().add(vecR)
        ]),
        new THREE.LineBasicMaterial({ color: 0x69d5f5 })
      );
      const ghost2 = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          origin.clone().add(vecB),
          origin.clone().add(vecR)
        ]),
        new THREE.LineBasicMaterial({ color: 0xffd166 })
      );
      group.add(ghost1, ghost2);

      const lblA = makeLabel3D('A', '#ffd166', 0.55);
      lblA.position.copy(origin).add(vecA.clone().multiplyScalar(0.55)).add(new THREE.Vector3(0, -0.35, 0.2));

      const lblB = makeLabel3D('B', '#69d5f5', 0.55);
      lblB.position.copy(origin).add(vecB.clone().multiplyScalar(0.6)).add(new THREE.Vector3(-0.35, 0.35, 0.2));

      const lblR = makeLabel3D('R = A+B', '#45d18b', 0.68);
      lblR.position.copy(origin).add(vecR).add(new THREE.Vector3(0.45, 0.45, 0.2));

      group.add(lblA, lblB, lblR);
      stage.scene.add(group);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      rebuild();
      seedSeries();
    }

    function step(dt) {
      t += dt;
      const { magR } = computeR();
      series.push({ time: t, value: magR + 0.15 * Math.sin(t * 2.5) });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const ox = 46, oy = h - 34;
      const scale = Math.min(28, (w - 130) / 8);
      const { vecA, vecB, vecR } = computeR();

      const ax = ox + vecA.x * scale, ay = oy - vecA.y * scale;
      const bx = ox + vecB.x * scale, by = oy - vecB.y * scale;
      const rx = ox + vecR.x * scale, ry = oy - vecR.y * scale;

      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ax, ay); ctx.stroke();

      ctx.strokeStyle = '#69d5f5';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke();

      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(rx, ry); ctx.stroke();

      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#9fc5e0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(rx, ry); ctx.moveTo(bx, by); ctx.lineTo(rx, ry); ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 12px Arial';
      ctx.fillStyle = '#ffd166'; ctx.fillText('A', ax + 4, ay + 14);
      ctx.fillStyle = '#69d5f5'; ctx.fillText('B', bx - 16, by - 6);
      ctx.fillStyle = '#45d18b'; ctx.fillText('R', rx + 6, ry - 6);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const { magR } = computeR();
        return {
          time: t, series, range: [0, 10],
          metrics: [
            { label: '|A|', value: `${params.A.toFixed(1)} N` },
            { label: '|B|', value: `${params.B.toFixed(1)} N` },
            { label: 'Resultant |R|', value: `${magR.toFixed(2)} N` },
            { label: 'Angle θ', value: `${params.deg}°` }
          ],
          meta: [['Lab', '3D Vector Addition'], ['|R|', magR.toFixed(2)]]
        };
      }
    };
  }
};
