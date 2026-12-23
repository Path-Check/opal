// Opal account directory: patients, clinicians, sites and clinician access requests.
// Admins manage account details here. Health records are never stored or shown in this directory.
const enc = new TextEncoder();
const rid = (p) => p + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const clip = (v, n = 120) => String(v ?? '').trim().slice(0, n);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ROLES = ['Physician', 'Nurse practitioner', 'Physician assistant', 'Nurse', 'Social worker', 'Case manager', 'Front desk / records', 'Clinic admin', 'Other'];
export const SITE_TYPES = ['Clinic', 'Hospital', 'Street medicine', 'Shelter', 'Pharmacy', 'Social services', 'Other'];
const empty = () => ({ v: 1, patients: [], clinicians: [], sites: [], requests: [] });

export async function hashPassword(pw, salt) {
  salt = salt || [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 210000, hash: 'SHA-256' }, key, 256);
  return { alg: 'pbkdf2-sha256', iter: 210000, salt, hash: [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('') };
}
const token = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'[b % 57]).join('');

export async function getDir(store) { return { ...empty(), ...((await store.get('dir', { type: 'json' })) || {}) }; }
const saveDir = (store, d) => store.setJSON('dir', d);
// What the admin page sees: no password hashes.
export const publicDir = (d) => ({
  patients: d.patients.map(({ pw, ...p }) => ({ ...p, hasPassword: !!pw })),
  clinicians: d.clinicians.map(({ pw, ...c }) => ({ ...c, hasPassword: !!c.pw })),
  sites: d.sites, requests: d.requests, roles: ROLES, siteTypes: SITE_TYPES,
});

function patientFields(b) {
  const p = { first: clip(b.first, 60), last: clip(b.last, 60), email: clip(b.email, 120).toLowerCase(), phone: clip(b.phone, 30) };
  if (!p.first || !p.last) throw new Error('Enter a first and last name.');
  if (!p.email && !p.phone) throw new Error('Enter an email address or phone number.');
  if (p.email && !EMAIL.test(p.email)) throw new Error('That email address doesn’t look right.');
  return p;
}
function clinicianFields(b, d) {
  const c = { first: clip(b.first, 60), last: clip(b.last, 60), email: clip(b.email, 120).toLowerCase(), phone: clip(b.phone, 30), role: clip(b.role, 40), npi: clip(b.npi, 10), sites: [...new Set((b.sites || []).filter((s) => d.sites.some((x) => x.id === s)))] };
  if (!c.first || !c.last) throw new Error('Enter a first and last name.');
  if (!EMAIL.test(c.email)) throw new Error('Enter a valid work email.');
  if (c.npi && !/^\d{10}$/.test(c.npi)) throw new Error('An NPI is 10 digits.');
  if (!ROLES.includes(c.role)) c.role = 'Other';
  return c;
}
const dupe = (list, email, id) => email && list.some((x) => x.email === email && x.id !== id);

