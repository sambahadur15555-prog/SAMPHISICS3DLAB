const STORAGE_KEY = 'sam_physics_entitlements_v2';
export const FREE_LAB_ID = 'pendulum-3d';

export const MERCHANT = {
  name: 'Sam Bahadur Thapa',
  phone: '9747581964',
  qrPath: './esewa-qr.jpg',
  iconPath: './app-icon.svg'
};

export const COUNTRIES = [
  { code: 'NP', name: 'Nepal (नेपाल)', currency: 'NPR', methods: ['Bank Transfer', 'eSewa / Khalti', 'Debit / Credit Card'] },
  { code: 'IN', name: 'India', currency: 'INR', methods: ['UPI / Bank Transfer', 'International Card'] },
  { code: 'US', name: 'United States', currency: 'USD', methods: ['International Card', 'PayPal / Wise'] },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', methods: ['International Card', 'Bank / Wise'] },
  { code: 'AU', name: 'Australia', currency: 'AUD', methods: ['International Card', 'Bank / Wise'] },
  { code: 'OTHER', name: 'Other Country', currency: 'USD', methods: ['International Card', 'Bank / Wise'] }
];

export const PRICING_TIERS = {
  test_pass: {
    id: 'test_pass',
    title: 'Test Pass (24h)',
    minNpr: 25,
    codeLen: 4,
    durationMs: 24 * 60 * 60 * 1000
  },
  single_lab: {
    id: 'single_lab',
    title: 'One Lab Update (Lifetime)',
    minNpr: 99,
    codeLen: 6,
    durationMs: null
  },
  full_bundle: {
    id: 'full_bundle',
    title: 'Full Lab Update (All 33)',
    minNpr: 399,
    codeLen: 7,
    durationMs: null
  }
};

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

export function buildSmsHref({ country, method, tierId, labTitle, amount, txnRef }) {
  const tier = PRICING_TIERS[tierId];
  const body = `SamLab Payment | Country: ${country} | Method: ${method} | Plan: ${tier.title} | Lab: ${labTitle} | Amount: ${amount} | Ref: ${txnRef}`;
  return `sms:${MERCHANT.phone}?body=${encodeURIComponent(body)}`;
}

export function verifyEnteredCode({ tierId, labId, code }) {
  const tier = PRICING_TIERS[tierId];
  const clean = String(code || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!tier) return { ok: false, error: 'योजना मिलेन।' };
  if (clean.length !== tier.codeLen) {
    return {
      ok: false,
      error: `${tier.title} को लागि ठीक ${tier.codeLen} अक्षर/अंकको कोड हाल्नुहोस्।`
    };
  }

  const ent = loadEntitlements();
  if (ent.usedCodes.includes(clean)) {
    return { ok: false, error: 'यो कोड पहिले नै प्रयोग भइसकेको छ।' };
  }

  ent.usedCodes.push(clean);
  if (tierId === 'full_bundle') ent.fullBundle = true;
  else if (tierId === 'single_lab' && labId && !ent.unlockedLabs.includes(labId)) ent.unlockedLabs.push(labId);
  else if (tierId === 'test_pass') {
    ent.testPassUntil = Math.max(ent.testPassUntil, Date.now() + tier.durationMs);
  }
  saveEntitlements(ent);
  return { ok: true, entitlements: ent };
}
