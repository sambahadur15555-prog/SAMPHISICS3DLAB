import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import {
  computeOpticsGeometry,
  buildMirrorRays3D,
  drawArrow2D,
  drawRaySegment2D
} from '../../core/opticsRays.js';

function createCurvedShell(radiusOfCurvature, isConcave) {
  const R = Math.max(1.4, radiusOfCurvature);
  const maxAngle = 0.52;
  const geom = new THREE.PlaneGeometry(maxAngle * R, 2.1, 28, 18);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / R;
    const y = pos.getY(i);
    const sag = R * (1 - Math.cos(u));
    const x = isConcave ? sag : -sag;
    const z = R * Math.sin(u);
    pos.setXYZ(i, x, y, z);
  }
  geom.computeVertexNormals();
  return geom;
}

function makeArrow(color, height) {
  const g = new THREE.Group();
  const h = Math.max(0.15, Math.abs(height));
  const sign = height >= 0 ? 1 : -1;
  const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.3 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, h * 0.78, 16), mat);
  shaft.position.y = sign * h * 0.39;
  g.add(shaft);

  const head = new THREE.Mesh(new THREE.ConeGeometry(0.15, h * 0.28, 16), mat);
  head.position.y = sign * h * 0.9;
  if (sign < 0) head.rotation.z = Math.PI;
  g.add(head);
  return g;
}

