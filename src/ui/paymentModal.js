import {
  MERCHANT,
  COUNTRIES,
  PRICING_TIERS,
  I18N,
  isValidTxnRef,
  normalizeRef,
  validateAmount,
  buildSmsPayload,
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

  const close = () => modal.remove();

  function render() {
    const country = COUNTRIES.find(c => c.code === state.countryCode) || COUNTRIES[0];
    const t = I18N[country.lang] || I18N.en;
    const tier = PRICING_TIERS[state.tierId];
    const pct = (state.step / 5) * 100;

    let bodyHtml = '';

    if (state.step === 1) {
      bodyHtml = `
        <h4 style="margin:0 0 10px;color:#ffd166;">${t.s1}</h4>
        <select id="pw-tier" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:12px;">
          <option value="test_pass" ${state.tierId === 'test_pass' ? 'selected' : ''}>Test Pass — NPR 25+ (4-char)</option>
          <option value="single_lab" ${state.tierId === 'single_lab' ? 'selected' : ''}>One Lab — NPR 99+ (6-char)</option>
          <option value="full_bundle" ${state.tierId === 'full_bundle' ? 'selected' : ''}>Full Bundle — NPR 399+ (7-char)</option>
        </select>
        <select id="pw-country" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:16px;">
          ${COUNTRIES.map(c => `<option value="${c.code}" ${c.code === state.countryCode ? 'selected' : ''}>${c.name} (${c.currency})</option>`).join('')}
        </select>
        <button id="pw-next1" style="width:100%;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">${t.makePay.replace('Make a Payment', 'Next')}</button>
      `;
    } else if (state.step === 2) {
      bodyHtml = `
        <h4 style="margin:0 0 10px;color:#ffd166;">${t.s2}</h4>
        <select id="pw-method" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:14px;">
          ${country.methods.map(m => `<option value="${m}" ${m === state.method ? 'selected' : ''}>${m}</option>`).join('')}
        </select>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;">← Back</button>
          <button id="pw-make" style="flex:2;padding:11px;border-radius:10px;border:0;background:#ffd166;color:#1b1404;font-weight:700;">${t.makePay}</button>
        </div>
      `;
    } else if (state.step === 3) {
      const launchUrl = getAppLaunchUrl(state.method);
      bodyHtml = `
        <h4 style="margin:0 0 8px;color:#ffd166;">${t.s3}</h4>
        <div style="font-size:12px;color:#9fc8e3;margin-bottom:8px;">${MERCHANT.name} · ${MERCHANT.phone} · Min NPR ${tier.minNpr}+</div>
        ${launchUrl ? `<a href="${launchUrl}" target="_blank" rel="noopener" style="display:block;text-align:center;padding:9px;border-radius:10px;background:#45d18b;color:#052014;font-weight:700;text-decoration:none;margin-bottom:10px;">Open ${state.method}</a>` : ''}
        <div style="background:#081622;padding:8px;border-radius:10px;text-align:center;margin-bottom:10px;">
          <img src="${MERCHANT.qrPath}" alt="QR" style="max-width:165px;width:100%;border-radius:8px;margin:0 auto;display:block;" />
        </div>
        <input id="pw-amt" type="number" min="${tier.minNpr}" value="${Math.max(state.amount, tier.minNpr)}" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;" />
        <input id="pw-ref" type="text" value="${state.txnRef}" placeholder="Txn / Ref ID (e.g. TXN984512)" style="width:100%;padding:10px;border-radius:10px;background:#132e45;color:#fff;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;text-transform:uppercase;" />
        <div id="pw-err" style="font-size:12px;color:#ff8a8a;min-height:18px;margin-bottom:8px;"></div>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;">← Back</button>
          <button id="pw-next3" style="flex:2;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">Next → SMS</button>
        </div>
      `;
    } else if (state.step === 4) {
      const sms = buildSmsPayload({
        country: country.name,
        method: state.method,
        tierId: state.tierId,
        labTitle: lab?.title || 'Physics Lab',
        amount: `${state.amount} ${country.currency}`,
        txnRef: state.txnRef
      });
      bodyHtml = `
        <h4 style="margin:0 0 8px;color:#ffd166;">${t.s4}</h4>
        <div style="background:#081622;padding:10px;border-radius:10px;font-size:12px;color:#b8d9f0;margin-bottom:10px;word-break:break-word;">${sms.text}</div>
        <a href="${sms.href}" style="display:block;text-align:center;padding:11px;border-radius:10px;background:#ffd166;color:#1b1404;font-weight:700;text-decoration:none;margin-bottom:8px;">${t.sendSms}</a>
        <button id="pw-copy" style="width:100%;padding:9px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;margin-bottom:10px;">${t.copySms}</button>
        <div id="pw-copied" style="font-size:12px;color:#8ce9c0;min-height:16px;margin-bottom:8px;"></div>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;">← Back</button>
          <button id="pw-next4" style="flex:2;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">Next → Code</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <h4 style="margin:0 0 8px;color:#ffd166;">${t.s5}</h4>
        <div style="font-size:12px;color:#9fc8e3;margin-bottom:8px;">Ref: <b>${state.txnRef}</b> · Required: <b>${tier.codeLen} chars</b></div>
        <input id="pw-code" type="text" maxlength="${tier.codeLen}" value="${state.code}" placeholder="${tier.codeLen}-CHAR CODE" style="width:100%;padding:12px;border-radius:10px;background:#132e45;color:#8ce9c0;border:1px solid #35678c;margin-bottom:8px;box-sizing:border-box;text-transform:uppercase;font-size:16px;text-align:center;letter-spacing:2px;" />
        <div id="pw-err" style="font-size:12px;color:#ff8a8a;min-height:18px;margin-bottom:10px;"></div>
        <div style="display:flex;gap:8px;">
          <button id="pw-back" style="flex:1;padding:11px;border-radius:10px;border:1px solid #35678c;background:#132e45;color:#fff;">← Back</button>
          <button id="pw-unlock" style="flex:2;padding:11px;border-radius:10px;border:0;background:#45d18b;color:#052014;font-weight:700;">${t.unlock}</button>
        </div>
      `;
    }

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-size:12px;color:#9fc8e3;"><b>${t.title}</b> · ${state.step}/5</div>
        <button id="pw-x" style="background:#193952;color:#fff;border:0;border-radius:8px;padding:5px 9px;">✕</button>
      </div>
      <div style="height:5px;background:#132e45;border-radius:99px;overflow:hidden;margin-bottom:14px;">
        <div style="height:100%;width:${pct}%;background:#45d18b;"></div>
      </div>
      ${bodyHtml}
    `;

    card.querySelector('#pw-x').onclick = close;
    const back = card.querySelector('#pw-back');
    if (back) back.onclick = () => { state.step = Math.max(1, state.step - 1); render(); };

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
        const ref = normalizeRef(card.querySelector('#pw-ref').value);
        const err = card.querySelector('#pw-err');
        const v = validateAmount(state.tierId, amt);
        if (!v.ok) { err.textContent = v.error; return; }
        if (!isValidTxnRef(ref)) { err.textContent = t.badRef; return; }
        state.amount = amt;
        state.txnRef = ref;
        state.step = 4;
        render();
      };
    } else if (state.step === 4) {
      const sms = buildSmsPayload({
        country: country.name,
        method: state.method,
        tierId: state.tierId,
        labTitle: lab?.title || 'Physics Lab',
        amount: `${state.amount} ${country.currency}`,
        txnRef: state.txnRef
      });
      card.querySelector('#pw-copy').onclick = async () => {
        try { await navigator.clipboard?.writeText(sms.text); } catch {}
        card.querySelector('#pw-copied').textContent = `Copied: ${sms.text}`;
      };
      card.querySelector('#pw-next4').onclick = () => { state.step = 5; render(); };
    } else {
      card.querySelector('#pw-unlock').onclick = () => {
        const res = verifyEnteredCode({
          tierId: state.tierId,
          labId: lab?.id,
          txnRef: state.txnRef,
          code: card.querySelector('#pw-code').value
        });
        if (!res.ok) { card.querySelector('#pw-err').textContent = res.error || t.badCode; return; }
        close();
        onUnlocked?.(res.entitlements);
      };
    }
  }

  render();
}
