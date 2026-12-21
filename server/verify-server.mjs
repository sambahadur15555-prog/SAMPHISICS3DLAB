import http from 'node:http';
import crypto from 'node:crypto';

const SECRET = process.env.UNLOCK_SECRET || 'change-secret';
const SECRET_POOL = [
  'S5A3', '4SA4', '45SA', '6A66', '4444', '46S6A5', '333SA4',
  '6PS45A', '445SSA', '555SAM', '55POS55', '6HYR53S', '55SR37A'
];
const MIN_MAP = { test_pass: 25, single_lab: 99, full_bundle: 399 };

export function signCode(tierId, txnRef) {
  const idx = Math.abs(
    crypto.createHash('sha256').update(`${tierId}:${txnRef}`).digest()[0]
  ) % SECRET_POOL.length;
  const base = SECRET_POOL[idx];
  const tag = crypto.createHmac('sha256', SECRET).update(`${tierId}:${txnRef}:${base}`).digest('hex').slice(0, 3).toUpperCase();
  return `SAM${tierId === 'full_bundle' ? 'F' : tierId === 'single_lab' ? '1' : 'T'}-${tag}`;
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.writeHead(204).end();
  if (req.url !== '/api/verify-payment' || req.method !== 'POST') {
    return res.writeHead(404).end('Not found');
  }
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    try {
      const { tierId, amountNpr, txnRef, code } = JSON.parse(raw || '{}');
      const min = MIN_MAP[tierId];
      if (!min || Number(amountNpr) < min) {
        return res.writeHead(400, { 'Content-Type': 'application/json' })
          .end(JSON.stringify({ valid: false, error: `कम्तीमा NPR ${min}+ चाहिन्छ।` }));
      }
      const expected = signCode(tierId, String(txnRef || '').trim().toUpperCase());
      const ok = String(code || '').trim().toUpperCase() === expected;
      res.writeHead(ok ? 200 : 401, { 'Content-Type': 'application/json' })
        .end(JSON.stringify({ valid: ok, error: ok ? null : 'कोड मिलेन।' }));
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({ valid: false }));
    }
  });
});

server.listen(process.env.PORT || 8787, () => console.log('Verifier listening'));
