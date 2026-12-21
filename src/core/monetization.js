const STORAGE_KEY = 'sam_physics_friends_demo_v1';
export const FREE_LAB_ID = 'pendulum-3d';

export const ESEWA_MERCHANT = {
  name: 'Sam Bahadur Thapa',
  esewaId: '9747581964',
  qrPath: './esewa-qr.jpg',
  iconPath: './app-icon.svg'
};

export const PRICING_TIERS = {
  test_pass: {
    id: 'test_pass',
    title: 'Test Update (24h)',
    minNpr: 25,
    prefix: 'SAMT',
    codeCount: 4,
    durationMs: 24 * 60 * 60 * 1000
  },
  single_lab: {
    id: 'single_lab',
    title: 'One Lab Update (Lifetime)',
    minNpr: 99,
    prefix: 'SAM1',
    codeCount: 6,
    durationMs: null
  },
  full_bundle: {
    id: 'full_bundle',
    title: 'Full Lab Update (All 33)',
    minNpr: 399,
    prefix: 'SAMF',
    codeCount: 7,
    durationMs: null
  }
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { fullBundle: false, unlockedLabs: [], testPassUntil: 0, issued: [], used: [] };
    const d = JSON.parse(raw);
    return {
      fullBundle: Boolean(d.fullBundle),
      unlockedLabs: Array.isArray(d.unlockedLabs) ? d.unlockedLabs : [],
      testPassUntil: Number(d.testPassUntil) || 0,
      issued: Array.isArray(d.issued) ? d.issued : [],
      used: Array.isArray(d.used) ? d.used : []
    };
  } catch {
    return { fullBundle: false, unlockedLabs: [], testPassUntil: 0, issued: [], used: [] };
  }
}

export function saveState(st) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
}

export function isLabUnlocked(labId, st = loadState()) {
  if (labId === FREE_LAB_ID) return true;
  if (st.fullBundle) return true;
  if (st.unlockedLabs.includes(labId)) return true;
  if (Date.now() < st.testPassUntil) return true;
  return false;
}

export function validateAmount(tierId, amountNpr) {
  const tier = PRICING_TIERS[tierId];
  const amt = Number(amountNpr);
  if (!tier) return { ok: false, error: 'योजना मिलेन।' };
  if (!Number.isFinite(amt) || amt < tier.minNpr) {
    return { ok: false, error: `कम्तीमा NPR ${tier.minNpr}+ हाल्नुपर्छ (कम रकम अस्वीकार)।` };
  }
  return { ok: true, amount: amt, tier };
}

export function generateSamSlot(tierId) {
  const tier = PRICING_TIERS[tierId];
  const n1 = Math.floor(Math.random() * 10) + 1;
  const n2 = Math.floor(Math.random() * 10) + 1;
  const n3 = Math.floor(Math.random() * 10) + 1;
  return `${tier.prefix}-${n1}${n2}${n3}`;
}

export function issueDemoCode({ tierId, labId, amountNpr, txnRef }) {
  const check = validateAmount(tierId, amountNpr);
  if (!check.ok) return check;
  const ref = String(txnRef || '').trim();
  if (ref.length < 4) return { ok: false, error: 'eSewa Ref/Txn ID कम्तीमा ४ अक्षरको लेख्नुहोस्।' };

  const st = loadState();
  const code = generateSamSlot(tierId);
  st.issued.unshift({ code, tierId, labId: labId || null, amountNpr: check.amount, ref, at: Date.now() });
  st.issued = st.issued.slice(0, 25);
  saveState(st);
  return { ok: true, code };
}

export function redeemDemoCode({ tierId, labId, amountNpr, code }) {
  const check = validateAmount(tierId, amountNpr);
  if (!check.ok) return check;
  const clean = String(code || '').trim().toUpperCase();
  const st = loadState();

  const rec = st.issued.find(x => x.code === clean && x.tierId === tierId);
  if (!rec) return { ok: false, error: 'यो APK बाट जारी भएको मान्य कोड मिलेन।' };
  if (st.used.includes(clean)) return { ok: false, error: 'यो कोड पहिले नै प्रयोग भइसकेको छ।' };

  st.used.push(clean);
  if (tierId === 'full_bundle') st.fullBundle = true;
  else if (tierId === 'single_lab' && labId && !st.unlockedLabs.includes(labId)) st.unlockedLabs.push(labId);
  else if (tierId === 'test_pass') {
    st.testPassUntil = Math.max(st.testPassUntil, Date.now() + PRICING_TIERS.test_pass.durationMs);
  }
  saveState(st);
  return { ok: true, state: st };
}

export async function notifyCode(title, body) {
  try {
    if ('Notification' in window) {
      if (Notification.permission === 'default') await Notification.requestPermission();
      if (Notification.permission === 'granted') new Notification(title, { body });
    }
  } catch {}
}
