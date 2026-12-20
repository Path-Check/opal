// Opal demo: short-lived one-time links (face scan, clinic upload).
// Each link has two secrets: `t` goes in the link the phone/clinic opens,
// `k` stays with the screen that created it and is used to watch for updates.
const KINDS = { face: 10 * 60e3, upload: 14 * 864e5 }; // max lifetime per kind
const MAX_META = 8 * 1024, MAX_RESULT = 64 * 1024;
const AB = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';

export function rand(n) {
  const b = crypto.getRandomValues(new Uint8Array(n));
  let s = ''; for (const x of b) s += AB[x % AB.length]; return s;
}
const same = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length &&
  [...a].reduce((d, c, i) => d | (c.charCodeAt(0) ^ b.charCodeAt(i)), 0) === 0;

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET,POST,OPTIONS',
  'access-control-allow-headers': 'content-type',
  'cache-control': 'no-store',
};
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...CORS } });

function live(rec, now = Date.now()) {
  if ((rec.status === 'pending' || rec.status === 'opened') && now > rec.exp) rec.status = 'expired';
  return rec;
}
const forLink = r => ({ kind: r.kind, meta: r.meta, status: r.status, exp: r.exp });
const forOwner = r => ({ ...forLink(r), events: r.events, result: r.result, openedAt: r.openedAt, doneAt: r.doneAt });

async function body(req, max) {
  const txt = await req.text();
  if (txt.length > max) throw Object.assign(new Error('too large'), { status: 413 });
  try { return txt ? JSON.parse(txt) : {}; } catch { throw Object.assign(new Error('bad json'), { status: 400 }); }
}

export async function handle(req, store) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  try {
    const url = new URL(req.url);
    const parts = url.pathname.replace(/^\/api\/live\/?/, '').split('/').filter(Boolean);
    if (parts[0] === 'ping') return json({ ok: true });

    if (!parts.length) {
      if (req.method !== 'POST') return json({ error: 'method' }, 405);
      const b = await body(req, MAX_META + 1024);
      if (!KINDS[b.kind]) return json({ error: 'kind' }, 400);
      const meta = b.meta && typeof b.meta === 'object' ? b.meta : {};
      if (JSON.stringify(meta).length > MAX_META) return json({ error: 'meta too large' }, 413);
      const ttl = Math.min(Math.max(Number(b.ttl) || KINDS[b.kind], 60e3), KINDS[b.kind]);
      const now = Date.now();
      const rec = { id: rand(10), t: rand(22), k: rand(22), kind: b.kind, meta, status: 'pending',
        created: now, exp: now + ttl, events: [{ at: now, t: 'created' }] };
      await store.setJSON(rec.id, rec);
      return json({ id: rec.id, t: rec.t, k: rec.k, exp: rec.exp }, 201);
    }

    const [id, act] = parts;
    if (!/^[A-Za-z0-9]{10}$/.test(id)) return json({ error: 'not found' }, 404);
    const rec = await store.get(id, { type: 'json' });
    if (!rec) return json({ error: 'not found' }, 404);
    live(rec);

    if (!act) {
      if (req.method !== 'GET') return json({ error: 'method' }, 405);
      const k = url.searchParams.get('k'), t = url.searchParams.get('t');
      if (same(k, rec.k)) return json(forOwner(rec));
      if (same(t, rec.t)) return json(forLink(rec));
      return json({ error: 'not found' }, 404);
    }
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    const b = await body(req, MAX_RESULT + 1024);
    const now = Date.now();

    if (act === 'cancel') {
      if (!same(b.k, rec.k)) return json({ error: 'not found' }, 404);
      if (rec.status === 'pending' || rec.status === 'opened') { rec.status = 'cancelled'; rec.events.push({ at: now, t: 'cancelled' }); await store.setJSON(id, rec); }
      return json(forOwner(rec));
    }
    if (!same(b.t, rec.t)) return json({ error: 'not found' }, 404);
    if (rec.status === 'expired') return json({ error: 'expired', ...forLink(rec) }, 410);
    if (rec.status === 'cancelled') return json({ error: 'cancelled', ...forLink(rec) }, 410);
    if (rec.status === 'done' || rec.status === 'declined') return json({ error: 'used', ...forLink(rec) }, 409);

    if (act === 'open') {
      if (rec.status === 'pending') { rec.status = 'opened'; rec.openedAt = now; rec.events.push({ at: now, t: 'opened' }); await store.setJSON(id, rec); }
      return json(forLink(rec));
    }
    if (act === 'done' || act === 'decline') {
      const result = b.result && typeof b.result === 'object' ? b.result : {};
      if (JSON.stringify(result).length > MAX_RESULT) return json({ error: 'result too large' }, 413);
      rec.status = act === 'done' ? 'done' : 'declined'; rec.doneAt = now; rec.result = result;
      rec.events.push({ at: now, t: rec.status });
      await store.setJSON(id, rec);
      return json(forLink(rec));
    }
    return json({ error: 'not found' }, 404);
  } catch (e) {
    return json({ error: e.message || 'error' }, e.status || 500);
  }
}
