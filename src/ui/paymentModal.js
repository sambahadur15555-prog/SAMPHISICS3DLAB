import {
  MERCHANT,
  COUNTRIES,
  PRICING_TIERS,
  validateAmount,
  buildSmsHref,
  verifyEnteredCode
} from '../core/monetization.js';

function getAppLaunchUrl(methodName) {
  const m = String(methodName || '').toLowerCase();
  if (m.includes('esewa')) return 'https://esewa.com.np/#/home';
  if (m.includes('khalti')) return 'https://khalti.com/';
  return '';
}

export function openPaymentModal({ lab, onUnlocked }) {
  document.getElementById('sam-paywall-modal')?.remove();

  const state = {
    step: 1,
    countryCode: 'NP',
    method: 'eSewa / Khalti',
    tierId: 'single_lab',
    amount: 99,
    txnRef: '',
    code: ''
  };

  const modal = document.createElement('div');
  modal.id = 'sam-paywall-modal';
  modal.style.cssText = `
    position:fixed;inset:0;z-index:9999;background:rgba(4,12,20,0.92);
    display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto;
  `;

  const card = document.createElement('div');
  card.style.cssText = `
    width:100%;max-width:440px;background:#0d2233;color:#e8f5ff;
    border:1px solid #2a597a;border-radius:16px;padding:18px;font-family:system-ui,sans-serif;
  `;
  modal.appendChild(card);
  document.body.appendChild(modal);

  function close() {
    modal.remove();
  }

  function render() {
    const country = COUNTRIES.find(c => c.code === state.countryCode) || COUNTRIES[0];
    const tier = PRICING_TIERS[state.tierId];
    const pct = (state.step / 5) * 100;

    let bodyHtml = '';

    if (state.step === 1) {
      bodyHtml = `
        <h4 style="margin:0 0 10px;color:#ffd166;">Step 1: Choose Plan & Country</h4>
        <label style="font-size:12px;display:block;margin-bottom:4px;">Plan</label>
        <select id="pw-tier" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:12px;">
          <option value="test_pass" ${state.tierId === 'test_pass' ? 'selected' : ''}>Test Pass — NPR 25+ (4-char code)</option>
          <option value="single_lab" ${state.tierId === 'single_lab' ? 'selected' : ''}>One Lab Update — NPR 99+ (6-char code)</option>
          <option value="full_bundle" ${state.tierId === 'full_bundle' ? 'selected' : ''}>Full Lab Update — NPR 399+ (7-char code)</option>
        </select>

        <label style="font-size:12px;display:block;margin-bottom:4px;">Country</label>
        <select id="pw-country" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:16px;">
          ${COUNTRIES.map(c => `<option value="${c.code}" ${c.code === state.countryCode ? 'selected' : ''}>${c.name} (${c.currency})</option>`).join('')}
        </select>

        <button id="pw-next1" style="width:100%;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">
          Next: Choose Account →
        </button>
      `;
    } else if (state.step === 2) {
      bodyHtml = `
        <h4 style="margin:0 0 10px;color:#ffd166;">Step 2: What do you have?</h4>
        <div style="font-size:12px;color:#9fc8e3;margin-bottom:10px;">
          Plan: <b>${tier.title}</b> (Min NPR ${tier.minNpr}+) · Country: <b>${country.name}</b>
        </div>
        <select id="pw-method" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:14px;">
          ${country.methods.map(m => `<option value="${m}" ${m === state.method ? 'selected' : ''}>${m}</option>`).join('')}
        </select>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;font-weight:600;">← Back</button>
          <button id="pw-make" style="flex:2;padding:11px;border-radius:10px;border:0;background:#ffd166;color:#1b1404;font-weight:700;">Make a Payment →</button>
        </div>
      `;
    } else if (state.step === 3) {
      const launchUrl = getAppLaunchUrl(state.method);
      bodyHtml = `
        <h4 style="margin:0 0 8px;color:#ffd166;">Step 3: Pay with ${state.method}</h4>
        <div style="font-size:12px;color:#9fc8e3;margin-bottom:8px;">
          Merchant: <b>${MERCHANT.name}</b> · eSewa: <b>${MERCHANT.phone}</b><br/>
          Minimum required: <b>NPR ${tier.minNpr}+</b>
        </div>
        ${launchUrl ? `<a id="pw-open-app" href="${launchUrl}" target="_blank" rel="noopener" style="display:block;text-align:center;padding:10px;border-radius:10px;background:#45d18b;color:#052014;font-weight:700;text-decoration:none;margin-bottom:10px;">Open ${state.method} App / Web</a>` : ''}
        <div style="background:#081622;padding:10px;border-radius:10px;text-align:center;margin-bottom:10px;">
          <img src="${MERCHANT.qrPath}" alt="eSewa QR" style="max-width:175px;width:100%;border-radius:8px;margin:0 auto;display:block;" />
        </div>
        <label style="font-size:12px;display:block;margin-bottom:4px;">तिरेको रकम (NPR ${tier.minNpr}+)</label>
        <input id="pw-amt" type="number" min="${tier.minNpr}" value="${Math.max(state.amount, tier.minNpr)}" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />
        <label style="font-size:12px;display:block;margin-bottom:4px;">Payment Ref / Txn ID</label>
        <input id="pw-ref" type="text" value="${state.txnRef}" placeholder="उदा. 0ABC123XYZ" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />
        <div id="pw-err" style="font-size:12px;color:#ff8a8a;min-height:18px;margin-bottom:8px;"></div>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;font-weight:600;">← Back</button>
          <button id="pw-next3" style="flex:2;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">Payment Done → SMS</button>
        </div>
      `;
    } else if (state.step === 4) {
      const smsHref = buildSmsHref({
        country: country.name,
        method: state.method,
        tierId: state.tierId,
        labTitle: lab?.title || 'Physics Lab',
        amount: `${state.amount} ${country.currency}`,
        txnRef: state.txnRef
      });
      bodyHtml = `
        <h4 style="margin:0 0 8px;color:#ffd166;">Step 4: Send SMS Verification</h4>
        <p style="font-size:12px;color:#9fc8e3;margin:0 0 12px;">
          तपाईंको भुक्तानी विवरण तयार छ। अब <b>Send SMS</b> थिचेर <b>${MERCHANT.phone}</b> मा सन्देश पठाउनुहोस्।
        </p>
        <a id="pw-sms" href="${smsHref}" style="display:block;text-align:center;width:100%;padding:12px;border-radius:10px;background:#ffd166;color:#1b1404;font-weight:700;text-decoration:none;margin-bottom:12px;box-sizing:border-box;">
          Send SMS to ${MERCHANT.phone} (SamLab)
        </a>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;font-weight:600;">← Back</button>
          <button id="pw-next4" style="flex:2;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">I Sent SMS → Enter Code</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <h4 style="margin:0 0 8px;color:#ffd166;">Step 5: Enter ${tier.codeLen}-Char Code</h4>
        <p style="font-size:12px;color:#9fc8e3;margin:0 0 10px;">
          SMS बाट आएको <b>${tier.codeLen} अक्षर/अंकको</b> Update Code यहाँ हाल्नुहोस्:
        </p>
        <input id="pw-code" type="text" maxlength="${tier.codeLen}" value="${state.code}" placeholder="${tier.codeLen}-CHAR CODE" style="width:100%;padding:12px;border-radius:10px;background:#132e45;color:#8ce9c0;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;text-transform:uppercase;font-size:16px;text-align:center;letter-spacing:2px;" />
        <div id="pw-err" style="font-size:12px;color:#ff8a8a;min-height:18px;margin-bottom:10px;"></div>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;font-weight:600;">← Back</button>
          <button id="pw-unlock" style="flex:2;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">Update Lab & Unlock</button>
        </div>
      `;
    }

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-size:12px;color:#9fc8e3;"><b>${lab?.title || 'Physics Lab'}</b> · Step ${state.step}/5</div>
        <button id="pw-x" style="background:#193952;color:#fff;border:0;border-radius:8px;padding:5px 9px;">✕</button>
      </div>
      <div style="height:5px;background:#132e45;border-radius:99px;overflow:hidden;margin-bottom:14px;">
        <div style="height:100%;width:${pct}%;background:#45d18b;transition:width .2s;"></div>
      </div>
      ${bodyHtml}
    `;

    card.querySelector('#pw-x').onclick = close;
    const backBtn = card.querySelector('#pw-back');
    if (backBtn) backBtn.onclick = () => { state.step = Math.max(1, state.step - 1); render(); };

    if (state.step === 1) {
      card.querySelector('#pw-next1').onclick = () => {
        state.tierId = card.querySelector('#pw-tier').value;
        state.countryCode = card.querySelector('#pw-country').value;
        const c = COUNTRIES.find(x => x.code === state.countryCode) || COUNTRIES[0];
        state.method = c.methods[0];
        state.amount = PRICING_TIERS[state.tierId].minNpr;
        state.step = 2;
        render();
      };
    } else if (state.step === 2) {
      card.querySelector('#pw-make').onclick = () => {
        state.method = card.querySelector('#pw-method').value;
        state.step = 3;
        render();
      };
    } else if (state.step === 3) {
      card.querySelector('#pw-next3').onclick = () => {
        const amt = Number(card.querySelector('#pw-amt').value);
        const ref = card.querySelector('#pw-ref').value.trim();
        const err = card.querySelector('#pw-err');
        const v = validateAmount(state.tierId, amt);
        if (!v.ok) { err.textContent = v.error; return; }
        if (ref.length < 4) { err.textContent = 'Payment Ref / Txn ID लेख्नुहोस् (कम्तीमा ४ अक्षर)।'; return; }
        state.amount = amt;
        state.txnRef = ref;
        state.step = 4;
        render();
      };
    } else if (state.step === 4) {
      card.querySelector('#pw-next4').onclick = () => {
        state.step = 5;
        render();
      };
    } else {
      card.querySelector('#pw-unlock').onclick = () => {
        state.code = card.querySelector('#pw-code').value;
        const res = verifyEnteredCode({ tierId: state.tierId, labId: lab?.id, code: state.code });
        if (!res.ok) { card.querySelector('#pw-err').textContent = res.error; return; }
        close();
        onUnlocked?.(res.entitlements);
      };
    }
  }

  render();
}
