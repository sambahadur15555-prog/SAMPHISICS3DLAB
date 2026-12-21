import * as THREE from 'three';

export function makeLabel3D(text, color = '#ffffff', scale = 0.75) {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(10, 28, 45, 0.78)';
  ctx.beginPath();
  ctx.roundRect(8, 8, 144, 48, 10);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.font = 'bold 28px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 80, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(scale * 1.6, scale * 0.65, 1);
  sprite.renderOrder = 20;
  return sprite;
}

export function makeArrow3D(color, length, radius = 0.05) {
  const g = new THREE.Group();
  const len = Math.max(0.2, Math.abs(length));
  const dir = length >= 0 ? 1 : -1;
  const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.3 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len * 0.78, 14), mat);
  shaft.position.y = dir * len * 0.39;
  g.add(shaft);

  const head = new THREE.Mesh(new THREE.ConeGeometry(radius * 2.6, len * 0.28, 14), mat);
  head.position.y = dir * len * 0.9;
  if (dir < 0) head.rotation.z = Math.PI;
  g.add(head);
  return g;
}
