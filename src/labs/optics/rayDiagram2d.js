export const rayDiagram2dLab = {
  id: 'lenses-2d',
  unit: 'Unit 3 · Optics',
  title: 'Thin Lens Ray Diagram',
  apparatus: '2D optical bench',
  mode: '2D',
  description: '2D ray-tracing view for convex lens image formation (1/f = 1/v - 1/u).',
  formulas: ['1/f = 1/v - 1/u', 'm = v / u'],
  controls: [
    { id: 'f', label: 'Focal length (f)', min: 40, max: 140, step: 5, value: 90, unit: ' px', decimals: 0 },
    { id: 'u', label: 'Object distance (u)', min: 50, max: 260, step: 5, value: 160, unit: ' px', decimals: 0 }
  ],

  mount({ canvas2d }) {
    const ctx = canvas2d.getContext('2d');
    let params = { f: 90, u: 160 };
    let t = 0, series = [];

    function resize() {
      const w = canvas2d.clientWidth;
      const h = canvas2d.clientHeight;
      if (!w || !h) return;
      canvas2d.width = w;
      canvas2d.height = h;
    }

    function reset(nextParams = params) {
      params = { ...nextParams };
      t = 0;
      series = [];
    }

    function step(dt) {
      t += dt;
      const denom = 1 / params.f - 1 / params.u;
      const v = Math.abs(denom) > 1e-4 ? 1 / denom : 9999;
      series.push({ time: t, value: Math.max(-300, Math.min(300, v)) });
      if (series.length > 500) series.shift();
    }

    function render() {
      const w = canvas2d.width, h = canvas2d.height;
      if (!w || !h) return;
      const cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h);

      // Optical axis
      ctx.strokeStyle = '#5c7f99';
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();

      // Lens
      ctx.strokeStyle = '#69d5f5';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy - 110); ctx.lineTo(cx, cy + 110); ctx.stroke();

      // Object arrow
      const objX = cx - params.u;
      const objH = 55;
      ctx.strokeStyle = '#ffd166';
      ctx.beginPath(); ctx.moveTo(objX, cy); ctx.lineTo(objX, cy - objH); ctx.stroke();

      // Rays
      const denom = 1 / params.f - 1 / params.u;
      const v = Math.abs(denom) > 1e-4 ? 1 / denom : 9999;
      const m = v / params.u;
      const imgX = cx + v;
      const imgH = -objH * m;

      ctx.strokeStyle = '#45d18b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(objX, cy - objH);
      ctx.lineTo(cx, cy - objH);
      ctx.lineTo(imgX, cy - imgH);
      ctx.stroke();
    }

    resize();
    reset(params);
    return {
      reset, step, render, resize,
      resetView: render,
      dispose: () => ctx.clearRect(0, 0, canvas2d.width, canvas2d.height),
      getTelemetry: () => {
        const denom = 1 / params.f - 1 / params.u;
        const v = Math.abs(denom) > 1e-4 ? 1 / denom : Infinity;
        const m = Number.isFinite(v) ? v / params.u : 0;
        return {
          time: t, series, range: [-200, 300],
          metrics: [
            { label: 'Focal length', value: `${params.f} px` },
            { label: 'Object (u)', value: `${params.u} px` },
            { label: 'Image (v)', value: Number.isFinite(v) ? `${v.toFixed(1)} px` : '∞' },
            { label: 'Magnification', value: `${m.toFixed(2)}x` }
          ],
          meta: [['Lab', 'Thin Lens 2D'], ['v', v]]
        };
      }
    };
  }
};
