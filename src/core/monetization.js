const STORAGE_KEY = 'sam_physics_entitlements_v3';
export const FREE_LAB_ID = 'pendulum-3d';

export const MERCHANT = {
  name: 'Sam Bahadur Thapa',
  phone: '9747581964',
  qrPath: './esewa-qr.jpg',
  iconPath: './app-icon.svg'
};

// तपाईंको secret pool (कम्तीमा यहाँबाट बनेको वा exact code मात्र खुल्छ)
const SECRET_SALT = 'SAMLAB_NP_2026_SECURE';
const SECRET_POOL = [
  'S5A3', '4SA4', '45SA', '6A66', '4444', '46S6A5', '333SA4',
  '6PS45A', '445SSA', '555SAM', '55POS55', '6HYR53S', '55SR37A'
];

export const COUNTRIES = [
  { code: 'NP', lang: 'ne', name: 'Nepal (नेपाल)', currency: 'NPR', methods: ['Bank Transfer', 'eSewa / Khalti', 'Debit / Credit Card'] },
  { code: 'IN', lang: 'en', name: 'India', currency: 'INR', methods: ['UPI / Bank Transfer', 'International Card'] },
  { code: 'US', lang: 'en', name: 'United States', currency: 'USD', methods: ['International Card', 'PayPal / Wise'] },
  { code: 'GB', lang: 'en', name: 'United Kingdom', currency: 'GBP', methods: ['International Card', 'Bank / Wise'] },
  { code: 'AU', lang: 'en', name: 'Australia', currency: 'AUD', methods: ['International Card', 'Bank / Wise'] },
  { code: 'OTHER', lang: 'en', name: 'Other Country', currency: 'USD', methods: ['International Card', 'Bank / Wise'] }
];

export const PRICING_TIERS = {
  test_pass: { id: 'test_pass', title: 'Test Pass (24h)', minNpr: 25, codeLen: 4, durationMs: 24 * 60 * 60 * 1000 },
  single_lab: { id: 'single_lab', title: 'One Lab Update (Lifetime)', minNpr: 99, codeLen: 6, durationMs: null },
  full_bundle: { id: 'full_bundle', title: 'Full Lab Update (All 33)', minNpr: 399, codeLen: 7, durationMs: null }
};

export const I18N = {
  ne: {
    title: 'Physics Lab अनलक गर्न भुक्तानी',
    s1: 'Step 1: योजना र देश छान्नुहोस्',
    s2: 'Step 2: कुन माध्यम छ?',
    s3: 'Step 3: भुक्तानी र Transaction Ref ID',
    s4: 'Step 4: SMS पठाउनुहोस्',
    s5: 'Step 5: प्राप्त कोड हाल्नुहोस्',
    makePay: 'Make a Payment →',
    sendSms: 'Send SMS (9747581964)',
    copySms: 'SMS कपी गर्नुहोस्',
    unlock: 'Update Lab & Unlock',
    badRef: 'मान्य Transaction Ref ID (कम्तीमा ६ अक्षर/अंक, space बिना) चाहिन्छ।',
    badCode: 'कोड मिलेन। तपाईंले पठाएको Ref अनुसारको सही कोड मात्र खुल्छ।'
  },
  en: {
    title: 'Pay to Unlock Physics Lab',
    s1: 'Step 1: Choose Plan & Country',
    s2: 'Step 2: What do you have?',
    s3: 'Step 3: Payment & Transaction Ref ID',
    s4: 'Step 4: Send SMS Verification',
    s5: 'Step 5: Enter Unlock Code',
    makePay: 'Make a Payment →',
    sendSms: 'Send SMS (9747581964)',
    copySms: 'Copy SMS Text',
    unlock: 'Update Lab & Unlock',
    badRef: 'Enter a valid Transaction Ref ID (at least 6 alphanumeric chars, no spaces).',
    badCode: 'Invalid code. Only the matching code for your Ref unlocks this lab.'
  }
};

function fnv1aHex(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

export function normalizeRef(txnRef) {
  return String(txnRef || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
}

export function isValidTxnRef(txnRef) {
  const r = normalizeRef(txnRef);
  return /^[A-Z0-9]{6,24}$/.test(r);
}

// तपाईंको लागि admin/owner helper (Console वा DevTools मा चलाएर कोड निकाल्न सकिन्छ)
export function computeExpectedCode({ tierId, txnRef }) {
  const tier = PRICING_TIERS[tierId];
  const ref = normalizeRef(txnRef);
  if (!tier || !isValidTxnRef(ref)) return '';
  const idx = parseInt(fnv1aHex(`${tierId}:${ref}`).slice(0, 2), 16) % SECRET_POOL.length;
  const seed = `${SECRET_SALT}:${tierId}:${ref}:${SECRET_POOL[idx]}`;
  const hex = fnv1aHex(seed) + fnv1aHex(seed.split('').reverse().join(''));
  const chars = hex.replace(/[^A-Z0-9]/g, '');
  return chars.slice(0, tier.codeLen);
}
window.SAM_ISSUE_CODE = (tierId, txnRef) => computeExpectedCode({ tierId, txnRef });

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

export function validateAmount(tierId, amount) {
  const tier = PRICING_TIERS[tierId];
  const amt = Number(amount);
  if (!tier) return { ok: false, error: 'योजना मिलेन।' };
  if (!Number.isFinite(amt) || amt < tier.minNpr) {
    return { ok: false, error: `कम्तीमा NPR ${tier.minNpr}+ हाल्नुपर्छ।` };
  }
  return { ok: true, amount: amt, tier };
}

export function buildSmsPayload({ country, method, tierId, labTitle, amount, txnRef }) {
  const tier = PRICING_TIERS[tierId];
  const ref = normalizeRef(txnRef);
  const text = `SamLab | ${country} | ${method} | ${tier.title} | ${labTitle} | ${amount} | Ref:${ref}`;
  return {
    text,
    href: `sms:${MERCHANT.phone}?body=${encodeURIComponent(text)}`
  };
}

export function verifyEnteredCode({ tierId, labId, txnRef, code }) {
  const tier = PRICING_TIERS[tierId];
  const ref = normalizeRef(txnRef);
  const clean = String(code || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!tier || !isValidTxnRef(ref)) return { ok: false, error: 'पहिले मान्य Ref ID चाहिन्छ।' };

  const expected = computeExpectedCode({ tierId, txnRef: ref });
  if (!expected || clean !== expected) {
    return { ok: false, error: 'कोड मिलेन (random कोडले खुल्दैन)।' };
  }

  const ent = loadEntitlements();
  const lockKey = `${tierId}:${ref}:${clean}`;
  if (ent.usedCodes.includes(lockKey)) {
    return { ok: false, error: 'यो Ref/कोड पहिले नै प्रयोग भइसकेको छ।' };
  }

  ent.usedCodes.push(lockKey);
  if (tierId === 'full_bundle') ent.fullBundle = true;
  else if (tierId === 'single_lab' && labId && !ent.unlockedLabs.includes(labId)) ent.unlockedLabs.push(labId);
  else if (tierId === 'test_pass') {
    ent.testPassUntil = Math.max(ent.testPassUntil, Date.now() + tier.durationMs);
  }
  saveEntitlements(ent);
  return { ok: true, entitlements: ent };
}
