import {
  ESEWA_MERCHANT,
  PRICING_TIERS,
  validateAmount,
  generateSamSlot,
  issueDemoCode,
  redeemDemoCode,
  notifyCode
} from '../core/monetization.js';

export function openPaymentModal({ lab, onUnlocked }) {
  document.getElementById('sam-paywall-modal')?.remove();

  const modal = document.createElement('div');
  modal.id = 'sam-paywall-modal';
  modal.style.cssText = `
    position:fixed;inset:0;z-index:9999;background:rgba(4,12,20,0.88);
    display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto;
  `;

  modal.innerHTML = `
    <div style="width:100%;max-width:450px;background:#0d2233;color:#e8f5ff;border:1px solid #2a597a;border-radius:14px;padding:16px;font-family:system-ui,sans-serif;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div style="display:flex;align-items:center;gap:8px;">
          <img src="${ESEWA_MERCHANT.iconPath}" alt="Lab" style="width:28px;height:28px;border-radius:7px;" />
          <h3 style="margin:0;color:#ffd166;font-size:15px;">Payment First (Friends Demo)</h3>
        </div>
        <button id="pw-x" style="background:#193952;color:#fff;border:0;border-radius:8px;padding:6px 10px;">✕</button>
      </div>
      <p style="font-size:12px;color:#9fc8e3;margin:8px 0 10px;">
        Lab: <b>${lab?.title || 'Physics Lab'}</b> · eSewa: <b>${ESEWA_MERCHANT.name}</b> (${ESEWA_MERCHANT.esewaId})
      </p>

      <div style="background:#081622;padding:10px;border-radius:10px;text-align:center;margin-bottom:10px;">
        <img src="${ESEWA_MERCHANT.qrPath}" alt="eSewa QR" style="max-width:185px;width:100%;border-radius:8px;margin:0 auto;display:block;" />
      </div>

      <select id="pw-tier" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;">
        <option value="test_pass">Test Update — NPR 25+ (4 slots)</option>
        <option value="single_lab" selected>One Lab Update — NPR 99+ (6 slots)</option>
        <option value="full_bundle">Full Lab Update — NPR 399+ (7 slots)</option>
      </select>

      <input id="pw-amt" type="number" min="25" value="99" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />

      <div style="background:#091a29;border:1px dashed #3d759c;border-radius:10px;padding:10px;margin-bottom:8px;font-size:12px;">
        <div id="pw-status" style="color:#ffd166;font-weight:600;">Updating Lab to enter SAM code...</div>
        <div id="pw-slots" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;"></div>
      </div>

      <input id="pw-ref" type="text" placeholder="eSewa Ref / Txn ID (उदा. DEMO1234)" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />
      <button id="pw-issue" style="width:100%;padding:9px;border-radius:9px;border:0;background:#ffd166;color:#1b1404;font-weight:700;margin-bottom:8px;">
        Confirm Payment & Generate APK Code
      </button>

      <input id="pw-code" type="text" placeholder="Generated SAM Code हाल्नुहोस्" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />
      <div id="pw-msg" style="font-size:12px;color:#8ce9c0;min-height:18px;margin-bottom:8px;"></div>
      <button id="pw-unlock" style="width:100%;padding:10px;border-radius:10px;border:0;background:#45d18b;color:#062014;font-weight:700;">
        Verify Code & Unlock
      </button>
    </div>
  `;

  document.body.appendChild(modal);
  const tierEl = modal.querySelector('#pw-tier');
  const amtEl = modal.querySelector('#pw-amt');
  const refEl = modal.querySelector('#pw-ref');
  const codeEl = modal.querySelector('#pw-code');
  const slotsEl = modal.querySelector('#pw-slots');
  const statusEl = modal.querySelector('#pw-status');
  const msgEl = modal.querySelector('#pw-msg');
  let timer = null;

  const renderSlots = () => {
    const tier = PRICING_TIERS[tierEl.value];
    const list = Array.from({ length: tier.codeCount }, () => generateSamSlot(tier.id)).sort(() => Math.random() - 0.5);
    slotsEl.innerHTML = list.map(c => `<span style="padding:3px 7px;border-radius:6px;background:#163854;color:#8ce9c0;font-family:monospace;">${c}</span>`).join('');
  };

  const syncTier = () => {
    const tier = PRICING_TIERS[tierEl.value];
    amtEl.min = String(tier.minNpr);
    if (Number(amtEl.value) < tier.minNpr) amtEl.value = String(tier.minNpr);
    renderSlots();
  };

  const startTimer = () => {
    clearInterval(timer);
    let left = 7;
    statusEl.textContent = `Updating Lab to enter SAM code (${left}s)...`;
    timer = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        left = Math.floor(Math.random() * 6) + 5;
        renderSlots();
      }
      statusEl.textContent = `Updating Lab to enter SAM code (${left}s)...`;
    }, 1000);
  };

  const close = () => { clearInterval(timer); modal.remove(); };
  tierEl.addEventListener('change', syncTier);
  modal.querySelector('#pw-x').addEventListener('click', close);

  modal.querySelector('#pw-issue').addEventListener('click', async () => {
    const tierId = tierEl.value;
    const amountNpr = Number(amtEl.value);
    const v = validateAmount(tierId, amountNpr);
    if (!v.ok) { msgEl.style.color = '#ff8a8a'; msgEl.textContent = v.error; return; }
    const res = issueDemoCode({ tierId, labId: lab?.id, amountNpr, txnRef: refEl.value });
    if (!res.ok) { msgEl.style.color = '#ff8a8a'; msgEl.textContent = res.error; return; }
    codeEl.value = res.code;
    msgEl.style.color = '#ffd166';
    msgEl.textContent = `Your updating lab code: ${res.code}`;
    await notifyCode('SAM Physics 3D Lab', `Your updating lab code: ${res.code}`);
  });

  modal.querySelector('#pw-unlock').addEventListener('click', () => {
    const res = redeemDemoCode({
      tierId: tierEl.value,
      labId: lab?.id,
      amountNpr: Number(amtEl.value),
      code: codeEl.value
    });
    if (!res.ok) { msgEl.style.color = '#ff8a8a'; msgEl.textContent = res.error; return; }
    close();
    onUnlocked?.(res.state);
  });

  syncTier();
  startTimer();
}
