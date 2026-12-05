// Dokan — Bangla e-commerce with cash on delivery. Zero dependencies: `node server.js`.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const db = require('./lib/db');

const PORT = Number(process.env.PORT) || 5189;
const PUBLIC = path.join(__dirname, 'public');
const MAX_BODY = 12 * 1024 * 1024; // room for a few base64 images
const ORDER_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.avif': 'image/avif',
};

// ---------- sessions & rate limiting ----------
const sessions = new Map(); // token -> expiry
const SESSION_MS = 7 * 86400000;
const attempts = new Map(); // ip -> { n, until }
const orderHits = new Map(); // ip -> [timestamps]

function newSession() {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, Date.now() + SESSION_MS);
  return token;
}
function isAdmin(req) {
  const token = parseCookies(req).dk_admin;
  const exp = token && sessions.get(token);
  if (!exp) return false;
  if (exp < Date.now()) { sessions.delete(token); return false; }
  return true;
}
function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
const ipOf = (req) => (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress;

// ---------- helpers ----------
function send(res, status, data, headers = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(body);
}
const fail = (res, status, message) => send(res, status, { error: message });

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(Object.assign(new Error('ফাইল খুব বড়'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch { reject(Object.assign(new Error('অবৈধ ডেটা'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

const str = (v, max = 500) => String(v ?? '').trim().slice(0, max);
const num = (v, min = 0) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= min ? n : min; };
// Accept Bangla digits too: ০১৭১১... -> 01711...
const normDigits = (s) => String(s || '').replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
const normPhone = (s) => normDigits(s).replace(/[^\d]/g, '').replace(/^(?:88)?(01\d{9})$/, '$1');

const publicProduct = (p) => {
  const { sold, ...rest } = p; // keep sales numbers private
  return { ...rest, soldOut: p.stock <= 0 };
};

function cleanProduct(body, existing = {}) {
  const images = Array.isArray(body.images) ? body.images.map((s) => str(s, 2000)).filter(Boolean).slice(0, 10) : existing.images || [];
  const options = Array.isArray(body.options)
    ? body.options.map((o) => ({ name: str(o.name, 40), values: (o.values || []).map((v) => str(v, 40)).filter(Boolean).slice(0, 30) }))
        .filter((o) => o.name && o.values.length).slice(0, 4)
    : existing.options || [];
  return {
    ...existing,
    title: str(body.title ?? existing.title, 160),
    description: str(body.description ?? existing.description, 8000),
    category: str(body.category ?? existing.category, 60),
    price: num(body.price ?? existing.price),
    comparePrice: num(body.comparePrice ?? existing.comparePrice),
    stock: num(body.stock ?? existing.stock),
    badge: str(body.badge ?? existing.badge, 30),
    featured: Boolean(body.featured ?? existing.featured),
    active: Boolean(body.active ?? existing.active ?? true),
    images, options,
  };
}

const SETTING_FIELDS = {
  storeName: 80, tagline: 160, logoText: 40, logoImage: 2000, accent: 20, phone: 40, whatsapp: 20, email: 120, address: 300,
  facebook: 300, instagram: 300, heroEyebrow: 80, heroTitle: 160, heroSubtitle: 400, promoTitle: 120, promoText: 300,
  promoImage: 2000, promoEnds: 30, aboutText: 1500,
};

// ---------- API ----------
async function api(req, res, url) {
  const data = db.load();
  const p = url.pathname;
  const m = req.method;

  // Public
  if (p === '/api/store' && m === 'GET') {
    const counts = {};
    for (const pr of data.products) if (pr.active) counts[pr.category] = (counts[pr.category] || 0) + 1;
    return send(res, 200, { settings: data.settings, categories: data.categories.map((c) => ({ ...c, count: counts[c.id] || 0 })) });
  }

  if (p === '/api/products' && m === 'GET') {
    let list = data.products.filter((x) => x.active);
    const cat = url.searchParams.get('category');
    const q = (url.searchParams.get('q') || '').toLowerCase().trim();
    if (cat) list = list.filter((x) => x.category === cat);
    if (url.searchParams.get('featured')) list = list.filter((x) => x.featured);
    if (q) list = list.filter((x) => (x.title + ' ' + x.description).toLowerCase().includes(q));
    const sort = url.searchParams.get('sort') || 'new';
    const sorters = {
      new: (a, b) => b.createdAt - a.createdAt,
      popular: (a, b) => (b.sold || 0) - (a.sold || 0),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      discount: (a, b) => disc(b) - disc(a),
    };
    list = [...list].sort(sorters[sort] || sorters.new);
    return send(res, 200, list.map(publicProduct));
  }

  let mm;
  if ((mm = p.match(/^\/api\/products\/([\w-]+)$/)) && m === 'GET') {
    const pr = data.products.find((x) => x.id === mm[1] && x.active);
    if (!pr) return fail(res, 404, 'পণ্যটি পাওয়া যায়নি');
    return send(res, 200, publicProduct(pr));
  }

  if (p === '/api/orders' && m === 'POST') {
    const ip = ipOf(req);
    const hits = (orderHits.get(ip) || []).filter((t) => t > Date.now() - 600000);
    if (hits.length >= 10) return fail(res, 429, 'অনেকগুলো অর্ডার করা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন');
    const body = await readBody(req);
    const c = body.customer || {};
    const customer = {
      name: str(c.name, 80), phone: normPhone(c.phone), district: str(c.district, 40),
      address: str(c.address, 400), note: str(c.note, 500),
    };
    if (customer.name.length < 2) return fail(res, 400, 'আপনার নাম লিখুন');
    if (!/^01[3-9]\d{8}$/.test(customer.phone)) return fail(res, 400, 'সঠিক মোবাইল নম্বর দিন (১১ ডিজিট)');
    if (!customer.district) return fail(res, 400, 'জেলা নির্বাচন করুন');
    if (customer.address.length < 5) return fail(res, 400, 'পূর্ণ ঠিকানা লিখুন');
    if (!Array.isArray(body.items) || !body.items.length) return fail(res, 400, 'কার্ট খালি');

    // Re-price everything from the server's own data; never trust client prices.
    const items = [];
    for (const it of body.items.slice(0, 50)) {
      const pr = data.products.find((x) => x.id === it.productId && x.active);
      if (!pr) return fail(res, 400, 'একটি পণ্য আর পাওয়া যাচ্ছে না, কার্ট আপডেট করুন');
      const qty = Math.min(num(it.qty, 1), 20);
      if (pr.stock < qty) return fail(res, 400, `"${pr.title}" স্টকে যথেষ্ট নেই`);
      const options = {};
      for (const o of pr.options || []) {
        const v = it.options && it.options[o.name];
        if (!o.values.includes(v)) return fail(res, 400, `"${pr.title}" এর ${o.name} নির্বাচন করুন`);
        options[o.name] = v;
      }
      items.push({ productId: pr.id, title: pr.title, image: pr.images[0] || '', price: pr.price, qty, options });
    }
    const s = data.settings;
    const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
    const inside = customer.district === 'ঢাকা';
    const delivery = s.freeDeliveryMin && subtotal >= s.freeDeliveryMin ? 0 : inside ? s.deliveryInsideDhaka : s.deliveryOutsideDhaka;

    for (const it of items) {
      const pr = data.products.find((x) => x.id === it.productId);
      pr.stock -= it.qty; pr.sold = (pr.sold || 0) + it.qty;
    }
    data.counters.order += 1;
    const order = {
      id: String(data.counters.order), createdAt: Date.now(), status: 'pending', customer, items,
      subtotal, delivery, total: subtotal + delivery, payment: 'cod', history: [{ status: 'pending', at: Date.now() }],
    };
    data.orders.unshift(order);
    db.save();
    hits.push(Date.now()); orderHits.set(ip, hits);
    return send(res, 201, { id: order.id, total: order.total, delivery, subtotal });
  }

  if (p === '/api/orders/track' && m === 'GET') {
    const oid = normDigits(url.searchParams.get('id')).replace(/\D/g, '');
    const phone = normPhone(url.searchParams.get('phone'));
    const o = data.orders.find((x) => x.id === oid && x.customer.phone === phone);
    if (!o) return fail(res, 404, 'এই নম্বর ও মোবাইল দিয়ে কোনো অর্ডার পাওয়া যায়নি');
    return send(res, 200, { id: o.id, status: o.status, createdAt: o.createdAt, total: o.total, items: o.items, history: o.history });
  }

  // Admin auth
  if (p === '/api/admin/login' && m === 'POST') {
    const ip = ipOf(req);
    const a = attempts.get(ip) || { n: 0, until: 0 };
    if (a.until > Date.now()) return fail(res, 429, 'অনেকবার ভুল হয়েছে, ১৫ মিনিট পর চেষ্টা করুন');
    const body = await readBody(req);
    if (!db.verifyPassword(body.password || '', data.admin.passwordHash)) {
      a.n += 1; if (a.n >= 8) { a.until = Date.now() + 900000; a.n = 0; }
      attempts.set(ip, a);
      return fail(res, 401, 'পাসওয়ার্ড সঠিক নয়');
    }
    attempts.delete(ip);
    const token = newSession();
    const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
    return send(res, 200, { ok: true }, { 'Set-Cookie': `dk_admin=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_MS / 1000}${secure}` });
  }
  if (p === '/api/admin/logout' && m === 'POST') {
    sessions.delete(parseCookies(req).dk_admin);
    return send(res, 200, { ok: true }, { 'Set-Cookie': 'dk_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0' });
  }

  if (!p.startsWith('/api/admin/')) return fail(res, 404, 'পাওয়া যায়নি');
  if (!isAdmin(req)) return fail(res, 401, 'লগইন করুন');

  // Admin (authenticated)
  if (p === '/api/admin/me') return send(res, 200, { ok: true, defaultPassword: db.verifyPassword('admin123', data.admin.passwordHash) });

  if (p === '/api/admin/stats' && m === 'GET') {
    const live = data.orders.filter((o) => o.status !== 'cancelled');
    const startToday = new Date(); startToday.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const from = startToday.getTime() - i * 86400000, to = from + 86400000;
      const dayOrders = live.filter((o) => o.createdAt >= from && o.createdAt < to);
      days.push({ date: from, orders: dayOrders.length, revenue: dayOrders.reduce((s, o) => s + o.total, 0) });
    }
    const byStatus = Object.fromEntries(ORDER_STATUSES.map((s) => [s, data.orders.filter((o) => o.status === s).length]));
    return send(res, 200, {
      revenue: data.orders.filter((o) => o.status === 'delivered').reduce((s, o) => s + o.total, 0),
      pipeline: live.filter((o) => o.status !== 'delivered').reduce((s, o) => s + o.total, 0),
      ordersToday: live.filter((o) => o.createdAt >= startToday.getTime()).length,
      totalOrders: data.orders.length,
      products: data.products.length,
      lowStock: data.products.filter((x) => x.active && x.stock <= 5).map((x) => ({ id: x.id, title: x.title, stock: x.stock, image: x.images[0] })),
      byStatus, days,
      top: [...data.products].sort((a, b) => (b.sold || 0) - (a.sold || 0)).slice(0, 5).map((x) => ({ id: x.id, title: x.title, sold: x.sold || 0, image: x.images[0], price: x.price })),
      recent: data.orders.slice(0, 6),
    });
  }

  if (p === '/api/admin/products' && m === 'GET') return send(res, 200, data.products);
  if (p === '/api/admin/products' && m === 'POST') {
    const body = await readBody(req);
    const prod = cleanProduct(body, { id: db.id('p'), createdAt: Date.now(), sold: 0, active: true });
    if (!prod.title) return fail(res, 400, 'পণ্যের নাম দিন');
    if (!prod.price) return fail(res, 400, 'দাম দিন');
    data.products.unshift(prod); db.save();
    return send(res, 201, prod);
  }
  if ((mm = p.match(/^\/api\/admin\/products\/([\w-]+)$/))) {
    const idx = data.products.findIndex((x) => x.id === mm[1]);
    if (idx < 0) return fail(res, 404, 'পণ্যটি পাওয়া যায়নি');
    if (m === 'PUT') {
      const body = await readBody(req);
      const prod = cleanProduct(body, data.products[idx]);
      if (!prod.title) return fail(res, 400, 'পণ্যের নাম দিন');
      data.products[idx] = prod; db.save();
      return send(res, 200, prod);
    }
    if (m === 'DELETE') { data.products.splice(idx, 1); db.save(); return send(res, 200, { ok: true }); }
  }

  if (p === '/api/admin/orders' && m === 'GET') return send(res, 200, data.orders);
  if ((mm = p.match(/^\/api\/admin\/orders\/(\d+)$/))) {
    const o = data.orders.find((x) => x.id === mm[1]);
    if (!o) return fail(res, 404, 'অর্ডার পাওয়া যায়নি');
    if (m === 'PUT') {
      const body = await readBody(req);
      if (body.status && ORDER_STATUSES.includes(body.status) && body.status !== o.status) {
        // Put stock back when an order is cancelled, take it again if un-cancelled.
        const sign = body.status === 'cancelled' ? 1 : o.status === 'cancelled' ? -1 : 0;
        if (sign) for (const it of o.items) {
          const pr = data.products.find((x) => x.id === it.productId);
          if (pr) { pr.stock = Math.max(0, pr.stock + sign * it.qty); pr.sold = Math.max(0, (pr.sold || 0) - sign * it.qty); }
        }
        o.status = body.status; o.history.push({ status: body.status, at: Date.now() });
      }
      if (body.adminNote !== undefined) o.adminNote = str(body.adminNote, 1000);
      db.save();
      return send(res, 200, o);
    }
    if (m === 'DELETE') { data.orders.splice(data.orders.indexOf(o), 1); db.save(); return send(res, 200, { ok: true }); }
  }

  if (p === '/api/admin/settings' && m === 'PUT') {
    const body = await readBody(req);
    const s = data.settings;
    for (const [k, max] of Object.entries(SETTING_FIELDS)) if (body[k] !== undefined) s[k] = str(body[k], max);
    for (const k of ['deliveryInsideDhaka', 'deliveryOutsideDhaka', 'freeDeliveryMin']) if (body[k] !== undefined) s[k] = num(body[k]);
    if (Array.isArray(body.announcements)) s.announcements = body.announcements.map((a) => str(a, 120)).filter(Boolean).slice(0, 8);
    if (Array.isArray(body.reviews)) s.reviews = body.reviews.map((r) => ({ name: str(r.name, 60), city: str(r.city, 60), text: str(r.text, 400) })).filter((r) => r.name && r.text).slice(0, 30);
    if (Array.isArray(body.faqs)) s.faqs = body.faqs.map((f) => ({ q: str(f.q, 200), a: str(f.a, 1500) })).filter((f) => f.q && f.a).slice(0, 30);
    if (Array.isArray(body.heroImages)) s.heroImages = body.heroImages.map((a) => str(a, 2000)).filter(Boolean).slice(0, 3);
    db.save();
    return send(res, 200, s);
  }

  if (p === '/api/admin/categories' && m === 'PUT') {
    const body = await readBody(req);
    if (!Array.isArray(body.categories)) return fail(res, 400, 'অবৈধ ডেটা');
    const seen = new Set();
    data.categories = body.categories.map((c) => ({
      id: (str(c.id, 40) || db.id('c')).replace(/[^\w-]/g, ''),
      name: str(c.name, 60), tagline: str(c.tagline, 120), image: str(c.image, 2000),
    })).filter((c) => c.name && c.id && !seen.has(c.id) && seen.add(c.id));
    db.save();
    return send(res, 200, data.categories);
  }

  if (p === '/api/admin/password' && m === 'PUT') {
    const body = await readBody(req);
    if (!db.verifyPassword(body.current || '', data.admin.passwordHash)) return fail(res, 400, 'বর্তমান পাসওয়ার্ড সঠিক নয়');
    if (String(body.next || '').length < 6) return fail(res, 400, 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');
    data.admin.passwordHash = db.hashPassword(body.next); db.save();
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/upload' && m === 'POST') {
    const body = await readBody(req);
    const match = /^data:image\/(png|jpe?g|webp|gif|avif);base64,([A-Za-z0-9+/=]+)$/.exec(body.dataUrl || '');
    if (!match) return fail(res, 400, 'শুধু ছবি (JPG, PNG, WEBP) আপলোড করা যাবে');
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const name = `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
    fs.writeFileSync(path.join(db.UPLOAD_DIR, name), Buffer.from(match[2], 'base64'));
    return send(res, 201, { url: `/uploads/${name}` });
  }

  return fail(res, 404, 'পাওয়া যায়নি');
}

const disc = (x) => (x.comparePrice > x.price ? (x.comparePrice - x.price) / x.comparePrice : 0);

// ---------- static files ----------
function serveFile(res, file, cache) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return notFound(res);
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff',
    });
    fs.createReadStream(file).pipe(res);
  });
}
function notFound(res) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('পাওয়া যায়নি'); }

function safeJoin(root, rel) {
  const full = path.join(root, path.normalize(decodeURIComponent(rel)).replace(/^([/\\])+/, ''));
  return full.startsWith(root) ? full : null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://local');
  try {
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return notFound(res);

    if (url.pathname.startsWith('/uploads/')) {
      const f = safeJoin(db.UPLOAD_DIR, url.pathname.slice('/uploads/'.length));
      return f ? serveFile(res, f, 'public, max-age=31536000, immutable') : notFound(res);
    }
    const f = safeJoin(PUBLIC, url.pathname);
    if (f && path.extname(f) && fs.existsSync(f)) return serveFile(res, f, 'no-cache');
    // App shells: admin panel and storefront are single-page apps.
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) return serveFile(res, path.join(PUBLIC, 'admin', 'index.html'), 'no-cache');
    if (path.extname(url.pathname)) return notFound(res);
    return serveFile(res, path.join(PUBLIC, 'index.html'), 'no-cache');
  } catch (e) {
    if (!res.headersSent) fail(res, e.status || 500, e.status ? e.message : 'সার্ভারে সমস্যা হয়েছে');
    if (!e.status) console.error(e);
  }
});

db.load();
server.listen(PORT, () => {
  console.log(`দোকান চালু: http://localhost:${PORT}  |  অ্যাডমিন: http://localhost:${PORT}/admin`);
});
