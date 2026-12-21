import * as THREE from 'three';
import { createThreeStage } from '../../core/scene3d.js';
import { makeLabel3D } from '../../core/label3d.js';

export const rlcCircuit3dLab = {
  id: 'rlc-circuit-3d',
  unit: 'Unit 4 · Electricity',
  title: 'RLC AC Circuit (3D)',
  apparatus: '3D resistor, inductor coil & capacitor plates',
  mode: '3D',
  description: 'Analyze AC impedance (Z), phase angle (φ), and resonance in a series RLC circuit.',
  formulas: ['Z = √(R² + (X_L - X_C)²)', 'f₀ = 1 / (2π √(LC))'],
  controls: [
    { id: 'f', label: 'Frequency (f)', min: 20, max: 120, step: 2, value: 50, unit: ' Hz', decimals: 0 },
    { id: 'R', label: 'Resistance (R)', min: 5, max: 60, step: 1, value: 20, unit: ' Ω', decimals: 0 },
    { id: 'L', label: 'Inductance (L)', min: 0.05, max: 0.5, step: 0.01, value: 0.18, unit: ' H', decimals: 2 }
  ],

  mount({ scene3dMount }) {
    const stage = createThreeStage(scene3dMount, [0.3, 2.3, 7.2], [0, 0.9, 0]);

    const rBlock = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.7, 0.7),
      new THREE.MeshStandardMaterial({ color: '#d9534f', roughness: 0.4 })
    );
    rBlock.position.set(-2.2, 0.9, 0);

    const lCoil = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.14, 16, 32),
      new THREE.MeshStandardMaterial({ color: '#d69b32', metalness: 0.85, roughness: 0.25 })
    );
    lCoil.position.set(0, 0.9, 0);

    const cPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 1.35, 1.1),
      new THREE.MeshStandardMaterial({ color: '#69d5f5', metalness: 0.6, roughness: 0.2 })
    );
    cPlate.position.set(2.2, 0.9, 0);

    stage.scene.add(rBlock, lCoil, cPlate);

    const lblR = makeLabel3D('R', '#ff8a8a', 0.48);
    lblR.position.set(-2.2, 1.8, 0.2);

    const lblL = makeLabel3D('L', '#ffd166', 0.48);
    lblL.position.set(0, 1.8, 0.2);

    const lblC = makeLabel3D('C', '#69d5f5', 0.48);
    lblC.position.set(2.2, 1.8, 0.2);

    stage.scene.add(lblR, lblL, lblC);

    let params = { f: 50, R: 20, L: 0.18 };
    const C = 50e-6;
    let t = 0, series = [];

    function calcAC() {
      const w = 2 * Math.PI * params.f;
      const XL = w * params.L;
      const XC = 1 / (w * C);
      const Z = Math.sqrt(params.R * params.R + (XL - XC) * (XL - XC));
      const I = 230 / Z;
      const phiDeg = (Math.atan2(XL - XC, params.R) * 180) / Math.PI;
      return { XL, XC, Z, I, phiDeg };
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
    }

    function step(dt) {
      t += dt;
      const { I } = calcAC();
      const iInst = I * Math.sqrt(2) * Math.sin(2 * Math.PI * params.f * 0.04 * t);
      series.push({ time: t, value: iInst });
      if (series.length > 500) series.shift();
    }

    function render2d(ctx, w, h) {
      const { Z, I, phiDeg } = calcAC();
      const cy = h * 0.54;
      ctx.strokeStyle = '#45d18b'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 18; x < w - 18; x++) {
        const phase = (x / w) * Math.PI * 4;
        const y = cy - Math.sin(phase - (phiDeg * Math.PI) / 180) * (h * 0.26);
        if (x === 18) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 11px Arial';
      ctx.fillText(`Z=${Z.toFixed(1)}Ω · I_rms=${I.toFixed(2)}A · φ=${phiDeg.toFixed(1)}°`, 16, 22);
    }

    reset(params);
    return {
      reset, step, render: stage.render, render2d, resize: stage.resize,
      resetView: stage.resetView, dispose: () => {
        [lblR, lblL, lblC].forEach(s => {
          s.material?.map?.dispose();
          s.material?.dispose();
        });
        stage.dispose();
      },
      getTelemetry: () => {
        const { Z, I, phiDeg } = calcAC();
        return {
          time: t, series, range: [-20, 20],
          metrics: [
            { label: 'Impedance Z', value: `${Z.toFixed(1)} Ω` },
            { label: 'Current I_rms', value: `${I.toFixed(2)} A` },
            { label: 'Phase φ', value: `${phiDeg.toFixed(1)}°` },
            { label: 'Freq f', value: `${params.f} Hz` }
          ],
          meta: [['Lab', 'RLC AC Circuit 3D'], ['Z_ohm', Z.toFixed(1)]]
        };
      }
    };
  }
};
