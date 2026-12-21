import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { computeOpticsGeometry, drawArrow2D, drawRaySegment2D } from '../../core/opticsRays.js';
import { makeArrow3D, makeLabel3D } from '../../core/label3d.js';

function createLensMesh(isConvex, thickness) {
  const geom = new THREE.SphereGeometry(1.35, 32, 24);
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#9ce6ff',
    metalness: 0.05,
    roughness: 0.08,
    transparent: true,
    opacity: 0.55,
    clearcoat: 1.0,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.scale.set(isConvex ? thickness : 0.25, 1.25, isConvex ? thickness : 1.25);
  return mesh;
}

export const lens3dLab = {
  id: 'lens-3d',
  unit: 'Unit 3 · Optics',
  title: 'Thin Lens (3D)',
  apparatus: '3D glass lens optical bench',
  mode: '3D',
  description: '3D & 2D lens ray diagram with A, B, F, 2F, A′, B′ labels and directional rays.',
  formulas: ['1/f = (n - 1)(1/R₁ - 1/R₂)', '1/f = 1/v - 1/u', 'm = v / u'],
  controls: [
    { id: 'type', label: 'Lens type (0=Convex, 1=Concave)', min: 0, max: 1, step: 1, value: 0, unit: '', decimals: 0 },
    { id: 'f', label: 'Focal length |f|', min: 1.0, max: 3.0, step: 0.1, value: 1.6, unit: ' m', decimals: 1 },
    { id: 'u', label: 'Object distance u', min: 0.8, max: 6.5, step: 0.1, value: 3.0, unit: ' m', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.4, 2.3, 9.2], [0, 1.0, 0]);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12.5, 0.1, 0.55),
      new THREE.MeshStandardMaterial({ color: '#5c768d', metalness: 0.65, roughness: 0.35 })
    );
    bench.position.set(0, -0.15, 0);
    stage.scene.add(bench);

    let group = null;
    let params = { type: 0, f: 1.6, u: 3.0 };
    let t = 4.6, series = [];

    function seedSeries() {
      series = [];
    }

    function rebuild() {
      if (group) stage.scene.remove(group);
      group = new THREE.Group();

      const { isPositive, vSigned, m } = computeOpticsGeometry({ isLens: true, ...params });
      const axisY = 0.2;
      const objH = 1.0;
      const objX = -params.u;

      const lens = createLensMesh(isPositive, 0.42);
      lens.position.set(0, axisY + 1.0, 0);
      group.add(lens);

      const objArrow = makeArrow3D('#ffd166', objH);
      objArrow.position.set(objX, axisY, 0);
      group.add(objArrow);

      const lblA = makeLabel3D('A', '#ffd166', 0.55);
      lblA.position.set(objX, axisY - 0.35, 0.25);
      const lblB = makeLabel3D('B', '#ffd166', 0.55);
      lblB.position.set(objX, axisY + objH + 0.35, 0.25);
      group.add(lblA, lblB);

      const lblF1 = makeLabel3D('F', '#69d5f5', 0.5);
      lblF1.position.set(-params.f, axisY - 0.35, 0.25);
      const lblF2 = makeLabel3D('F′', '#69d5f5', 0.5);
      lblF2.position.set(params.f, axisY - 0.35, 0.25);
      group.add(lblF1, lblF2);

      const pts = [new THREE.Vector3(objX, axisY + objH, 0), new THREE.Vector3(0, axisY + objH, 0)];
      if (Number.isFinite(vSigned) && Math.abs(vSigned) < 20) {
        const imgH = objH * m;
        const imgArrow = makeArrow3D(vSigned > 0 ? '#45d18b' : '#69d5f5', imgH);
        imgArrow.position.set(vSigned, axisY, 0);
        group.add(imgArrow);

        const lblBImg = makeLabel3D("B′", '#45d18b', 0.55);
        lblBImg.position.set(vSigned, axisY + imgH + (imgH >= 0 ? 0.35 : -0.35), 0.25);
        group.add(lblBImg);

        pts.push(new THREE.Vector3(vSigned, axisY + imgH, 0));
      }

      const ray = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: '#ff8a8a' })
      );
      group.add(ray);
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
      const { vSigned } = computeOpticsGeometry({ isLens: true, ...params });
      series.push({ time: t, value: Number.isFinite(vSigned) ? Math.max(-10, Math.min(10, vSigned)) : 0 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cy = h * 0.56;
      const opticX = w * 0.52;
      const { isPositive, vSigned, m } = computeOpticsGeometry({ isLens: true, ...params });
      const scale = Math.min(28, (w * 0.35) / Math.max(2.5, params.u));

      ctx.strokeStyle = '#6da4c9';
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(12, cy); ctx.lineTo(w - 12, cy); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#69d5f5';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(opticX, cy, isPositive ? 14 : 6, 62, 0, 0, Math.PI * 2);
      ctx.stroke();

      const fPx = params.f * scale;
      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('F', opticX - fPx - 4, cy + 15);
      ctx.fillText('2F', opticX - 2 * fPx - 8, cy + 15);
      ctx.fillText("F'", opticX + fPx - 4, cy + 15);
      ctx.fillText("2F'", opticX + 2 * fPx - 8, cy + 15);

      const objX = opticX - params.u * scale;
      const objH = 42;
      drawArrow2D(ctx, objX, cy, objH, '#ffd166', 'B');
      ctx.fillStyle = '#ffd166';
      ctx.fillText('A', objX - 4, cy + 15);

      if (Number.isFinite(vSigned) && Math.abs(vSigned) < 16) {
        const imgX = opticX + vSigned * scale;
        const imgH = objH * m;
        const col = vSigned > 0 ? '#45d18b' : '#69d5f5';
        drawArrow2D(ctx, imgX, cy, imgH, col, "B'");
        ctx.fillStyle = col;
        ctx.fillText("A'", imgX - 4, cy + 15);

        drawRaySegment2D(ctx, objX, cy - objH, opticX, cy - objH, '#ffd166');
        drawRaySegment2D(ctx, opticX, cy - objH, imgX, cy - imgH, '#ff7b7b');
        drawRaySegment2D(ctx, objX, cy - objH, imgX, cy - imgH, '#69d5f5');
      }
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const { isPositive, vSigned, m } = computeOpticsGeometry({ isLens: true, ...params });
        return {
          time: t, series, range: [-8, 8],
          metrics: [
            { label: 'Lens Type', value: isPositive ? 'Convex' : 'Concave' },
            { label: 'Image pos (v)', value: Number.isFinite(vSigned) ? `${vSigned.toFixed(2)} m` : '∞' },
            { label: 'Magnification', value: `${m.toFixed(2)}×` },
            { label: 'Nature', value: !Number.isFinite(vSigned) ? 'At ∞' : vSigned > 0 ? 'Real' : 'Virtual' }
          ],
          meta: [['Lab', 'Thin Lens 3D'], ['v', vSigned]]
        };
      }
    };
  }
};
