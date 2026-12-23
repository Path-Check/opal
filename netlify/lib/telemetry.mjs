// Opal telemetry: anonymous usage counts only. No names, record contents, categories or free text.
// Every event and field must be on this list; anything else is dropped on the server.
export const ROLES = ['patient', 'provider', 'helper', 'none'];
export const SURFACES = ['phone', 'desktop'];
const tok = /^[a-z0-9-]{1,12}$/;
export const EVENTS = {
  screen: { s: /^[a-z0-9-]{2,32}$/ },
  signup_done: {},
  clear_verify: { result: ['ok', 'fail'] },
  clinic_match: { result: ['ok', 'none'] },
  record_added: { src: ['photo', 'scan', 'pdf', 'clinic', 'network'] },
  share_created: { n: ['1', '2-5', '6+'], dur: tok, by: tok, hidden: ['yes', 'no'] },
  share_ended: {},
  share_opened: {},
  clinic_verify: { result: ['verified', 'fixed', 'cant'] },
  photo_reviewed: {},
  photo_part_toggled: {},
  confirm_requested: {},
  request_sent: {},
  request_fulfilled: {},
  request_none: {},
  access_requested: {},
  help_opened: {},
  faq_opened: {},
  export: {},
  error: { where: ['js', 'api'] },
};
const ORG = /^[A-Za-z0-9 .&'()-]{2,60}$/;
const TID = /^[a-z0-9]{16}$/;
const ok = (rule, v) => (Array.isArray(rule) ? rule.includes(v) : rule.test(String(v)));

// Returns a clean event, or null if it doesn't match the allowed list.
export function clean(raw, now = Date.now()) {
  if (!raw || typeof raw !== 'object') return null;
  const spec = EVENTS[raw.e];
  if (!spec) return null;
  const p = {};
  for (const [k, rule] of Object.entries(spec)) {
    const v = raw.p?.[k];
    if (v === undefined) continue;
    if (!ok(rule, v)) return null;
    p[k] = String(v);
  }
  const role = ROLES.includes(raw.role) ? raw.role : 'none';
  const out = {
    e: raw.e, p, role,
    surface: SURFACES.includes(raw.surface) ? raw.surface : 'phone',
    tid: TID.test(raw.tid || '') ? raw.tid : 'anon000000000000',
    h: new Date(Math.floor(now / 3.6e6) * 3.6e6).toISOString(), // server clock, rounded to the hour
  };
  if (role === 'provider' && ORG.test(raw.org || '')) out.org = raw.org; // clinic name only, never for patients
  return out;
}

const day = (t) => new Date(t).toISOString().slice(0, 10);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const KEEP_DAYS = 400;

export async function handle(req, store, env = {}) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/t\/?/, '');
  if (req.method === 'POST' && path === '') {
    const body = await req.text();
    if (body.length > 16000) return json({ ok: false, err: 'too big' }, 413);
    let list;
    try { list = JSON.parse(body); } catch { return json({ ok: false }, 400); }
    if (!Array.isArray(list)) list = [list];
    const now = Date.now();
    const evs = list.slice(0, 50).map((r) => clean(r, now)).filter(Boolean);
    if (evs.length) await store.setJSON(`ev/${day(now)}/${now}-${Math.random().toString(36).slice(2, 8)}`, evs);
    return json({ ok: true, kept: evs.length });
  }
  if (req.method === 'GET' && path === 'summary') {
    if (!env.TELEMETRY_KEY) return json({ ok: false, err: 'Set TELEMETRY_KEY in Netlify to turn on the dashboard.' }, 503);
    if (req.headers.get('x-key') !== env.TELEMETRY_KEY) return json({ ok: false, err: 'Wrong key' }, 403);
    const days = Math.min(400, Math.max(1, +url.searchParams.get('days') || 30));
    const since = day(Date.now() - (days - 1) * 864e5);
    const cut = day(Date.now() - KEEP_DAYS * 864e5);
    const { blobs } = await store.list({ prefix: 'ev/' });
    const byDay = {}, totals = {}, users = {}, props = {}, orgs = {}, screens = {};
    for (const b of blobs) {
      const d = b.key.slice(3, 13);
      if (d < cut) { await store.delete(b.key); continue; } // retention
      if (d < since) continue;
      const evs = (await store.get(b.key, { type: 'json' })) || [];
      for (const ev of evs) {
        totals[ev.e] = (totals[ev.e] || 0) + 1;
        (byDay[d] = byDay[d] || {})[ev.e] = (byDay[d][ev.e] || 0) + 1;
        (users[d] = users[d] || {})[ev.role] = users[d][ev.role] || new Set();
        users[d][ev.role].add(ev.tid);
        for (const [k, v] of Object.entries(ev.p || {})) {
          if (ev.e === 'screen') { screens[v] = (screens[v] || 0) + 1; continue; }
          const key = `${ev.e}.${k}`;
          (props[key] = props[key] || {})[v] = (props[key][v] || 0) + 1;
        }
        if (ev.org) orgs[ev.org] = (orgs[ev.org] || 0) + 1;
      }
    }
    const active = Object.fromEntries(Object.entries(users).map(([d, r]) => [d, Object.fromEntries(Object.entries(r).map(([k, s]) => [k, s.size]))]));
    return json({ ok: true, days, since, totals, byDay, active, props, orgs, screens });
  }
  return json({ ok: false, err: 'not found' }, 404);
}
