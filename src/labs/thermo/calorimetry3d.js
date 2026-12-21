import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const calorimetry3dLab = {
  id: 'calorimetry-3d',
  unit: 'Unit 2 · Heat & Thermodynamics',
  title: 'Calorimetry & Cooling (3D)',
  apparatus: '3D calorimeter, liquid & thermometer',
  mode: '3D',
  description: 'Track heat transfer (Q = mcΔT) and cooling curve in a 3D calorimeter with 2D level schematic.',
  formulas: ['Q = m c ΔT', 'dT/dt = -k (T - T_room)'],
  controls: [
    { id: 'T0', label: 'Initial temp (T₀)', min: 35, max: 100, step: 1, value: 85, unit: ' °C', decimals: 0 },
    { id: 'mass', label: 'Mass (m)', min: 0.2, max: 2.0, step: 0.1, value: 0.8, unit: ' kg', decimals: 1 },
    { id: 'k', label: 'Cooling rate (k)', min: 0.02, max: 0.25, step: 0.01, value: 0.08, unit: ' /s', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [2.8, 2.2, 4.8], [0, 0.95, 0]);

    const vessel = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.05, 1.65, 28, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: '#cfe8ff', transparent: true, opacity: 0.35, roughness: 0.1, side: THREE.DoubleSide
      })
    );
    vessel.position.set(0, 0.72, 0);
    stage.scene.add(vessel);

    const liquidMat = new THREE.MeshStandardMaterial({ color: '#ff6b4a', roughness: 0.25, metalness: 0.1 });
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 1.15, 28), liquidMat);
    liquid.position.set(0, 0.48, 0);
    stage.scene.add(liquid);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 2.2, 16),
      new THREE.MeshStandardMaterial({ color: '#eef7ff', transparent: true, opacity: 0.75 })
    );
    stem.position.set(0.25, 1.4, 0);
    stage.scene.add(stem);

    let lblTemp = makeLabel3D('85°C', '#ffd166', 0.56);
    lblTemp.position.set(0.25, 2.75, 0.2);
    stage.scene.add(lblTemp);

    let params = { T0: 85, mass: 0.8, k: 0.08 };
    const roomT = 25;
    let temp = 85, t = 0, series = [];

    function disposeSprite(sprite) {
      if (!sprite) return;
      stage.scene.remove(sprite);
      sprite.material?.map?.dispose();
      sprite.material?.dispose();
    }

    function syncTemp() {
      const ratio = Math.max(0, Math.min(1, (temp - roomT) / 75));
      liquidMat.color.setRGB(0.25 + ratio * 0.75, 0.45 + (1 - ratio) * 0.35, 0.95 - ratio * 0.65);

      disposeSprite(lblTemp);
      lblTemp = makeLabel3D(`${temp.toFixed(1)}°C`, '#ffd166', 0.56);
      lblTemp.position.set(0.25, 2.75, 0.2);
      stage.scene.add(lblTemp);
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      temp = params.T0;
      t = 0;
      series = [];
      syncTemp();
    }

    function step(dt) {
      t += dt;
      temp += -params.k * (temp - roomT) * dt;
      series.push({ time: t, value: temp - roomT });
      if (series.length > 500) series.shift();
      syncTemp();
    }

    function render2d(ctx, w, h) {
      const pad = 28;
      const ratio = Math.max(0, Math.min(1, (temp - roomT) / 75));
      ctx.strokeStyle = '#6da4c9'; ctx.lineWidth = 2;
      ctx.strokeRect(pad, 36, 56, h - 64);

      const fillH = Math.max(8, (h - 70) * ratio);
      ctx.fillStyle = '#ff7b54';
      ctx.fillRect(pad + 3, h - 31 - fillH, 50, fillH);

      ctx.fillStyle = '#d8f1ff'; ctx.font = 'bold 12px Arial';
      ctx.fillText(`T = ${temp.toFixed(1)} °C`, 104, 62);
      ctx.fillText(`T_room = ${roomT} °C`, 104, 88);
      ctx.fillText(`Q_lost = ${(params.mass * 4186 * Math.max(0, params.T0 - temp) / 1000).toFixed(1)} kJ`, 104, 114);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: () => { disposeSprite(lblTemp); stage.dispose(); },
      getTelemetry: () => ({
        time: t, series, range: [-20, 80],
        metrics: [
          { label: 'Temp (T)', value: `${temp.toFixed(1)} °C` },
          { label: 'ΔT from room', value: `${(temp - roomT).toFixed(1)} °C` },
          { label: 'Mass (m)', value: `${params.mass.toFixed(1)} kg` },
          { label: 'Rate k', value: `${params.k.toFixed(2)} /s` }
        ],
        meta: [['Lab', 'Calorimetry 3D'], ['T', temp.toFixed(1)]]
      })
    };
  }
};
