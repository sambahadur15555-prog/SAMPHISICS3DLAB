import * as THREE from 'three';

export function computeOpticsGeometry({ isLens, type, f, u, objH = 1.0 }) {
  const isPositive = Math.round(type) === 0;
  const fSigned = isLens ? (isPositive ? f : -f) : (isPositive ? -f : f);

  const denom = isLens ? (1 / fSigned) + (1 / -u) : (1 / fSigned) - (1 / -u);
  const vSigned = Math.abs(denom) > 1e-4 ? 1 / denom : Infinity;
  const m = Number.isFinite(vSigned) ? (isLens ? vSigned / -u : -vSigned / -u) : 0;
  const imgH = Number.isFinite(vSigned) ? objH * m : 0;

  return { isPositive, fSigned, vSigned, m, imgH };
}

export function buildMirrorRays3D({ mirrorX, axisY, f, u, objH, vSigned, imgH }) {
  const objTop = new THREE.Vector3(mirrorX - u, axisY + objH, 0);
  const focusPt = new THREE.Vector3(mirrorX - f, axisY, 0);
  const centerPt = new THREE.Vector3(mirrorX - 2 * f, axisY, 0);

  const clampedV = Number.isFinite(vSigned) ? Math.max(-12, Math.min(12, vSigned)) : -10;
  const clampedImgH = Number.isFinite(imgH) ? Math.max(-2.6, Math.min(2.6, imgH)) : -objH;
  const imgTop = new THREE.Vector3(mirrorX + clampedV, axisY + clampedImgH, 0);

  // 1. Parallel -> Mirror -> through F -> B'
  const r1Hit = new THREE.Vector3(mirrorX, axisY + objH, 0);
  const r1End = Number.isFinite(vSigned)
    ? imgTop.clone()
    : focusPt.clone().add(focusPt.clone().sub(r1Hit).normalize().multiplyScalar(8));

  // 2. Through F -> Mirror -> parallel back through B'
  const dirF = r1Hit.clone().sub(focusPt);
  const tHit = (mirrorX - focusPt.x) / (dirF.x || 1e-4);
  const r2Hit = new THREE.Vector3(mirrorX, axisY + dirF.y * tHit, 0);
  const r2End = Number.isFinite(vSigned)
    ? imgTop.clone()
    : new THREE.Vector3(mirrorX - 8, r2Hit.y, 0);

  // 3. Through C (2F) -> Mirror -> back through B'
  const dirC = objTop.clone().sub(centerPt);
  const tC = (mirrorX - centerPt.x) / (dirC.x || 1e-4);
  const r3Hit = new THREE.Vector3(mirrorX, axisY + dirC.y * tC, 0);
  const r3End = Number.isFinite(vSigned) ? imgTop.clone() : centerPt.clone();

  const segments = [
    [objTop, r1Hit, 0xffd166],
    [r1Hit, r1End, 0xff7b7b],
    [objTop, r2Hit, 0x69d5f5],
    [r2Hit, r2End, 0x45d18b],
    [objTop, r3Hit, 0xffb36b],
    [r3Hit, r3End, 0xff85c0]
  ];

  const group = new THREE.Group();
  segments.forEach(([a, b, color]) => {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([a, b]),
      new THREE.LineBasicMaterial({ color })
    );
    group.add(line);

    const dir = b.clone().sub(a);
    const len = dir.length();
    if (len > 0.25) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.06, 0.18, 10),
        new THREE.MeshBasicMaterial({ color })
      );
      cone.position.copy(a.clone().lerp(b, 0.58));
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      group.add(cone);
    }
  });

  return { group, focusPt, centerPt, imgTop };
}

export function drawArrow2D(ctx, x, y, h, color, label = '') {
  const dir = h >= 0 ? -1 : 1;
  const len = Math.max(14, Math.min(68, Math.abs(h)));
  const tipY = y + dir * len;

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, tipY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, tipY);
  ctx.lineTo(x - 5.5, tipY - dir * 9);
  ctx.lineTo(x + 5.5, tipY - dir * 9);
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = 'bold 11px Arial';
    ctx.fillText(label, x - 6, tipY + (dir < 0 ? -4 : 14));
  }
}

export function drawRaySegment2D(ctx, x1, y1, x2, y2, color) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const ang = Math.atan2(y2 - y1, x2 - x1);
  const mx = (x1 + x2) * 0.5;
  const my = (y1 + y2) * 0.5;
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.lineTo(mx - 7 * Math.cos(ang - 0.45), my - 7 * Math.sin(ang - 0.45));
  ctx.lineTo(mx - 7 * Math.cos(ang + 0.45), my - 7 * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
}
