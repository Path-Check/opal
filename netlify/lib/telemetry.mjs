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

import { getDir, publicDir, editDir, addRequest, checkReset, useReset } from './directory.mjs';
const day = (t) => new Date(t).toISOString().slice(0, 10);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const DEFAULT_CFG = { disabled: [], excludes: [], notes: [], aliases: {}, labels: {}, keepDays: 400 };

// ---- PathCheck admin sign-in: a signed token, good for 12 hours ----
const enc = new TextEncoder();
const b64u = (x) => { const u = typeof x === 'string' ? enc.encode(x) : new Uint8Array(x); let s = ''; for (const c of u) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(b, (c) => c.charCodeAt(0))); };
async function sign(secret, data) {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}
async function makeToken(secret, name) {
  const body = b64u(JSON.stringify({ n: name, exp: Date.now() + 12 * 3.6e6 }));
  return body + '.' + (await sign(secret, body));
}
async function readToken(secret, tok) {
  if (!tok || !tok.includes('.')) return null;
  const [body, sig] = tok.split('.');
  if ((await sign(secret, body)) !== sig) return null;
  try { const o = JSON.parse(unb64u(body)); return o.exp > Date.now() ? o : null; } catch { return null; }
}
const sameKey = (a, b) => { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };

async function getCfg(store) { return { ...DEFAULT_CFG, ...((await store.get('cfg', { type: 'json' })) || {}) }; }
async function audit(store, who, action, detail) {
  const t = Date.now();
  await store.setJSON(`audit/${t}-${Math.random().toString(36).slice(2, 6)}`, { t, who, action, detail });
}
const excluded = (ev, d, cfg) => cfg.excludes.some((x) =>
  (x.type === 'tid' && ev.tid === x.value) || (x.type === 'org' && ev.org === x.value) || (x.type === 'event' && ev.e === x.value) ||
  (x.type === 'range' && d >= x.from && d <= x.to));

async function readEvents(store, cfg, from, to, raw) {
  const { blobs } = await store.list({ prefix: 'ev/' });
  const cut = day(Date.now() - cfg.keepDays * 864e5);
  const out = [];
  for (const b of blobs) {
    const d = b.key.slice(3, 13);
    if (d < cut) { await store.delete(b.key); continue; } // retention
    if (d < from || d > to) continue;
    const evs = (await store.get(b.key, { type: 'json' })) || [];
    evs.forEach((ev, i) => {
      const x = excluded(ev, d, cfg);
      if (x && !raw) return;
      const org = ev.org ? cfg.aliases[ev.org] || ev.org : undefined;
      out.push({ id: `${b.key}#${i}`, d, ...ev, ...(org ? { org } : {}), ...(x ? { excluded: true } : {}) });
    });
    if (out.length > 200000) break;
  }
  return out;
}

