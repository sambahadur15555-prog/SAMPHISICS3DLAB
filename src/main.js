import { isLabUnlocked } from "./core/monetization.js";
import { openPaymentModal } from "./ui/paymentModal.js";
import './style.css';
import { LABS } from './labs/registry.js';
import { downloadCSV } from './core/exporter.js';

const $ = id => document.getElementById(id);

function showBootError(err) {
  console.error(err);
  const box = document.createElement('pre');
  box.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#3b0d16;color:#ffd6dc;padding:12px;border-radius:10px;font-size:12px;white-space:pre-wrap;';
  box.textContent = 'Lab Error: ' + (err?.stack || err?.message || String(err));
  document.body.appendChild(box);
}

window.addEventListener('error', e => showBootError(e.error || e.message));
window.addEventListener('unhandledrejection', e => showBootError(e.reason));

const unitSelect = $('unitSelect');
const labSelect = $('labSelect');
const labList = $('labList');
const controlsBox = $('controls');
const metricsBox = $('metrics');
const formulasBox = $('formulas');
const scene3dMount = $('scene');
const diagram2d = $('diagram2d');
const ctx2d = diagram2d?.getContext('2d');
const chart = $('chart');
const ctxChart = chart?.getContext('2d');

let currentLab = LABS[0];
let instance = null;
let currentParams = {};
let running = false;
let acc = 0;
const fixedStep = 1 / 120;
let plotZoom = 1;
let plotPan = 0;

const units = [...new Set(LABS.map(l => l.unit))];
unitSelect.innerHTML = units.map(u => `<option value="${u}">${u}</option>`).join('');

function populateLabs(unit, selectedId = null) {
  const list = LABS.filter(l => l.unit === unit);
  labSelect.innerHTML = list.map(l => `<option value="${l.id}">${l.title}</option>`).join('');
  if (selectedId) labSelect.value = selectedId;
  return list.find(l => l.id === labSelect.value) || list[0];
}

