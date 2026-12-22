import {
  MERCHANT,
  COUNTRIES,
  PRICING_TIERS,
  validateAmount,
  buildSmsHref,
  verifyEnteredCode
} from '../core/monetization.js';

export function openPaymentModal({ lab, onUnlocked }) {
  document.getElementById('sam-paywall-modal')?.remove();

  const modal = document.createElement('div');
  modal.id = 'sam-paywall-modal';
  modal.style.cssText = `
    position:fixed;inset:0;z-index:9999;background:rgba(4,12,20,0.9);
    display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto;
  `;

  modal.innerHTML = `
    <div style="width:100%;max-width:450px;background:#0d2233;color:#e8f5ff;border:1px solid #2a597a;border-radius:14px;padding:16px;font-family:system-ui,sans-serif;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;color:#ffd166;font-size:16px;">First Payment to Enjoy Physics Lab</h3>
        <button id="pw-x" style="background:#193952;color:#fff;border:0;border-radius:8px;padding:6px 10px;">✕</button>
      </div>
      <p style="font-size:12px;color:#9fc8e3;margin:6px 0 10px;">
        Lab: <b>${lab?.title || 'Physics Lab'}</b> · Merchant: <b>${MERCHANT.name}</b> (${MERCHANT.phone})
      </p>

      <label style="font-size:12px;display:block;margin-bottom:4px;">1. Choose your country</label>
      <select id="pw-country" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:10px;">
        ${COUNTRIES.map(c => `<option value="${c.code}">${c.name} (${c.currency})</option>`).join('')}
      </select>

      <label style="font-size:12px;display:block;margin-bottom:4px;">2. What do you have?</label>
      <select id="pw-method" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:10px;"></select>

      <div id="pw-qr-wrap" style="background:#081622;padding:10px;border-radius:10px;text-align:center;margin-bottom:10px;">
        <img src="${MERCHANT.qrPath}" alt="eSewa QR" style="max-width:170px;width:100%;border-radius:8px;margin:0 auto;display:block;" />
        <div style="font-size:11px;color:#8ab8d6;margin-top:4px;">आफ्नो Bank / eSewa / Khalti / Card app बाट भुक्तानी गरेर तल Ref ID लेख्नुहोस् (यहाँ password/PIN नहाल्नुहोस्)।</div>
      </div>

      <label style="font-size:12px;display:block;margin-bottom:4px;">3. Plan छान्नुहोस्</label>
      <select id="pw-tier" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;">
        <option value="test_pass">Test Pass — NPR 25+ (4-char code)</option>
        <option value="single_lab" selected>One Lab Update — NPR 99+ (6-char code)</option>
        <option value="full_bundle">Full Lab Update — NPR 399+ (7-char code)</option>
      </select>

      <input id="pw-amt" type="number" min="25" value="99" placeholder="रकम (NPR)" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />
      <input id="pw-ref" type="text" placeholder="Payment Ref / Txn ID" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />

      <a id="pw-sms" href="#" style="display:block;text-align:center;width:100%;padding:10px;border-radius:9px;background:#ffd166;color:#1c1404;font-weight:700;text-decoration:none;margin-bottom:10px;box-sizing:border-box;">
        Send SMS to ${MERCHANT.phone} (SamLab)
      </a>

      <label style="font-size:12px;display:block;margin-bottom:4px;">4. Enter here code (SMS बाट आएको)</label>
      <input id="pw-code" type="text" placeholder="6-char code" style="width:100%;padding:8px;border-radius:8px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;text-transform:uppercase;" />
      <div id="pw-msg" style="font-size:12px;color:#ff8a8a;min-height:18px;margin-bottom:8px;"></div>
      <button id="pw-unlock" style="width:100%;padding:10px;border-radius:10px;border:0;background:#45d18b;color:#062014;font-weight:700;">
        Update Your Lab & Unlock
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  const countryEl = modal.querySelector('#pw-country');
  const methodEl = modal.querySelector('#pw-method');
  const qrWrap = modal.querySelector('#pw-qr-wrap');
  const tierEl = modal.querySelector('#pw-tier');
  const amtEl = modal.querySelector('#pw-amt');
  const refEl = modal.querySelector('#pw-ref');
  const smsEl = modal.querySelector('#pw-sms');
  const codeEl = modal.querySelector('#pw-code');
  const msgEl = modal.querySelector('#pw-msg');

  const syncMethods = () => {
    const c = COUNTRIES.find(x => x.code === countryEl.value) || COUNTRIES[0];
    methodEl.innerHTML = c.methods.map(m => `<option value="${m}">${m}</option>`).join('');
    qrWrap.style.display = c.code === 'NP' ? 'block' : 'none';
    syncSms();
  };

  const syncTier = () => {
    const tier = PRICING_TIERS[tierEl.value];
    amtEl.min = String(tier.minNpr);
    if (Number(amtEl.value) < tier.minNpr) amtEl.value = String(tier.minNpr);
    codeEl.placeholder = `${tier.codeLen}-char code`;
    codeEl.maxLength = tier.codeLen;
    syncSms();
  };

  const syncSms = () => {
    const c = COUNTRIES.find(x => x.code === countryEl.value) || COUNTRIES[0];
    smsEl.href = buildSmsHref({
      country: c.name,
      method: methodEl.value || 'eSewa / Khalti',
      tierId: tierEl.value,
      labTitle: lab?.title || 'Physics Lab',
      amount: `${amtEl.value} ${c.currency}`,
      txnRef: refEl.value || 'PENDING'
    });
  };

  countryEl.addEventListener('change', syncMethods);
  methodEl.addEventListener('change', syncSms);
  tierEl.addEventListener('change', syncTier);
  amtEl.addEventListener('input', syncSms);
  refEl.addEventListener('input', syncSms);
  modal.querySelector('#pw-x').addEventListener('click', () => modal.remove());

  modal.querySelector('#pw-unlock').addEventListener('click', () => {
    const v = validateAmount(tierEl.value, Number(amtEl.value));
    if (!v.ok) { msgEl.textContent = v.error; return; }
    const res = verifyEnteredCode({
      tierId: tierEl.value,
      labId: lab?.id,
      code: codeEl.value
    });
    if (!res.ok) { msgEl.textContent = res.error; return; }
    modal.remove();
    onUnlocked?.(res.entitlements);
  });

  syncMethods();
  syncTier();
}