export async function handle(req, store, env = {}) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/t\/?/, '');
  // ---- collection (from the app) ----
  if (req.method === 'POST' && path === '') {
    const body = await req.text();
    if (body.length > 16000) return json({ ok: false, err: 'too big' }, 413);
    let list;
    try { list = JSON.parse(body); } catch { return json({ ok: false }, 400); }
    if (!Array.isArray(list)) list = [list];
    const cfg = await getCfg(store);
    const now = Date.now();
    const evs = list.slice(0, 50).map((r) => clean(r, now)).filter((e) => e && !cfg.disabled.includes(e.e));
    if (evs.length) await store.setJSON(`ev/${day(now)}/${now}-${Math.random().toString(36).slice(2, 8)}`, evs);
    return json({ ok: true, kept: evs.length });
  }
  // ---- public: clinician access requests and password reset links ----
  const ip = (req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  if (req.method === 'POST' && path === 'access-request') {
    const b = await req.text(); if (b.length > 4000) return json({ ok: false }, 413);
    try { await addRequest(store, JSON.parse(b), ip); return json({ ok: true }); } catch (e) { return json({ ok: false, err: e.message }, 400); }
  }
  if (path.startsWith('reset/')) {
    const t = path.slice(6);
    if (req.method === 'GET') { const g = await checkReset(store, t); return json(g ? { ok: true, kind: g.r.kind, first: g.a.first, welcome: !!g.r.welcome } : { ok: false }, g ? 200 : 404); }
    if (req.method === 'POST') { const b = await req.json().catch(() => ({})); try { return json({ ok: true, ...(await useReset(store, t, b.password)) }); } catch (e) { return json({ ok: false, err: e.message }, 400); } }
  }
  // ---- PathCheck admin ----
  if (!path.startsWith('admin')) return json({ ok: false, err: 'not found' }, 404);
  const user = env.ADMIN_USER, pass = env.ADMIN_PASSWORD || env.TELEMETRY_KEY;
  if (!user || !pass) return json({ ok: false, err: 'Admin access is off. Set ADMIN_USER and ADMIN_PASSWORD in Netlify to turn it on.' }, 503);
  const secret = (env.ADMIN_TOKEN_SECRET || '') + '|' + pass; // changing the password signs everyone out
  const sub = path.replace(/^admin\/?/, '');
  if (req.method === 'POST' && sub === 'login') {
    const b = await req.json().catch(() => ({}));
    const name = String(b.name || '').trim().slice(0, 60);
    if (!name) return json({ ok: false, err: 'Enter your name.' }, 400);
    // Slow down guessing: 8 failed tries from one address locks it out for 15 minutes.
    const lockKey = 'lock/' + ip.replace(/[^0-9a-fA-F:.]/g, '_');
    const lock = (await store.get(lockKey, { type: 'json' })) || { n: 0, t: 0 };
    if (lock.n >= 8 && Date.now() - lock.t < 15 * 6e4) return json({ ok: false, err: 'Too many tries. Wait 15 minutes and try again.' }, 429);
    const good = sameKey(String(b.user || ''), user) & sameKey(String(b.key || ''), pass);
    if (!good) {
      await store.setJSON(lockKey, { n: Date.now() - lock.t < 15 * 6e4 ? lock.n + 1 : 1, t: Date.now() });
      await audit(store, name, 'sign-in failed', {});
      return json({ ok: false, err: 'Wrong username or password.' }, 403);
    }
    await store.delete(lockKey);
    await audit(store, name, 'signed in', {});
    return json({ ok: true, token: await makeToken(secret, name), name });
  }
  const who = await readToken(secret, (req.headers.get('authorization') || '').replace(/^Bearer /, ''));
  if (!who) return json({ ok: false, err: 'Please sign in again.' }, 401);
  const cfg = await getCfg(store);
  if (req.method === 'GET' && sub === 'events') {
    const to = url.searchParams.get('to') || day(Date.now());
    const from = url.searchParams.get('from') || day(Date.now() - 29 * 864e5);
    const evs = await readEvents(store, cfg, from, to, url.searchParams.get('raw') === '1');
    return json({ ok: true, from, to, events: evs, cfg, catalog: Object.fromEntries(Object.entries(EVENTS).map(([k, v]) => [k, Object.keys(v)])) });
  }
  if (req.method === 'GET' && sub === 'dir') return json({ ok: true, ...publicDir(await getDir(store)) });
  if (req.method === 'POST' && sub === 'dir') {
    const b = await req.json().catch(() => ({}));
    try { const r = await editDir(store, b, who.n); const { kind, ...rest } = r.detail; await audit(store, who.n, `${b.action} ${kind || ''}`.trim(), rest); return json({ ok: true, dir: r.dir, out: r.out }); }
    catch (e) { return json({ ok: false, err: e.message }, 400); }
  }
  if (req.method === 'GET' && sub === 'audit') {
    const { blobs } = await store.list({ prefix: 'audit/' });
    const keys = blobs.map((b) => b.key).sort().reverse().slice(0, 300);
    const items = [];
    for (const k of keys) items.push(await store.get(k, { type: 'json' }));
    return json({ ok: true, items });
  }
  if (req.method === 'POST' && sub === 'edit') {
    const b = await req.json().catch(() => ({}));
    const a = b.action;
    if (a === 'delete') {
      const ids = (b.ids || []).slice(0, 5000), byKey = {};
      for (const id of ids) { const [k, i] = String(id).split('#'); if (k.startsWith('ev/')) (byKey[k] = byKey[k] || new Set()).add(+i); }
      let n = 0;
      for (const [k, set] of Object.entries(byKey)) {
        const evs = (await store.get(k, { type: 'json' })) || [];
        const keep = evs.filter((_, i) => !set.has(i)); n += evs.length - keep.length;
        if (keep.length) await store.setJSON(k, keep); else await store.delete(k);
      }
      await audit(store, who.n, 'deleted events', { count: n, reason: String(b.reason || '').slice(0, 200) });
      return json({ ok: true, deleted: n });
    }
    const next = { ...cfg };
    if (a === 'exclude') {
      const x = { id: Math.random().toString(36).slice(2, 10), type: b.type, value: b.value, from: b.from, to: b.to, note: String(b.note || '').slice(0, 200), by: who.n, t: Date.now() };
      if (!['tid', 'org', 'event', 'range'].includes(x.type)) return json({ ok: false, err: 'bad rule' }, 400);
      next.excludes = [...cfg.excludes, x];
    } else if (a === 'unexclude') next.excludes = cfg.excludes.filter((x) => x.id !== b.id);
    else if (a === 'note') next.notes = [...cfg.notes, { id: Math.random().toString(36).slice(2, 10), d: String(b.d || '').slice(0, 10), text: String(b.text || '').slice(0, 300), by: who.n, t: Date.now() }];
    else if (a === 'unnote') next.notes = cfg.notes.filter((x) => x.id !== b.id);
    else if (a === 'alias') { next.aliases = { ...cfg.aliases }; if (b.to) next.aliases[String(b.from).slice(0, 60)] = String(b.to).slice(0, 60); else delete next.aliases[b.from]; }
    else if (a === 'label') { next.labels = { ...cfg.labels }; if (b.label) next.labels[b.event] = String(b.label).slice(0, 60); else delete next.labels[b.event]; }
    else if (a === 'collect') { const off = new Set(cfg.disabled); if (b.on) off.delete(b.event); else if (EVENTS[b.event]) off.add(b.event); next.disabled = [...off]; }
    else if (a === 'keep') { const n = Math.round(+b.days); if (!(n >= 30 && n <= 730)) return json({ ok: false, err: 'Keep between 30 and 730 days.' }, 400); next.keepDays = n; }
    else return json({ ok: false, err: 'unknown action' }, 400);
    await store.setJSON('cfg', next);
    const { action, ...detail } = b;
    await audit(store, who.n, a, detail);
    return json({ ok: true, cfg: next });
  }
  return json({ ok: false, err: 'not found' }, 404);
}
