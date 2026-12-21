import {
  ESEWA_MERCHANT,
  PRICING_TIERS,
  generateSamCodeHint,
  validateTierAmount,
  verifyCodeRemoteOrServer,
  requestLocalNotify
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
        <h3 style="margin:0;color:#ffd166;font-size:16px;">First Payment to Enjoy Physics Lab</h3>
        <button id="pw-x" style="background:#193952;color:#fff;border:0;border-radius:8px;padding:6px 10px;">✕</button>
      </div>
      <p style="font-size:12px;color:#9fc8e3;margin:6px 0 12px;">
        Lab: <b>${lab?.title || 'Physics Lab'}</b> · eSewa: <b>${ESEWA_MERCHANT.name}</b> (${ESEWA_MERCHANT.esewaId})
      </p>

      <div style="background:#081622;padding:10px;border-radius:10px;text-align:center;margin-bottom:12px;">
        <img src="${ESEWA_MERCHANT.qrPath}" alt="eSewa QR" style="max-width:190px;width:100%;border-radius:8px;margin:0 auto;display:block;" />
      </div>

      <label style="font-size:12px;display:block;margin-bottom:4px;">योजना (Plan)</label>
      <select id="pw-tier" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:10px;">
        <option value="test_pass">Test Update — NPR 10+ (4 slots)</option>
        <option value="single_lab" selected>One Lab Update — NPR 50+ (6 slots)</option>
        <option value="full_bundle">Full Lab Update — NPR 350+ (7 slots)</option>
      </select>

      <label style="font-size:12px;display:block;margin-bottom:4px;">रकम (NPR, + = बढी जति पनि)</label>
      <input id="pw-amt" type="number" min="10" value="50" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:10px;box-sizing:border-box;" />

      <div id="pw-sync-box" style="background:#091a29;border:1px dashed #3d759c;border-radius:10px;padding:10px;margin-bottom:10px;font-size:12px;">
        <div id="pw-status" style="color:#ffd166;font-weight:600;">Updating Lab to enter SAM code...</div>
        <div id="pw-slots" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;"></div>
      </div>

      <label style="font-size:12px;display:block;margin-bottom:4px;">Payment Ref / SMS / Email ID</label>
      <input id="pw-ref" type="text" placeholder="Txn ID वा Email/SMS reference" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />

      <label style="font-size:12px;display:block;margin-bottom:4px;">SAM Code</label>
      <input id="pw-code" type="text" placeholder="उदा. SAM1-482" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />

      <div id="pw-err" style="font-size:12px;color:#ff8a8a;min-height:18px;margin-bottom:8px;"></div>
      <button id="pw-submit" style="width:100%;padding:10px;border-radius:10px;border:0;background:#45d18b;color:#062014;font-weight:700;">
        Verify & Unlock
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  const tierEl = modal.querySelector('#pw-tier');
  const amtEl = modal.querySelector('#pw-amt');
  const slotsEl = modal.querySelector('#pw-slots');
  const statusEl = modal.querySelector('#pw-status');
  const errEl = modal.querySelector('#pw-err');

  let rotateTimer = null;

  const renderSlots = () => {
    const tier = PRICING_TIERS[tierEl.value];
    const items = Array.from({ length: tier.codeCount }, () => generateSamCodeHint(tier.id));
    items.sort(() => Math.random() - 0.5);
    slotsEl.innerHTML = items
      .map(c => `<span style="padding:4px 8px;border-radius:6px;background:#163854;color:#8ce9c0;font-family:monospace;">${c}</span>`)
      .join('');
  };

  const syncTier = () => {
    const tier = PRICING_TIERS[tierEl.value];
    amtEl.min = String(tier.minNpr);
    if (Number(amtEl.value) < tier.minNpr) amtEl.value = String(tier.minNpr);
    renderSlots();
  };

  const startRotation = () => {
    clearInterval(rotateTimer);
    let left = 7;
    statusEl.textContent = `Updating Lab to enter SAM code (${left}s)...`;
    requestLocalNotify('SAM Physics 3D Lab', 'Your updating lab code window is active.');
    rotateTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        left = Math.floor(Math.random() * 6) + 5; // 5-10s
        renderSlots();
      }
      statusEl.textContent = `Updating Lab to enter SAM code (${left}s)...`;
    }, 1000);
  };

  const cleanup = () => {
    clearInterval(rotateTimer);
    modal.remove();
  };

  tierEl.addEventListener('change', syncTier);
  modal.querySelector('#pw-x').addEventListener('click', cleanup);

  modal.querySelector('#pw-submit').addEventListener('click', async () => {
    const tierId = tierEl.value;
    const amt = Number(amtEl.value);
    const v = validateTierAmount(tierId, amt);
    if (!v.ok) {
      errEl.textContent = v.error;
      return;
    }
    const ref = modal.querySelector('#pw-ref').value;
    const code = modal.querySelector('#pw-code').value;
    const res = await verifyCodeRemoteOrServer({ tierId, labId: lab?.id, amountNpr: amt, txnRef: ref, code });
    if (!res.ok) {
      errEl.textContent = res.error;
      return;
    }
    cleanup();
    onUnlocked?.(res.entitlements);
  });

  syncTier();
  startRotation();
}