function renderDirectory() {
  if (!labList) return;
  labList.innerHTML = LABS.map(l => `
    <button type="button" class="lab-chip" data-id="${l.id}">
      <small>${l.unit}</small>
      <span>${l.title}</span>
    </button>
  `).join('');

  labList.querySelectorAll('.lab-chip').forEach(btn => {
    btn.onclick = () => {
      const lab = LABS.find(l => l.id === btn.dataset.id);
      if (!lab) return;
      unitSelect.value = lab.unit;
      populateLabs(lab.unit, lab.id);
      loadLab(lab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
}

function buildControls(lab) {
  currentParams = {};
  controlsBox.innerHTML = lab.controls.map(c => {
    currentParams[c.id] = c.value;
    return `
      <div class="control">
        <label for="ctrl_${c.id}">
          ${c.label} <strong id="val_${c.id}">${Number(c.value).toFixed(c.decimals)}${c.unit}</strong>
        </label>
        <input id="ctrl_${c.id}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">
      </div>`;
  }).join('');

  lab.controls.forEach(c => {
    $(`ctrl_${c.id}`).addEventListener('input', e => {
      currentParams[c.id] = Number(e.target.value);
      $(`val_${c.id}`).textContent = `${currentParams[c.id].toFixed(c.decimals)}${c.unit}`;
      running = false;
      instance?.reset?.(currentParams);
    });
  });
}

function loadLab(lab) {
  if (lab && !isLabUnlocked(lab.id)) {
    openPaymentModal({
      lab,
      onUnlocked: () => {
        if (typeof renderCurrentLab === "function") renderCurrentLab(lab);
        else location.reload();
      }
    });
    return;
  }

  running = false;
  acc = 0;
  try { instance?.dispose?.(); } catch (_) {}
  currentLab = lab;

  $('labUnit').textContent = lab.unit.toUpperCase();
  $('labTitle').textContent = lab.title;
  $('labDesc').textContent = lab.description;
  $('labApparatus').textContent = lab.apparatus;
  formulasBox.innerHTML = lab.formulas.map(f => `<div class="formula">${f}</div>`).join('');
  buildControls(lab);

  instance = lab.mount({ scene3dMount });
  instance?.reset?.(currentParams);
  syncUI();
}

function drawArrow2D(ctx, x, y, h, color) {
  const dir = h >= 0 ? -1 : 1;
  const len = Math.max(14, Math.min(72, Math.abs(h)));
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + dir * len);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, y + dir * len);
  ctx.lineTo(x - 6, y + dir * (len - 10));
  ctx.lineTo(x + 6, y + dir * (len - 10));
  ctx.closePath();
  ctx.fill();
}

function draw2DLayer(telemetry) {
  const w = diagram2d?.clientWidth || 0;
  const h = diagram2d?.clientHeight || 0;
  if (!w || !h || !ctx2d) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  diagram2d.width = w * dpr;
  diagram2d.height = h * dpr;
  ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Soft blueprint background so it's never flat black
  const bg = ctx2d.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#13324d');
  bg.addColorStop(1, '#0b1e2f');
  ctx2d.fillStyle = bg;
  ctx2d.fillRect(0, 0, w, h);

  if (instance?.render2d) {
    instance.render2d(ctx2d, w, h, telemetry);
    return;
  }

  const cy = h * 0.56;
  ctx2d.strokeStyle = '#6da4c9';
  ctx2d.setLineDash([5, 5]);
  ctx2d.beginPath();
  ctx2d.moveTo(12, cy);
  ctx2d.lineTo(w - 12, cy);
  ctx2d.stroke();
  ctx2d.setLineDash([]);

  ctx2d.fillStyle = '#d8f1ff';
  ctx2d.font = 'bold 12px Arial';
  ctx2d.fillText(`${currentLab.title} — 2D Schematic`, 14, 22);

  if (currentLab.id === 'mirror-3d' || currentLab.id === 'lens-3d') {
    const isLens = currentLab.id === 'lens-3d';
    const type = Math.round(currentParams.type ?? 0);
    const f = Number(currentParams.f ?? 1.8);
    const u = Number(currentParams.u ?? 3.0);
    const opticX = isLens ? w * 0.52 : w * 0.78;
    const scale = Math.min(34, (w * 0.35) / Math.max(2, u));

    // Mirror / Lens schematic
    ctx2d.strokeStyle = isLens ? '#69d5f5' : '#f3f9ff';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    if (isLens) {
      ctx2d.ellipse(opticX, cy, type === 0 ? 14 : 6, 62, 0, 0, Math.PI * 2);
    } else {
      const curve = type === 0 ? -18 : 18;
      ctx2d.moveTo(opticX + curve, cy - 62);
      ctx2d.quadraticCurveTo(opticX, cy, opticX + curve, cy + 62);
    }
    ctx2d.stroke();

    const fSigned = isLens ? (type === 0 ? f : -f) : (type === 0 ? -f : f);
    const denom = isLens ? (1 / fSigned) + (1 / -u) : (1 / fSigned) - (1 / -u);
    const vSigned = Math.abs(denom) > 1e-4 ? 1 / denom : Infinity;
    const m = Number.isFinite(vSigned) ? (isLens ? vSigned / -u : -vSigned / -u) : 0;

    const objX = opticX - u * scale;
    const objH = 44;
    drawArrow2D(ctx2d, objX, cy, objH, '#ffd166');

    if (Number.isFinite(vSigned) && Math.abs(vSigned) < 16) {
      const imgX = opticX + vSigned * scale;
      const imgH = objH * m;
      drawArrow2D(ctx2d, imgX, cy, imgH, vSigned > 0 === isLens ? '#45d18b' : '#69d5f5');

      ctx2d.strokeStyle = '#ff8a8a';
      ctx2d.lineWidth = 1.6;
      ctx2d.beginPath();
      ctx2d.moveTo(objX, cy - objH);
      ctx2d.lineTo(opticX, cy - objH);
      ctx2d.lineTo(imgX, cy - Math.max(-72, Math.min(72, imgH)));
      ctx2d.stroke();
    }
    return;
  }

  if (currentLab.id === 'pendulum') {
    const L = Number(currentParams.L ?? 1.0);
    const deg = Number(currentParams.deg ?? 20);
    const telAngle = telemetry?.series?.at(-1)?.value ?? deg;
    const rad = (telAngle * Math.PI) / 180;
    const px = w * 0.5;
    const py = 36;
    const len = Math.min(h - 70, L * 110);
    const bx = px + Math.sin(rad) * len;
    const by = py + Math.cos(rad) * len;

    ctx2d.strokeStyle = '#e5edf4';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.moveTo(px, py); ctx2d.lineTo(bx, by); ctx2d.stroke();

    ctx2d.fillStyle = '#69d5f5';
    ctx2d.beginPath(); ctx2d.arc(bx, by, 11, 0, Math.PI * 2); ctx2d.fill();
    return;
  }

  // Projectile 2D trajectory
  const u = Number(currentParams.u ?? 18);
  const angle = Number(currentParams.angle ?? 45) * Math.PI / 180;
  const g = Number(currentParams.g ?? 9.81);
  const flightT = (2 * u * Math.sin(angle)) / g;
  const range = Math.max(1, u * Math.cos(angle) * flightT);
  const maxH = Math.max(1, (u * Math.sin(angle) ** 2) / (2 * g));

  ctx2d.strokeStyle = '#69d5f5';
  ctx2d.lineWidth = 2;
  ctx2d.beginPath();
  for (let i = 0; i <= 50; i++) {
    const ti = (i / 50) * flightT;
    const x = 24 + ((u * Math.cos(angle) * ti) / range) * (w - 48);
    const y = h - 24 - ((u * Math.sin(angle) * ti - 0.5 * g * ti * ti) / maxH) * (h - 62);
    if (i === 0) ctx2d.moveTo(x, y);
    else ctx2d.lineTo(x, y);
  }
  ctx2d.stroke();
}

function drawChart(telemetry) {
  const w = chart?.clientWidth || 0;
  const h = chart?.clientHeight || 0;
  if (!w || !h || !ctxChart) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  chart.width = w * dpr;
  chart.height = h * dpr;
  ctxChart.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctxChart.clearRect(0, 0, w, h);

  const left = 42, right = w - 18;
  const top = 22, bottom = h - 24;
  const pw = Math.max(10, right - left);
  const ph = Math.max(10, bottom - top);
  const midY = top + ph / 2;

  // Grid lines
  ctxChart.strokeStyle = "#dce7f0";
  ctxChart.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = top + (ph * i) / 4;
    ctxChart.beginPath(); ctxChart.moveTo(left, y); ctxChart.lineTo(right, y); ctxChart.stroke();
  }
  for (let i = 0; i <= 4; i++) {
    const x = left + (pw * i) / 4;
    ctxChart.beginPath(); ctxChart.moveTo(x, top); ctxChart.lineTo(x, bottom); ctxChart.stroke();
  }

  // Zero / centre axis (-Y .. +Y)
  ctxChart.strokeStyle = "#7c99b0";
  ctxChart.lineWidth = 1.4;
  ctxChart.beginPath();
  ctxChart.moveTo(left, midY); ctxChart.lineTo(right, midY);
  ctxChart.moveTo(left, top); ctxChart.lineTo(left, bottom);
  ctxChart.stroke();

  // Axis labels: +Y, -Y, +X, -X
  ctxChart.fillStyle = "#173b56";
  ctxChart.font = "bold 10px Arial";
  ctxChart.fillText("+Y", 12, top + 6);
  ctxChart.fillText("0", 22, midY + 4);
  ctxChart.fillText("-Y", 12, bottom);
  ctxChart.fillText("-X", left - 2, h - 6);
  ctxChart.fillText("+X", right - 18, h - 6);

  const series = telemetry?.series;
  if (!series || series.length < 2) {
    ctxChart.fillStyle = "#5c7285";
    ctxChart.font = "12px Arial";
    ctxChart.fillText("Press ▶ Start to plot live telemetry", left + 16, midY - 8);
    return;
  }

  const [minY, maxY] = telemetry.range || [-10, 10];
  const latestT = series.at(-1).time;
  const windowT = Math.max(2, 6 / plotZoom);
  const maxT = Math.max(windowT, latestT + plotPan);
  const minT = Math.max(0, maxT - windowT);

  ctxChart.strokeStyle = "#0879d9";
  ctxChart.lineWidth = 2.2;
  ctxChart.beginPath();
  series.forEach((p, i) => {
    const x = left + ((p.time - minT) / Math.max(0.1, maxT - minT)) * pw;
    const norm = (p.value - minY) / (maxY - minY || 1);
    const y = bottom - norm * ph;
    if (i === 0) ctxChart.moveTo(x, y);
    else ctxChart.lineTo(x, y);
  });
  ctxChart.stroke();
}

function syncUI() {
  if (!instance?.getTelemetry) return;
  const tel = instance.getTelemetry();
  metricsBox.innerHTML = (tel.metrics || []).map(m => `
    <article class="metric"><span>${m.label}</span><strong>${m.value}</strong></article>
  `).join('');
  draw2DLayer(tel);
  drawChart(tel);
}

unitSelect.addEventListener('change', () => loadLab(populateLabs(unitSelect.value)));
labSelect.addEventListener('change', () => loadLab(LABS.find(l => l.id === labSelect.value)));

$('start').onclick = () => { running = true; };
$('pause').onclick = () => { running = false; };
$('reset').onclick = () => { running = false; instance?.reset?.(currentParams); syncUI(); };
$('resetView').onclick = () => instance?.resetView?.();

$('csv').onclick = () => {
  const tel = instance?.getTelemetry?.();
  if (tel) downloadCSV(`SAM-${currentLab.id}.csv`, tel.meta || [], tel.series || []);
};
$('pdf').onclick = () => window.print();

let wElapsed = 0, wStart = 0, wRun = false;
$('watchStart').onclick = () => { if (!wRun) { wStart = performance.now(); wRun = true; } };
$('watchPause').onclick = () => { if (wRun) { wElapsed += (performance.now() - wStart) / 1000; wRun = false; } };
$('watchReset').onclick = () => { wRun = false; wElapsed = 0; $('watch').textContent = '00:00.00'; };

new ResizeObserver(() => instance?.resize?.()).observe(scene3dMount);

let prev = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - prev) / 1000, 0.05);
  prev = now;

  try {
    if (running && instance?.step) {
      acc += dt;
      while (acc >= fixedStep) {
        instance.step(fixedStep);
        acc -= fixedStep;
      }
    }
    instance?.render?.();
    syncUI();
  } catch (err) {
    running = false;
    showBootError(err);
  }

  const total = wElapsed + (wRun ? (performance.now() - wStart) / 1000 : 0);
  $('watch').textContent = `${String(Math.floor(total / 60)).padStart(2, '0')}:${(total % 60).toFixed(2).padStart(5, '0')}`;
}

try {
  renderDirectory();
  loadLab(populateLabs(units[0]));
  requestAnimationFrame(loop);
} catch (err) {
  showBootError(err);
}

document.getElementById("plotZoomIn")?.addEventListener("click", () => { plotZoom = Math.min(4, plotZoom * 1.35); });
document.getElementById("plotZoomOut")?.addEventListener("click", () => { plotZoom = Math.max(0.4, plotZoom / 1.35); });
document.getElementById("plotLeft")?.addEventListener("click", () => { plotPan -= 1.5; });
document.getElementById("plotRight")?.addEventListener("click", () => { plotPan += 1.5; });
document.getElementById("plotReset")?.addEventListener("click", () => { plotZoom = 1; plotPan = 0; });