// Admin actions. Returns { dir, detail, out } or throws an Error with a plain message.
export async function editDir(store, b, who) {
  const d = await getDir(store);
  const now = Date.now();
  const L = b.kind === 'patient' ? d.patients : b.kind === 'clinician' ? d.clinicians : null;
  const find = (id) => { const x = (L || []).find((y) => y.id === id); if (!x) throw new Error('That account no longer exists.'); return x; };
  const ids = (b.ids || (b.id ? [b.id] : [])).slice(0, 2000);
  let out = {}, detail = { kind: b.kind, count: ids.length };
  switch (b.action) {
    case 'add': {
      if (b.kind === 'site') {
        const s = { id: rid('s'), name: clip(b.name, 80), type: SITE_TYPES.includes(b.type) ? b.type : 'Clinic', city: clip(b.city, 60), address: clip(b.address, 140), created: now };
        if (!s.name) throw new Error('Enter the site’s name.');
        if (d.sites.some((x) => x.name.toLowerCase() === s.name.toLowerCase())) throw new Error('A site with that name already exists.');
        d.sites.push(s); detail = { kind: 'site', name: s.name }; out.id = s.id; break;
      }
      const x = b.kind === 'patient' ? patientFields(b) : clinicianFields(b, d);
      if (dupe(L, x.email)) throw new Error('An account with that email already exists.');
      const acct = { id: rid(b.kind === 'patient' ? 'p' : 'c'), ...x, status: b.kind === 'patient' ? 'invited' : 'active', created: now, lastActive: null, addedBy: who };
      if (b.kind === 'patient') Object.assign(acct, { clear: false, helpers: 0 });
      L.push(acct); detail = { kind: b.kind, name: `${acct.first} ${acct.last}` }; out.id = acct.id; break;
    }
    case 'update': {
      if (b.kind === 'site') {
        const s = d.sites.find((y) => y.id === b.id); if (!s) throw new Error('That site no longer exists.');
        const name = clip(b.name, 80); if (!name) throw new Error('Enter the site’s name.');
        if (d.sites.some((x) => x.id !== s.id && x.name.toLowerCase() === name.toLowerCase())) throw new Error('A site with that name already exists.');
        Object.assign(s, { name, type: SITE_TYPES.includes(b.type) ? b.type : s.type, city: clip(b.city, 60), address: clip(b.address, 140) });
        detail = { kind: 'site', name }; break;
      }
      const a = find(b.id);
      const x = b.kind === 'patient' ? patientFields({ ...a, ...b }) : clinicianFields({ ...a, ...b }, d);
      if (dupe(L, x.email, a.id)) throw new Error('An account with that email already exists.');
      Object.assign(a, x, { updated: now }); detail = { kind: b.kind, name: `${a.first} ${a.last}` }; break;
    }
    case 'disable': case 'enable':
      for (const id of ids) { const a = find(id); a.status = b.action === 'disable' ? 'disabled' : (a.pw || b.kind === 'clinician' ? 'active' : 'invited'); a.updated = now; }
      if (b.reason) detail.reason = clip(b.reason, 200); break;
    case 'delete': {
      if (b.kind === 'site') {
        const s = d.sites.find((y) => y.id === b.id); if (!s) throw new Error('That site no longer exists.');
        d.sites = d.sites.filter((y) => y.id !== s.id); d.clinicians.forEach((c) => { c.sites = c.sites.filter((x) => x !== s.id); });
        detail = { kind: 'site', name: s.name }; break;
      }
      const set = new Set(ids);
      if (b.kind === 'patient') d.patients = d.patients.filter((y) => !set.has(y.id)); else d.clinicians = d.clinicians.filter((y) => !set.has(y.id));
      detail.reason = clip(b.reason, 200); break;
    }
    case 'reset': {
      const a = find(b.id); const t = token();
      await store.setJSON(`reset/${t}`, { kind: b.kind, id: a.id, exp: now + 24 * 3.6e6, by: who });
      out = { token: t, email: a.email, phone: a.phone, name: a.first, kind: b.kind }; detail = { kind: b.kind, name: `${a.first} ${a.last}` }; break;
    }
    case 'addToSite': case 'removeFromSite': {
      if (!d.sites.some((s) => s.id === b.site)) throw new Error('Choose a site.');
      for (const id of ids) { const c = d.clinicians.find((y) => y.id === id); if (!c) continue; c.sites = b.action === 'addToSite' ? [...new Set([...c.sites, b.site])] : c.sites.filter((x) => x !== b.site); }
      detail.site = d.sites.find((s) => s.id === b.site).name; break;
    }
    case 'approve': {
      const r = d.requests.find((y) => y.id === b.id); if (!r) throw new Error('That request is gone.');
      const sites = (b.sites || []).filter((s) => d.sites.some((x) => x.id === s));
      if (!sites.length) throw new Error('Choose at least one site for this clinician.');
      if (dupe(d.clinicians, r.email)) throw new Error('A clinician with that email already exists. Decline this request and add them to the site instead.');
      const [first, ...rest] = r.name.split(' ');
      const c = { id: rid('c'), first, last: rest.join(' ') || '-', email: r.email, phone: r.phone, role: ROLES.includes(r.role) ? r.role : 'Other', npi: r.npi, sites, status: 'active', created: now, lastActive: null, addedBy: who, fromRequest: r.org };
      d.clinicians.push(c); d.requests = d.requests.filter((y) => y.id !== r.id);
      const t = token(); await store.setJSON(`reset/${t}`, { kind: 'clinician', id: c.id, exp: now + 72 * 3.6e6, by: who, welcome: true });
      out = { id: c.id, token: t, email: c.email, name: first, kind: 'clinician' }; detail = { kind: 'request', name: r.name, sites: sites.length }; break;
    }
    case 'decline': {
      const r = d.requests.find((y) => y.id === b.id); if (!r) throw new Error('That request is gone.');
      d.requests = d.requests.filter((y) => y.id !== r.id); detail = { kind: 'request', name: r.name, reason: clip(b.reason, 200) }; break;
    }
    default: throw new Error('Unknown action.');
  }
  await saveDir(store, d);
  return { dir: publicDir(d), detail, out };
}

// From the app's "Request clinician access" form. Public, so it is size-limited and never returns data.
export async function addRequest(store, b, ip) {
  const lockKey = 'reqlock/' + String(ip).replace(/[^0-9a-fA-F:.]/g, '_');
  const lk = (await store.get(lockKey, { type: 'json' })) || { n: 0, t: 0 };
  if (lk.n >= 5 && Date.now() - lk.t < 36e5) throw new Error('Too many requests. Try again later.');
  const r = { id: rid('r'), name: clip(b.name, 120), role: clip(b.role, 40), npi: clip(b.npi, 10), org: clip(b.org, 120), email: clip(b.email, 120).toLowerCase(), phone: clip(b.phone, 30), created: Date.now() };
  if (!r.name || !r.org || !EMAIL.test(r.email)) throw new Error('Missing details.');
  if (r.npi && !/^\d{10}$/.test(r.npi)) r.npi = '';
  const d = await getDir(store);
  if (d.requests.length >= 500) throw new Error('The request list is full.');
  if (!d.requests.some((x) => x.email === r.email)) d.requests.push(r);
  await saveDir(store, d);
  await store.setJSON(lockKey, { n: Date.now() - lk.t < 36e5 ? lk.n + 1 : 1, t: Date.now() });
}

// Password reset links made by an admin. Public: check a link, then set a new password with it.
export async function checkReset(store, t) {
  if (!/^[A-Za-z0-9]{24}$/.test(t || '')) return null;
  const r = await store.get(`reset/${t}`, { type: 'json' });
  if (!r || r.exp < Date.now()) return null;
  const d = await getDir(store);
  const a = (r.kind === 'patient' ? d.patients : d.clinicians).find((x) => x.id === r.id);
  if (!a || a.status === 'disabled') return null;
  return { r, a, d };
}
export async function useReset(store, t, pw) {
  const got = await checkReset(store, t);
  if (!got) throw new Error('This link has expired or was already used. Ask PathCheck support for a new one.');
  if (typeof pw !== 'string' || pw.length < 10 || pw.length > 200) throw new Error('Use at least 10 characters.');
  got.a.pw = await hashPassword(pw); got.a.pwSet = Date.now(); if (got.a.status === 'invited') got.a.status = 'active';
  await saveDir(store, got.d); await store.delete(`reset/${t}`);
  return { kind: got.r.kind, first: got.a.first };
}
