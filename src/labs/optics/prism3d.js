import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const prism3dLab = {
  id: 'prism-3d',
  unit: 'Unit 3 · Optics',
  title: 'Prism Dispersion (3D)',
  apparatus: '3D triangular glass prism & spectrum',
  mode: '3D',
  description: 'White beam enters the 3D prism, refracts inside, and disperses into Red–Violet spectrum.',
  formulas: ['δ = (n - 1) A', 'n = sin((A + δ_m)/2) / sin(A/2)'],
  controls: [
    { id: 'A', label: 'Prism angle (A)', min: 30, max: 75, step: 1, value: 60, unit: '°', decimals: 0 },
    { id: 'n', label: 'Refractive index (n)', min: 1.35, max: 1.85, step: 0.01, value: 1.55, unit: '', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.2, 2.1, 6.4], [0.2, 1.25, 0]);
    const group = new THREE.Group();
    stage.scene.add(group);

    let params = { A: 60, n: 1.55 };
    let t = 0, series = [];

    function getDeviation() {
      return (params.n - 1) * params.A;
    }

    function rebuild() {
      group.clear();

      const base = 2.6;
      const height = 2.25;
      const depth = 1.5;
      const baseY = 0.25;
      const rayY = baseY + height * 0.48;

      const shape = new THREE.Shape();
      shape.moveTo(-base / 2, 0);
      shape.lineTo(base / 2, 0);
      shape.lineTo(0, height);
      shape.closePath();

      const prism = new THREE.Mesh(
        new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }),
        new THREE.MeshPhysicalMaterial({
          color: '#9ce6ff',
          transparent: true,
          opacity: 0.48,
          roughness: 0.08,
          clearcoat: 1.0,
          side: THREE.DoubleSide
        })
      );
      prism.position.set(0, baseY, -depth / 2);
      group.add(prism);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(prism.geometry),
        new THREE.LineBasicMaterial({ color: '#d8f4ff' })
      );
      edges.position.copy(prism.position);
      group.add(edges);

      const lblA = makeLabel3D(`A=${params.A}°`, '#ffd166', 0.58);
      lblA.position.set(0, baseY + height + 0.42, 0.2);
      group.add(lblA);

      // Left face & right face intersection at rayY
      const frac = (rayY - baseY) / height;
      const leftX = -base / 2 + (base / 2) * frac;
      const rightX = base / 2 - (base / 2) * frac;

      // Incoming white ray
      const inLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-4.4, rayY, 0),
          new THREE.Vector3(leftX, rayY, 0)
        ]),
        new THREE.LineBasicMaterial({ color: 0xffffff })
      );
      group.add(inLine);

      // Refracted & dispersed rays (Red -> Violet)
      const colors = [0xff4d4d, 0xff9f1c, 0xffe66d, 0x45d18b, 0x4ea8de, 0x9b5de5];
      const deltaRad = (getDeviation() * Math.PI) / 180;

      colors.forEach((col, i) => {
        const spread = (i - 2.5) * 0.075;
        const internalEnd = new THREE.Vector3(rightX, rayY - spread * 2.2, 0);

        const internalLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(leftX, rayY, 0),
            internalEnd
          ]),
          new THREE.LineBasicMaterial({ color: col })
        );
        group.add(internalLine);

        const ang = -deltaRad * 0.28 + spread;
        const exitEnd = new THREE.Vector3(
          rightX + Math.cos(ang) * 3.8,
          internalEnd.y + Math.sin(ang) * 3.8,
          0
        );

        const exitLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([internalEnd, exitEnd]),
          new THREE.LineBasicMaterial({ color: col })
        );
        group.add(exitLine);
      });
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
      rebuild();
    }

    function step(dt) {
      t += dt;
      series.push({ time: t, value: getDeviation() });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cx = w * 0.48;
      const baseY = h * 0.84;
      const pW = Math.min(130, w * 0.32);
      const pH = Math.min(115, h * 0.62);
      const rayY = baseY - pH * 0.48;

      const leftX = cx - pW * 0.26;
      const rightX = cx + pW * 0.26;

      // Prism triangle
      ctx.strokeStyle = '#69d5f5';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - pW / 2, baseY);
      ctx.lineTo(cx + pW / 2, baseY);
      ctx.lineTo(cx, baseY - pH);
      ctx.closePath();
      ctx.stroke();

      // White incident ray
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(16, rayY);
      ctx.lineTo(leftX, rayY);
      ctx.stroke();

      // Internal + dispersed rays
      const colors = ['#ff4d4d', '#ff9f1c', '#ffe66d', '#45d18b', '#4ea8de', '#9b5de5'];
      const delta = (getDeviation() * Math.PI) / 180;
      const remW = Math.max(40, w - rightX - 18);

      colors.forEach((c, i) => {
        const spread = (i - 2.5) * 0.08;
        const yExit = rayY - spread * 24;

        ctx.strokeStyle = c;
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(leftX, rayY);
        ctx.lineTo(rightX, yExit);
        const ang = -delta * 0.28 + spread;
        ctx.lineTo(rightX + Math.cos(ang) * remW, yExit + Math.sin(ang) * remW);
        ctx.stroke();
      });

      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 11px Arial';
      ctx.fillText(`A=${params.A}° · δ=${getDeviation().toFixed(1)}°`, 16, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const d = getDeviation();
        return {
          time: t, series, range: [-60, 60],
          metrics: [
            { label: 'Deviation (δ)', value: `${d.toFixed(1)}°` },
            { label: 'Prism Angle A', value: `${params.A}°` },
            { label: 'Index n', value: params.n.toFixed(2) },
            { label: 'Spectrum', value: 'R → V' }
          ],
          meta: [['Lab', 'Prism Dispersion 3D'], ['delta', d.toFixed(1)]]
        };
      }
    };
  }
};
