const STORAGE_KEY = 'sam_physics_entitlements_v1';

export const FREE_LAB_ID = 'pendulum-3d';

export const ESEWA_MERCHANT = {
  name: 'Sam Bahadur Thapa',
  esewaId: '9747581964',
  qrPath: './esewa-qr.png'
};

export const PRICING_TIERS = {
  test_pass: {
    id: 'test_pass',
    title: 'Test Pass (24h)',
    minNpr: 10,
    codeCount: 4,
    durationMs: 24 * 60 * 60 * 1000,
    desc: 'NPR 10+ (अधिक जति पनि) — बाँकी ल्याब टेस्ट गर्न।'
  },
  single_lab: {
    id: 'single_lab',
    title: 'One Lab Update (Lifetime)',
    minNpr: 50,
    codeCount: 6,
    durationMs: null,
    desc: 'NPR 50+ — १ वटा ल्याब सधैँका लागि अनलक।'
  },
  full_bundle: {
    id: 'full_bundle',
    title: 'Full Lab Update (All 33)',
    minNpr: 350,
    codeCount: 7,
    durationMs: null,
    desc: 'NPR 350+ — सबै ३३ ल्याब सधैँका लागि अनलक।'
  }
};

// Format: SAM + 3 random digits (1-10 range mapped into 3-digit suffix for display/entry)
export function generateSamCodeHint(tierId) {
  const n1 = Math.floor(Math.random() * 10) + 1;
  const n2 = Math.floor(Math.random() * 10) + 1;
  const n3 = Math.floor(Math.random() * 10) + 1;
  const prefix = tierId === 'full_bundle' ? 'SAMF' : tierId === 'single_lab' ? 'SAM1' : 'SAMT';
  return `${prefix}-${n1}${n2}${n3}`;
}

export function loadEntitlements() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { fullBundle: false, unlockedLabs: [], testPassUntil: 0, usedCodes: [] };
    const d = JSON.parse(raw);
    return {
      fullBundle: Boolean(d.fullBundle),
      unlockedLabs: Array.isArray(d.unlockedLabs) ? d.unlockedLabs : [],
      testPassUntil: Number(d.testPassUntil) || 0,
      usedCodes: Array.isArray(d.usedCodes) ? d.usedCodes : []
    };
  } catch {
    return { fullBundle: false, unlockedLabs: [], testPassUntil: 0, usedCodes: [] };
  }
}

export function saveEntitlements(ent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ent));
}

export function isLabUnlocked(labId, ent = loadEntitlements()) {
  if (labId === FREE_LAB_ID) return true;
  if (ent.fullBundle) return true;
  if (ent.unlockedLabs.includes(labId)) return true;
  if (Date.now() < ent.testPassUntil) return true;
  return false;
}

export function validateTierAmount(tierId, amountNpr) {
  const tier = PRICING_TIERS[tierId];
  const amt = Number(amountNpr);
  if (!tier) return { ok: false, error: 'योजना मिलेन।' };
  if (!Number.isFinite(amt) || amt < tier.minNpr) {
    return { ok: false, error: `कम्तीमा NPR ${tier.minNpr}+ हाल्नुपर्छ।` };
  }
  return { ok: true, amount: amt, tier };
}

export async function requestLocalNotify(title, body) {
  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  } catch {
    // ignore in restricted WebView
  }
}

export async function verifyCodeRemoteOrServer({ tierId, labId, amountNpr, txnRef, code }) {
  const check = validateTierAmount(tierId, amountNpr);
  if (!check.ok) return check;

  const cleanCode = String(code || '').trim().toUpperCase();
  const cleanRef = String(txnRef || '').trim();
  if (cleanRef.length < 4) return { ok: false, error: 'Transaction ID/Ref लेख्नुहोस्।' };
  if (!/^SAM[T1F]-\d{1,3}$/.test(cleanCode) && cleanCode.length < 4) {
    return { ok: false, error: 'मान्य SAM कोड लेख्नुहोस्।' };
  }

  const verifyUrl = import.meta.env.VITE_VERIFY_URL || '';
  if (!verifyUrl) {
    return {
      ok: false,
      error: 'VITE_VERIFY_URL सेट छैन। सुरक्षित verification को लागि backend/SMS/Email प्रणाली जोड्नुहोस्।'
    };
  }

  try {
    const res = await fetch(verifyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tierId, labId, amountNpr: check.amount, txnRef: cleanRef, code: cleanCode })
    });
    const data = await res.json();
    if (!res.ok || !data.valid) {
      return { ok: false, error: data.error || 'कोड प्रमाणित भएन।' };
    }
  } catch {
    return { ok: false, error: 'Verification server सँग जोडिन सकिएन।' };
  }

  const ent = loadEntitlements();
  if (tierId === 'full_bundle') ent.fullBundle = true;
  else if (tierId === 'single_lab' && labId && !ent.unlockedLabs.includes(labId)) ent.unlockedLabs.push(labId);
  else if (tierId === 'test_pass') {
    ent.testPassUntil = Math.max(ent.testPassUntil, Date.now() + PRICING_TIERS.test_pass.durationMs);
  }
  ent.usedCodes.unshift({ code: cleanCode, tierId, labId: labId || null, amountNpr: check.amount, at: Date.now() });
  saveEntitlements(ent);
  return { ok: true, entitlements: ent };
}