export const mirror3dLab = {
  id: 'mirror-3d',
  unit: 'Unit 3 · Optics',
  title: 'Curved Mirror (3D)',
  apparatus: '3D silvered spherical mirror bench',
  mode: '3D',
  description: '3D & 2D ray diagram: parallel → F, through F → parallel, and through 2F/C.',
  formulas: ['1/f = 1/v + 1/u', 'f = R / 2', 'm = -v / u'],
  controls: [
    { id: 'type', label: 'Mirror type (0=Concave, 1=Convex)', min: 0, max: 1, step: 1, value: 0, unit: '', decimals: 0 },
    { id: 'f', label: 'Focal length |f|', min: 1.0, max: 3.0, step: 0.1, value: 1.6, unit: ' m', decimals: 1 },
    { id: 'u', label: 'Object distance u', min: 0.8, max: 6.5, step: 0.1, value: 3.2, unit: ' m', decimals: 1 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.4, 2.5, 9.4], [-1.0, 1.0, 0]);

    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.1, 0.55),
      new THREE.MeshStandardMaterial({ color: '#5c768d', metalness: 0.65, roughness: 0.35 })
    );
    rail.position.set(-1.0, -0.15, 0);
    stage.scene.add(rail);

    let mirrorGroup = null, objMesh = null, imgMesh = null, raysGroup = null;
    let params = { type: 0, f: 1.6, u: 3.2 };
    let t = 0, series = [];

    function seedSeries() {
      series = [];
    }

    function rebuild() {
      [mirrorGroup, objMesh, imgMesh, raysGroup].forEach(m => m && stage.scene.remove(m));

      const { isPositive, vSigned, m, imgH } = computeOpticsGeometry({ isLens: false, ...params });
      const mirrorX = 3.2;
      const axisY = 1.15;

      mirrorGroup = new THREE.Group();
      mirrorGroup.position.set(mirrorX, axisY, 0);

      const silverMat = new THREE.MeshPhysicalMaterial({
        color: '#f3f9ff', metalness: 0.92, roughness: 0.08, clearcoat: 1.0, side: THREE.DoubleSide
      });
      const backMat = new THREE.MeshStandardMaterial({
        color: '#2c4c6b', metalness: 0.4, roughness: 0.55, side: THREE.DoubleSide
      });

      const frontShell = new THREE.Mesh(createCurvedShell(params.f * 2, isPositive), silverMat);
      const backShell = new THREE.Mesh(createCurvedShell(params.f * 2, isPositive), backMat);
      backShell.position.x = isPositive ? 0.08 : -0.08;
      mirrorGroup.add(frontShell, backShell);
      stage.scene.add(mirrorGroup);

      const objH = 1.0;
      const objX = mirrorX - params.u;
      objMesh = makeArrow('#ffd166', objH);
      objMesh.position.set(objX, 0.2, 0);
      stage.scene.add(objMesh);

      if (Number.isFinite(vSigned) && Math.abs(vSigned) < 20) {
        imgMesh = makeArrow(vSigned < 0 ? '#45d18b' : '#69d5f5', objH * m);
        imgMesh.position.set(mirrorX + vSigned, 0.2, 0);
        stage.scene.add(imgMesh);
      }

      const built = buildMirrorRays3D({
        mirrorX, axisY: 0.2, f: params.f, u: params.u, objH, vSigned, imgH: objH * m
      });
      raysGroup = built.group;
      stage.scene.add(raysGroup);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      rebuild();
      seedSeries();
    }

    function step(dt) {
      t += dt;
      const { vSigned } = computeOpticsGeometry({ isLens: false, ...params });
      series.push({ time: t, value: Number.isFinite(vSigned) ? Math.max(-10, Math.min(10, vSigned)) : 0 });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const cy = h * 0.56;
      const { isPositive, vSigned, m } = computeOpticsGeometry({ isLens: false, ...params });
      const opticX = w * 0.78;
      const scale = Math.min(30, (w * 0.34) / Math.max(2.5, params.u));

      // Principal axis
      ctx.strokeStyle = '#6da4c9';
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(12, cy); ctx.lineTo(w - 12, cy); ctx.stroke();
      ctx.setLineDash([]);

      // Curved mirror
      ctx.strokeStyle = '#f3f9ff';
      ctx.lineWidth = 3;
      const curve = isPositive ? -18 : 18;
      ctx.beginPath();
      ctx.moveTo(opticX + curve, cy - 66);
      ctx.quadraticCurveTo(opticX, cy, opticX + curve, cy + 66);
      ctx.stroke();

      const fPx = params.f * scale;
      const fx = opticX - fPx;
      const cx2 = opticX - 2 * fPx;
      ctx.fillStyle = '#d8f1ff';
      ctx.font = 'bold 11px Arial';
      ctx.fillText('F', fx - 4, cy + 15);
      ctx.fillText('2F', cx2 - 8, cy + 15);

      const objX = opticX - params.u * scale;
      const objH = 42;
      drawArrow2D(ctx, objX, cy, objH, '#ffd166', 'B');
      ctx.fillStyle = '#ffd166';
      ctx.fillText('A', objX - 4, cy + 15);

      if (Number.isFinite(vSigned) && Math.abs(vSigned) < 16) {
        const imgX = opticX + vSigned * scale;
        const imgH = objH * m;
        const col = vSigned < 0 ? '#45d18b' : '#69d5f5';
        drawArrow2D(ctx, imgX, cy, imgH, col, "B'");

        // Parallel -> F -> B'
        drawRaySegment2D(ctx, objX, cy - objH, opticX, cy - objH, '#ffd166');
        drawRaySegment2D(ctx, opticX, cy - objH, imgX, cy - imgH, '#ff7b7b');

        // Through F -> parallel -> B'
        const tF = (opticX - fx) / ((objX - fx) || 1e-4);
        const yF = cy - objH * tF;
        drawRaySegment2D(ctx, objX, cy - objH, opticX, yF, '#69d5f5');
        drawRaySegment2D(ctx, opticX, yF, imgX, cy - imgH, '#45d18b');
      }
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: stage.dispose,
      getTelemetry: () => {
        const { isPositive, vSigned, m } = computeOpticsGeometry({ isLens: false, ...params });
        return {
          time: t, series, range: [-8, 8],
          metrics: [
            { label: 'Mirror Type', value: isPositive ? 'Concave' : 'Convex' },
            { label: 'Image pos (v)', value: Number.isFinite(vSigned) ? `${vSigned.toFixed(2)} m` : '∞' },
            { label: 'Magnification', value: `${m.toFixed(2)}×` },
            { label: 'Nature', value: !Number.isFinite(vSigned) ? 'At ∞' : vSigned < 0 ? 'Real' : 'Virtual' }
          ],
          meta: [['Lab', 'Curved Mirror 3D'], ['v', vSigned]]
        };
      }
    };
  }
};
