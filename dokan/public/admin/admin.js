/* দোকান — admin panel */
(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = new Intl.NumberFormat('bn-BD');
const bn = (n) => nf.format(n);
const taka = (n) => '৳' + bn(n);
const bnDigits = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const enDigits = (s) => String(s).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
const dateFmt = (t, opts = { dateStyle: 'medium', timeStyle: 'short' }) => new Date(t).toLocaleString('bn-BD', opts);
const ago = (t) => {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'এইমাত্র';
  if (s < 3600) return `${bn(Math.floor(s / 60))} মিনিট আগে`;
  if (s < 86400) return `${bn(Math.floor(s / 3600))} ঘণ্টা আগে`;
  if (s < 86400 * 7) return `${bn(Math.floor(s / 86400))} দিন আগে`;
  return dateFmt(t, { dateStyle: 'medium' });
};

const I = {
  home: '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  orders: '<path d="M6 3h12l1 4H5z"/><path d="M5 7h14v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 11h6M9 15h4"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  out: '<path d="M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  up: '<path d="m15 18-6-6 6-6"/>',
  down: '<path d="m9 18 6-6-6-6"/>',
  img: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-3"/><path d="M7 14h10v7H7z"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  today: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
};
const ic = (n, s = 20, sw = 1.8) => `<svg class="icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

const STATUS = { pending: 'অপেক্ষমাণ', confirmed: 'কনফার্মড', shipped: 'পাঠানো হয়েছে', delivered: 'ডেলিভারড', cancelled: 'বাতিল' };
const STATUS_COLOR = { pending: 'var(--warn)', confirmed: 'var(--blue)', shipped: '#8a4fff', delivered: 'var(--ok)', cancelled: 'var(--bad)' };
const badge = (s) => `<span class="badge s-${s}">${STATUS[s]}</span>`;

const A = { settings: null, categories: [], products: [], orders: [], me: null };

async function api(path, opts = {}) {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', ...opts, body: opts.body && JSON.stringify(opts.body) });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !path.endsWith('/login')) { renderLogin(); throw new Error('লগইন করুন'); }
  if (!res.ok) throw new Error(data.error || 'সমস্যা হয়েছে');
  return data;
}

function toast(msg, bad) {
  const t = document.createElement('div');
  t.className = 'toast' + (bad ? ' bad' : '');
  t.innerHTML = `<i>${ic(bad ? 'x' : 'check', 15, 2.5)}</i>${esc(msg)}`;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2600);
}

function confirmBox(title, text, okLabel = 'মুছে ফেলুন') {
  return new Promise((resolve) => {
    const ov = document.createElement('div'); ov.className = 'overlay';
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="row"><button class="btn ghost" data-r="0">বাতিল</button><button class="btn danger" data-r="1">${esc(okLabel)}</button></div>`;
    const done = (v) => { ov.remove(); m.remove(); resolve(v); };
    ov.onclick = () => done(false);
    m.onclick = (e) => { const b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); };
    document.body.append(ov, m);
    $('[data-r="1"]', m).focus();
  });
}

// Resize in the browser before upload so stores stay fast on mobile data.
async function uploadImage(file, max = 1600) {
  if (!file.type.startsWith('image/')) throw new Error('শুধু ছবি আপলোড করুন');
  let dataUrl;
  if (file.type === 'image/gif') {
    dataUrl = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); });
  } else {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    dataUrl = c.toDataURL('image/webp', 0.85);
    if (!dataUrl.startsWith('data:image/webp')) dataUrl = c.toDataURL('image/jpeg', 0.85);
  }
  const { url } = await api('/api/admin/upload', { method: 'POST', body: { dataUrl } });
  return url;
}
function pickFiles(multiple = true) {
  return new Promise((resolve) => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = multiple;
    inp.onchange = () => resolve([...inp.files]);
    inp.click();
  });
}

// ---------------- login ----------------
function renderLogin() {
  $('#root').innerHTML = `
  <div class="login">
    <span class="blob b1"></span><span class="blob b2"></span>
    <form class="login-card" id="loginForm">
      <div class="mark">${ic('lock', 26)}</div>
      <h1>অ্যাডমিন প্যানেল</h1>
      <p>আপনার দোকান পরিচালনা করতে লগইন করুন</p>
      <div class="field"><label for="pw">পাসওয়ার্ড</label><input class="input" id="pw" type="password" autocomplete="current-password" required autofocus></div>
      <button class="btn accent block" style="height:50px">লগইন করুন</button>
      <a href="/" class="muted" style="display:block;text-align:center;margin-top:18px;font-size:14px">← স্টোরে ফিরে যান</a>
    </form>
  </div>`;
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('button', e.target); btn.disabled = true;
    try {
      await api('/api/admin/login', { method: 'POST', body: { password: $('#pw').value } });
      await boot();
    } catch (err) {
      toast(err.message, true); btn.disabled = false;
      const c = $('.login-card'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
    }
  });
}

// ---------------- shell ----------------
const NAV = [['dashboard', 'ড্যাশবোর্ড', 'home'], ['orders', 'অর্ডার', 'orders'], ['products', 'পণ্য', 'box'], ['categories', 'ক্যাটাগরি', 'grid'], ['settings', 'সেটিংস', 'cog']];
function renderShell() {
  const pending = A.orders.filter((o) => o.status === 'pending').length;
  $('#root').innerHTML = `
  <div class="app">
    <aside class="side">
      <div class="brand"><span class="mk">${ic('box', 20, 2)}</span><div>${esc(A.settings.storeName)}<small>অ্যাডমিন প্যানেল</small></div></div>
      <div class="label">মেনু</div>
      ${NAV.map(([k, t, i]) => `<a href="#/${k}" data-nav="${k}">${ic(i)}<span>${t}</span>${k === 'orders' && pending ? `<span class="pill">${bn(pending)}</span>` : ''}</a>`).join('')}
      <div class="bottom">
        <a href="/" target="_blank">${ic('ext')}<span>স্টোর দেখুন</span></a>
        <button class="nav-btn" id="logout">${ic('out')}<span>লগআউট</span></button>
      </div>
    </aside>
    <main class="main"><div class="mobile-top"><b style="font-family:var(--head);font-size:18px">${esc(A.settings.storeName)}</b><div style="display:flex;gap:4px"><a class="icon-btn" href="/" target="_blank" aria-label="স্টোর দেখুন">${ic('ext')}</a><button class="icon-btn" id="logout2" aria-label="লগআউট">${ic('out')}</button></div></div><div id="view"></div></main>
  </div>
  <div class="invoice" id="invoice"></div>`;
  const logout = async () => { await api('/api/admin/logout', { method: 'POST' }).catch(() => {}); renderLogin(); };
  $('#logout').onclick = logout; $('#logout2').onclick = logout;
}

function topbar(title, sub = '', actions = '') {
  return `<div class="topbar"><div><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ''}</div><div class="actions">${actions}</div></div>`;
}

// ---------------- dashboard ----------------
async function viewDashboard(el) {
  const s = await api('/api/admin/stats');
  const max = Math.max(1, ...s.days.map((d) => d.revenue));
  const totalStatus = Math.max(1, Object.values(s.byStatus).reduce((a, b) => a + b, 0));
  const day = (t) => new Date(t).toLocaleDateString('bn-BD', { weekday: 'short' });
  el.innerHTML = `
    ${topbar('স্বাগতম 👋', dateFmt(Date.now(), { dateStyle: 'full' }), `<a href="#/products/new" class="btn accent">${ic('plus')} নতুন পণ্য</a>`)}
    ${A.me.defaultPassword ? `<div class="warn-banner">${ic('alert')}<span>আপনি এখনো ডিফল্ট পাসওয়ার্ড (admin123) ব্যবহার করছেন। নিরাপত্তার জন্য এখনই পরিবর্তন করুন।</span><a href="#/settings/password">পরিবর্তন করুন</a></div>` : ''}
    <div class="kpis">
      ${[['ডেলিভারড বিক্রি', taka(s.revenue), 'money', 'var(--ok)'], ['পাইপলাইনে আছে', taka(s.pipeline), 'clock', 'var(--warn)'], ['আজকের অর্ডার', bn(s.ordersToday), 'today', 'var(--accent)'], ['মোট পণ্য', bn(s.products), 'box', 'var(--blue)']]
        .map(([t, v, i, c], n) => `<div class="card kpi" style="--c:${c};--d:${n * 0.06}s"><div class="k-ic" style="background:color-mix(in srgb, ${c} 12%, white);color:${c}">${ic(i, 22)}</div><span>${t}</span><b>${v}</b></div>`).join('')}
    </div>
    <div class="dash-grid">
      <div class="card"><h3>গত ৭ দিনের বিক্রি <span class="muted" style="font-size:14px;font-weight:500">বাতিল ছাড়া</span></h3>
        <div class="chart">${s.days.map((d, i) => `<div class="col"><div class="bar${i === 6 ? ' today' : ''}" style="height:${Math.max(2, (d.revenue / max) * 100)}%;--d:${i * 0.06}s"><span class="tip">${taka(d.revenue)}<br>${bn(d.orders)}টি অর্ডার</span></div><small>${i === 6 ? 'আজ' : day(d.date)}</small></div>`).join('')}</div>
      </div>
      <div class="card"><h3>অর্ডার স্ট্যাটাস <a href="#/orders">সব দেখুন →</a></h3>
        <div class="status-list">${Object.entries(s.byStatus).map(([k, v]) => `<div class="status-row"><span>${STATUS[k]}</span><div class="trk"><i style="width:${(v / totalStatus) * 100}%;--c:${STATUS_COLOR[k]}"></i></div><b>${bn(v)}</b></div>`).join('')}</div>
      </div>
    </div>
    <div class="dash-grid">
      <div class="table-wrap">
        <div class="toolbar"><h3 style="flex:1;font-size:18px">সাম্প্রতিক অর্ডার</h3><a href="#/orders" class="btn ghost sm">সব অর্ডার</a></div>
        <div class="scroll-x">${ordersTable(s.recent)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="card"><h3>সর্বাধিক বিক্রিত</h3><div class="mini-list">${s.top.map((p) => `<a href="#/products/${p.id}" class="mini"><img src="${esc(p.image)}" alt=""><div class="t"><b>${esc(p.title)}</b><small>${taka(p.price)}</small></div><span class="num">${bn(p.sold)}টি</span></a>`).join('')}</div></div>
        ${s.lowStock.length ? `<div class="card"><h3>স্টক কম ${ic('alert', 18)}</h3><div class="mini-list">${s.lowStock.map((p) => `<a href="#/products/${p.id}" class="mini"><img src="${esc(p.image)}" alt=""><div class="t"><b>${esc(p.title)}</b></div><span class="badge" style="--c:${p.stock ? 'var(--warn)' : 'var(--bad)'}">${p.stock ? bn(p.stock) + 'টি' : 'শেষ'}</span></a>`).join('')}</div></div>` : ''}
      </div>
    </div>`;
  bindOrderRows(el);
}

// ---------------- orders ----------------
function ordersTable(list) {
  if (!list.length) return `<div class="empty">${ic('orders')}কোনো অর্ডার নেই</div>`;
  return `<table><thead><tr><th>অর্ডার</th><th>গ্রাহক</th><th class="hide-sm">জেলা</th><th>মোট</th><th>স্ট্যাটাস</th><th class="hide-sm">সময়</th></tr></thead><tbody>
    ${list.map((o, i) => `<tr class="click" data-order="${o.id}" style="--d:${Math.min(i, 15) * 0.03}s">
      <td class="num">#${bnDigits(o.id)}</td>
      <td><b style="font-family:var(--head);font-weight:600">${esc(o.customer.name)}</b><br><small class="muted">${bnDigits(esc(o.customer.phone))}</small></td>
      <td class="hide-sm">${esc(o.customer.district)}</td>
      <td class="num">${taka(o.total)}</td>
      <td>${badge(o.status)}</td>
      <td class="hide-sm muted" style="white-space:nowrap">${ago(o.createdAt)}</td>
    </tr>`).join('')}</tbody></table>`;
}
function bindOrderRows(el) {
  $$('[data-order]', el).forEach((tr) => tr.addEventListener('click', () => openOrder(tr.dataset.order)));
}

async function viewOrders(el, arg) {
  A.orders = await api('/api/admin/orders');
  let filter = 'all', q = '';
  const counts = { all: A.orders.length };
  for (const k of Object.keys(STATUS)) counts[k] = A.orders.filter((o) => o.status === k).length;
  el.innerHTML = `
    ${topbar('অর্ডার', `মোট ${bn(A.orders.length)}টি অর্ডার · সব ক্যাশ অন ডেলিভারি`, `<button class="btn ghost" id="csv">${ic('download')} CSV ডাউনলোড</button>`)}
    <div class="table-wrap">
      <div class="toolbar">
        <div class="seg" id="seg">${[['all', 'সব'], ...Object.entries(STATUS)].map(([k, t]) => `<button data-f="${k}" class="${k === 'all' ? 'on' : ''}">${t}<small>${bn(counts[k])}</small></button>`).join('')}</div>
        <label class="search-in grow">${ic('search', 18)}<input class="input" id="oq" placeholder="নাম, ফোন বা অর্ডার নম্বর"></label>
      </div>
      <div class="scroll-x" id="otable"></div>
    </div>`;
  const list = () => A.orders.filter((o) => (filter === 'all' || o.status === filter) &&
    (!q || o.id.includes(q) || o.customer.phone.includes(q) || o.customer.name.toLowerCase().includes(q)));
  const draw = () => { $('#otable').innerHTML = ordersTable(list()); bindOrderRows($('#otable')); };
  $('#seg').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; $$('#seg button').forEach((x) => x.classList.toggle('on', x === b)); draw(); };
  $('#oq').oninput = (e) => { q = enDigits(e.target.value.trim().toLowerCase()); draw(); };
  $('#csv').onclick = () => exportCsv(list());
  draw();
  if (arg) openOrder(arg);
}

function exportCsv(list) {
  const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['অর্ডার নং', 'তারিখ', 'নাম', 'ফোন', 'জেলা', 'ঠিকানা', 'পণ্য', 'সাবটোটাল', 'ডেলিভারি', 'COD টাকা', 'স্ট্যাটাস', 'নোট']];
  for (const o of list) rows.push([o.id, new Date(o.createdAt).toLocaleString('en-GB'), o.customer.name, o.customer.phone, o.customer.district, o.customer.address,
    o.items.map((i) => `${i.title}${Object.values(i.options || {}).length ? ' (' + Object.values(i.options).join(', ') + ')' : ''} x${i.qty}`).join('; '),
    o.subtotal, o.delivery, o.total, STATUS[o.status], o.customer.note]);
  const blob = new Blob(['﻿' + rows.map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function closeDrawer() {
  const d = $('.drawer'); if (!d) return;
  d.classList.add('closing'); $('.overlay')?.remove();
  setTimeout(() => d.remove(), 280);
}
async function openOrder(id) {
  let o = A.orders.find((x) => x.id === id);
  if (!o) { A.orders = await api('/api/admin/orders'); o = A.orders.find((x) => x.id === id); }
  if (!o) return toast('অর্ডার পাওয়া যায়নি', true);
  $('.drawer')?.remove(); $('.overlay')?.remove();
  const ov = document.createElement('div'); ov.className = 'overlay'; ov.onclick = closeDrawer;
  const d = document.createElement('aside'); d.className = 'drawer';
  const wa = '88' + o.customer.phone;
  const draw = () => {
    const flow = ['pending', 'confirmed', 'shipped', 'delivered'];
    const idx = flow.indexOf(o.status);
    d.innerHTML = `
      <div class="drawer-head"><h2>অর্ডার #${bnDigits(o.id)}</h2>${badge(o.status)}<button class="icon-btn" data-close aria-label="বন্ধ">${ic('x')}</button></div>
      <div class="drawer-body">
        <div class="card" style="padding:18px">
          <div style="font-family:var(--head);font-weight:600;margin-bottom:10px">স্ট্যাটাস পরিবর্তন</div>
          <div class="stepper">${flow.map((st, i) => `<button data-st="${st}" class="${st === o.status ? 'on' : i < idx ? 'past' : ''}" style="--c:${STATUS_COLOR[st]}">${STATUS[st]}</button>`).join('')}</div>
          <button class="btn ${o.status === 'cancelled' ? '' : 'danger'} sm block" data-st="${o.status === 'cancelled' ? 'pending' : 'cancelled'}" style="margin-top:8px">${o.status === 'cancelled' ? 'অর্ডার পুনরায় চালু করুন' : 'অর্ডার বাতিল করুন'}</button>
        </div>
        <div class="card" style="padding:18px">
          <div class="info-grid">
            <div><small>গ্রাহক</small><b>${esc(o.customer.name)}</b></div>
            <div><small>মোবাইল</small><b>${bnDigits(esc(o.customer.phone))}</b></div>
            <div><small>জেলা</small><b>${esc(o.customer.district)}</b></div>
            <div><small>অর্ডারের সময়</small><b>${dateFmt(o.createdAt)}</b></div>
            <div style="grid-column:1/-1"><small>ঠিকানা</small><b>${esc(o.customer.address)}</b></div>
            ${o.customer.note ? `<div style="grid-column:1/-1"><small>গ্রাহকের নোট</small><b>${esc(o.customer.note)}</b></div>` : ''}
          </div>
          <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
            <a class="btn sm" href="tel:${esc(o.customer.phone)}">${ic('phone', 16)} কল করুন</a>
            <a class="btn ghost sm" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${ic('wa', 16)} হোয়াটসঅ্যাপ</a>
          </div>
        </div>
        <div class="card" style="padding:18px">
          ${o.items.map((it) => `<div class="line-item"><img src="${esc(it.image)}" alt=""><div class="t"><b>${esc(it.title)}</b><br><small class="muted">${Object.entries(it.options || {}).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(' · ')} ${bn(it.qty)} × ${taka(it.price)}</small></div><span class="num">${taka(it.qty * it.price)}</span></div>`).join('')}
          <div style="margin-top:10px">
            <div class="sum"><span class="muted">সাবটোটাল</span><span>${taka(o.subtotal)}</span></div>
            <div class="sum"><span class="muted">ডেলিভারি চার্জ</span><span>${o.delivery ? taka(o.delivery) : 'ফ্রি'}</span></div>
            <div class="sum total"><span>ক্যাশ সংগ্রহ করতে হবে</span><span>${taka(o.total)}</span></div>
          </div>
        </div>
        <div class="card" style="padding:18px">
          <div class="field" style="margin:0"><label for="anote">অভ্যন্তরীণ নোট (শুধু আপনি দেখবেন)</label><textarea class="input" id="anote" style="min-height:80px" placeholder="যেমন: কুরিয়ার ট্র্যাকিং নম্বর">${esc(o.adminNote || '')}</textarea></div>
          <button class="btn ghost sm" id="saveNote" style="margin-top:8px">নোট সেভ করুন</button>
        </div>
        <div class="card" style="padding:18px"><div style="font-family:var(--head);font-weight:600;margin-bottom:10px">ইতিহাস</div>
          <div class="history">${[...o.history].reverse().map((h) => `<div style="--c:${STATUS_COLOR[h.status]}"><i></i><b style="font-family:var(--head);font-weight:600">${STATUS[h.status]}</b><span class="muted">${dateFmt(h.at)}</span></div>`).join('')}</div></div>
      </div>
      <div class="drawer-foot">
        <button class="btn ghost" id="print">${ic('print')} ইনভয়েস প্রিন্ট</button>
        <button class="btn danger" id="delOrder" style="margin-left:auto">${ic('trash')} মুছুন</button>
      </div>`;
  };
  draw();
  d.addEventListener('click', async (e) => {
    if (e.target.closest('[data-close]')) return closeDrawer();
    const st = e.target.closest('[data-st]');
    if (st) {
      if (st.dataset.st === 'cancelled' && !(await confirmBox('অর্ডার বাতিল করবেন?', 'বাতিল করলে পণ্যগুলো আবার স্টকে যোগ হবে।', 'বাতিল করুন'))) return;
      try {
        const upd = await api('/api/admin/orders/' + o.id, { method: 'PUT', body: { status: st.dataset.st } });
        Object.assign(o, upd); draw(); toast(`স্ট্যাটাস: ${STATUS[o.status]}`); refreshAfterOrderChange();
      } catch (err) { toast(err.message, true); }
    }
    if (e.target.closest('#saveNote')) {
      await api('/api/admin/orders/' + o.id, { method: 'PUT', body: { adminNote: $('#anote', d).value } });
      o.adminNote = $('#anote', d).value; toast('নোট সেভ হয়েছে');
    }
    if (e.target.closest('#print')) printInvoice(o);
    if (e.target.closest('#delOrder')) {
      if (!(await confirmBox('অর্ডারটি মুছবেন?', 'এটি স্থায়ীভাবে মুছে যাবে এবং ফেরত আনা যাবে না। স্টক পরিবর্তন হবে না।'))) return;
      await api('/api/admin/orders/' + o.id, { method: 'DELETE' });
      A.orders = A.orders.filter((x) => x !== o); closeDrawer(); toast('অর্ডার মুছে ফেলা হয়েছে'); refreshAfterOrderChange();
    }
  });
  document.body.append(ov, d);
}
function refreshAfterOrderChange() {
  const pending = A.orders.filter((o) => o.status === 'pending').length;
  const link = $('[data-nav="orders"]');
  if (link) { $('.pill', link)?.remove(); if (pending) link.insertAdjacentHTML('beforeend', `<span class="pill">${bn(pending)}</span>`); }
  const r = route();
  if (r.view === 'orders' || r.view === 'dashboard') {
    // redraw list behind the drawer without closing it
    const keep = $('.drawer'); const ov = $('.overlay');
    VIEWS[r.view]($('#view')).then(() => { if (keep && !document.body.contains(keep)) document.body.append(ov, keep); });
  }
}

function printInvoice(o) {
  const s = A.settings;
  $('#invoice').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:24px">
      <div><h1 style="font-size:28px">${esc(s.storeName)}</h1><div>${esc(s.address)}<br>${esc(s.phone)}</div></div>
      <div style="text-align:right"><h2>ইনভয়েস #${bnDigits(o.id)}</h2><div>${dateFmt(o.createdAt)}</div><div style="margin-top:6px;padding:4px 10px;border:2px solid #000;display:inline-block;font-weight:700">ক্যাশ অন ডেলিভারি</div></div>
    </div>
    <div style="margin-bottom:20px"><b>প্রাপক:</b> ${esc(o.customer.name)} · ${bnDigits(esc(o.customer.phone))}<br>${esc(o.customer.address)}, ${esc(o.customer.district)}</div>
    <table style="width:100%;border-collapse:collapse"><thead><tr><th style="text-align:left">পণ্য</th><th>পরিমাণ</th><th style="text-align:right">দাম</th><th style="text-align:right">মোট</th></tr></thead><tbody>
      ${o.items.map((i) => `<tr><td>${esc(i.title)} ${Object.values(i.options || {}).map(esc).join(', ')}</td><td style="text-align:center">${bn(i.qty)}</td><td style="text-align:right">${taka(i.price)}</td><td style="text-align:right">${taka(i.price * i.qty)}</td></tr>`).join('')}
      <tr><td colspan="3" style="text-align:right">সাবটোটাল</td><td style="text-align:right">${taka(o.subtotal)}</td></tr>
      <tr><td colspan="3" style="text-align:right">ডেলিভারি</td><td style="text-align:right">${taka(o.delivery)}</td></tr>
      <tr><td colspan="3" style="text-align:right;font-size:18px"><b>সংগ্রহযোগ্য টাকা</b></td><td style="text-align:right;font-size:18px"><b>${taka(o.total)}</b></td></tr>
    </tbody></table>
    <p style="margin-top:30px;text-align:center">ধন্যবাদ! আবার কেনাকাটা করবেন।</p>`;
  window.print();
}

// ---------------- products ----------------
async function viewProducts(el) {
  A.products = await api('/api/admin/products');
  let q = '', cat = '';
  el.innerHTML = `
    ${topbar('পণ্য', `মোট ${bn(A.products.length)}টি পণ্য`, `<a href="#/products/new" class="btn accent">${ic('plus')} নতুন পণ্য যোগ করুন</a>`)}
    <div class="table-wrap">
      <div class="toolbar">
        <label class="search-in grow">${ic('search', 18)}<input class="input" id="pq" placeholder="পণ্য খুঁজুন"></label>
        <select class="select" id="pcat" style="width:auto;min-width:180px"><option value="">সব ক্যাটাগরি</option>${A.categories.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select>
      </div>
      <div id="plist"></div>
    </div>`;
  const draw = () => {
    const list = A.products.filter((p) => (!cat || p.category === cat) && (!q || p.title.toLowerCase().includes(q)));
    const catName = (id) => (A.categories.find((c) => c.id === id) || {}).name || '—';
    $('#plist').innerHTML = list.length ? `<div class="pgrid">${list.map((p, i) => `
      <div class="pcard${p.active ? '' : ' off'}" style="--d:${Math.min(i, 20) * 0.025}s">
        <a href="#/products/${p.id}" class="im">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="" loading="lazy">` : ''}
          ${p.stock <= 0 ? '<span class="badge" style="--c:var(--bad)">স্টক শেষ</span>' : p.stock <= 5 ? `<span class="badge" style="--c:var(--warn)">${bn(p.stock)}টি বাকি</span>` : ''}</a>
        <div class="bd">
          <b>${esc(p.title)}</b><small class="muted">${esc(catName(p.category))} · স্টক ${bn(p.stock)} · বিক্রি ${bn(p.sold || 0)}</small>
          <div class="row"><span class="num">${taka(p.price)}${p.comparePrice > p.price ? ` <s class="muted" style="font-weight:400;font-size:13px">${taka(p.comparePrice)}</s>` : ''}</span>
            <div style="display:flex;align-items:center;gap:2px">
              <label class="switch" title="স্টোরে দেখান"><input type="checkbox" data-active="${p.id}"${p.active ? ' checked' : ''}><span></span></label>
              <a class="icon-btn" href="#/products/${p.id}" aria-label="এডিট">${ic('edit', 18)}</a>
              <button class="icon-btn danger" data-del="${p.id}" aria-label="মুছুন">${ic('trash', 18)}</button>
            </div></div>
        </div>
      </div>`).join('')}</div>` : `<div class="empty">${ic('box')}কোনো পণ্য পাওয়া যায়নি</div>`;
  };
  $('#pq').oninput = (e) => { q = e.target.value.trim().toLowerCase(); draw(); };
  $('#pcat').onchange = (e) => { cat = e.target.value; draw(); };
  $('#plist').addEventListener('change', async (e) => {
    const id = e.target.dataset.active; if (!id) return;
    const p = A.products.find((x) => x.id === id);
    try { Object.assign(p, await api('/api/admin/products/' + id, { method: 'PUT', body: { active: e.target.checked } })); toast(p.active ? 'পণ্যটি স্টোরে দেখানো হচ্ছে' : 'পণ্যটি লুকানো হয়েছে'); draw(); }
    catch (err) { toast(err.message, true); }
  });
  $('#plist').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-del]'); if (!b) return;
    const p = A.products.find((x) => x.id === b.dataset.del);
    if (!(await confirmBox('পণ্যটি মুছবেন?', `"${p.title}" স্থায়ীভাবে মুছে যাবে। শুধু লুকাতে চাইলে সুইচটি বন্ধ করুন।`))) return;
    await api('/api/admin/products/' + p.id, { method: 'DELETE' });
    A.products = A.products.filter((x) => x !== p); toast('পণ্য মুছে ফেলা হয়েছে'); draw();
  });
  draw();
}

async function viewProductEdit(el, id) {
  if (!A.products.length) A.products = await api('/api/admin/products');
  const isNew = id === 'new';
  const src = isNew ? null : A.products.find((p) => p.id === id);
  if (!isNew && !src) { el.innerHTML = `<div class="empty">${ic('box')}পণ্যটি পাওয়া যায়নি</div>`; return; }
  const p = src ? JSON.parse(JSON.stringify(src)) : { title: '', description: '', price: '', comparePrice: '', stock: 10, category: A.categories[0]?.id || '', badge: '', featured: false, active: true, images: [], options: [] };

  el.innerHTML = `
    ${topbar(isNew ? 'নতুন পণ্য' : 'পণ্য এডিট', `<a href="#/products" class="muted">← সব পণ্য</a>`, `${!isNew ? `<a href="/product/${p.id}" target="_blank" class="btn ghost">${ic('ext')} স্টোরে দেখুন</a>` : ''}<button class="btn accent" id="saveP">${ic('check')} ${isNew ? 'পণ্য প্রকাশ করুন' : 'সেভ করুন'}</button>`)}
    <form class="editor" id="pform" onsubmit="return false">
      <div class="stack">
        <div class="card">
          <div class="field"><label for="title">পণ্যের নাম *</label><input class="input" id="title" name="title" value="${esc(p.title)}" placeholder="যেমন: প্রিমিয়াম কটন টি-শার্ট"></div>
          <div class="field" style="margin:0"><label for="description">বিবরণ</label><textarea class="input" id="description" name="description" style="min-height:160px" placeholder="পণ্যের বৈশিষ্ট্য, মাপ, উপাদান ইত্যাদি। নতুন লাইনে • দিয়ে পয়েন্ট লিখতে পারেন।">${esc(p.description)}</textarea></div>
        </div>
        <div class="card">
          <h3>ছবি <span class="muted" style="font-size:13.5px;font-weight:400">প্রথম ছবিটি কভার হিসেবে দেখাবে</span></h3>
          <div class="thumbs" id="thumbs"></div>
          <div class="drop" id="drop">${ic('upload')}<div><b style="color:var(--ink)">ছবি আপলোড করতে ক্লিক করুন</b> অথবা এখানে টেনে আনুন</div><small>JPG, PNG, WEBP — স্বয়ংক্রিয়ভাবে ছোট করা হবে</small></div>
          <div class="url-row"><input class="input" id="imgUrl" placeholder="অথবা ছবির লিংক পেস্ট করুন (https://...)"><button type="button" class="btn ghost" id="addUrl">যোগ করুন</button></div>
        </div>
        <div class="card">
          <h3>দাম ও স্টক</h3>
          <div class="grid3">
            <div class="field"><label for="price">বিক্রয় মূল্য *</label><div class="prefix"><span>৳</span><input class="input" id="price" name="price" inputmode="numeric" value="${esc(p.price)}"></div></div>
            <div class="field"><label for="comparePrice">আগের দাম</label><div class="prefix"><span>৳</span><input class="input" id="comparePrice" name="comparePrice" inputmode="numeric" value="${esc(p.comparePrice || '')}"></div><span class="hint">ছাড় দেখাতে কেটে দেওয়া দাম</span></div>
            <div class="field"><label for="stock">স্টক পরিমাণ</label><input class="input" id="stock" name="stock" inputmode="numeric" value="${esc(p.stock)}"></div>
          </div>
        </div>
        <div class="card">
          <h3>ভ্যারিয়েন্ট / অপশন <span class="muted" style="font-size:13.5px;font-weight:400">যেমন সাইজ, রং</span></h3>
          <div id="opts"></div>
          <button type="button" class="btn ghost sm" id="addOpt">${ic('plus', 16)} অপশন যোগ করুন</button>
        </div>
      </div>
      <div class="stack sticky">
        <div class="card">
          <h3>প্রিভিউ</h3>
          <div id="preview"></div>
        </div>
        <div class="card">
          <div class="field"><label for="category">ক্যাটাগরি</label><select class="select" id="category" name="category">${A.categories.map((c) => `<option value="${esc(c.id)}"${c.id === p.category ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="badge">ব্যাজ (ঐচ্ছিক)</label><input class="input" id="badge" name="badge" value="${esc(p.badge)}" placeholder="নতুন / বেস্টসেলার / অফার" list="badges"><datalist id="badges"><option>নতুন</option><option>বেস্টসেলার</option><option>অফার</option><option>জনপ্রিয়</option><option>কম্বো</option><option>সীমিত</option></datalist></div>
          <div class="check-row"><div><b>স্টোরে দেখান</b><small>বন্ধ করলে পণ্যটি লুকানো থাকবে</small></div><label class="switch"><input type="checkbox" name="active"${p.active ? ' checked' : ''}><span></span></label></div>
          <div class="check-row"><div><b>ফিচারড পণ্য</b><small>হোমপেজে বিশেষভাবে দেখাবে</small></div><label class="switch"><input type="checkbox" name="featured"${p.featured ? ' checked' : ''}><span></span></label></div>
        </div>
        ${!isNew ? `<button type="button" class="btn danger block" id="delP">${ic('trash')} পণ্যটি মুছুন</button>` : ''}
      </div>
    </form>`;

  const form = $('#pform');
  const thumbs = () => {
    $('#thumbs').innerHTML = p.images.map((src, i) => `<div class="thumb"><img src="${esc(src)}" alt="">${i === 0 ? '<span class="cover">কভার</span>' : ''}
      <div class="tools">${i > 0 ? `<button type="button" data-mv="${i}" data-dir="-1" aria-label="আগে">${ic('up', 16)}</button>` : ''}${i < p.images.length - 1 ? `<button type="button" data-mv="${i}" data-dir="1" aria-label="পরে">${ic('down', 16)}</button>` : ''}<button type="button" data-rmimg="${i}" aria-label="সরান">${ic('trash', 16)}</button></div></div>`).join('');
    preview();
  };
  const opts = () => {
    $('#opts').innerHTML = p.options.map((o, i) => `<div class="opt-row"><input class="input" data-on="${i}" value="${esc(o.name)}" placeholder="নাম (যেমন: সাইজ)"><input class="input" data-ov="${i}" value="${esc(o.values.join(', '))}" placeholder="মানগুলো কমা দিয়ে: S, M, L, XL"><button type="button" class="icon-btn danger" data-rmopt="${i}" aria-label="সরান">${ic('trash', 18)}</button></div>`).join('') ||
      '<p class="muted" style="margin-bottom:12px;font-size:14px">কোনো অপশন নেই। গ্রাহককে সাইজ বা রং বাছাই করাতে চাইলে যোগ করুন।</p>';
  };
  const read = () => {
    const f = new FormData(form);
    p.title = f.get('title'); p.description = f.get('description');
    p.price = enDigits(f.get('price')).replace(/\D/g, ''); p.comparePrice = enDigits(f.get('comparePrice')).replace(/\D/g, ''); p.stock = enDigits(f.get('stock')).replace(/\D/g, '');
    p.category = f.get('category'); p.badge = f.get('badge'); p.active = f.get('active') === 'on'; p.featured = f.get('featured') === 'on';
    p.options = $$('.opt-row').map((r, i) => ({ name: $(`[data-on="${i}"]`).value.trim(), values: $(`[data-ov="${i}"]`).value.split(/[,،]/).map((v) => v.trim()).filter(Boolean) }));
  };
  const preview = () => {
    const price = +p.price || 0, cmp = +p.comparePrice || 0;
    const pct = cmp > price && price ? Math.round((1 - price / cmp) * 100) : 0;
    $('#preview').innerHTML = `<div class="preview">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="">` : `<div style="display:grid;place-items:center;height:100%;color:var(--muted)">${ic('img', 40, 1.4)}</div>`}
      <div class="tg">${pct ? `<span class="sale">-${bn(pct)}%</span>` : ''}${p.badge ? `<span>${esc(p.badge)}</span>` : ''}</div></div>
      <div class="pv-info"><small class="muted">${esc((A.categories.find((c) => c.id === p.category) || {}).name || '')}</small><b>${esc(p.title || 'পণ্যের নাম')}</b><div class="pr">${taka(price)}${cmp > price ? `<s>${taka(cmp)}</s>` : ''}</div></div>`;
  };
  thumbs(); opts();

  form.addEventListener('input', () => { read(); preview(); });
  form.addEventListener('change', () => { read(); preview(); });

  const addFiles = async (files) => {
    for (const file of files) {
      const tmp = document.createElement('div'); tmp.className = 'thumb loading'; $('#thumbs').appendChild(tmp);
      try { p.images.push(await uploadImage(file)); } catch (err) { toast(err.message, true); }
    }
    thumbs();
  };
  const drop = $('#drop');
  drop.onclick = async () => addFiles(await pickFiles());
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('over'); addFiles([...e.dataTransfer.files]); };
  $('#addUrl').onclick = () => {
    const u = $('#imgUrl').value.trim();
    if (!/^(https?:\/\/|\/uploads\/)/.test(u)) return toast('সঠিক লিংক দিন', true);
    p.images.push(u); $('#imgUrl').value = ''; thumbs();
  };
  $('#thumbs').onclick = (e) => {
    const mv = e.target.closest('[data-mv]'), rm = e.target.closest('[data-rmimg]');
    if (mv) { const i = +mv.dataset.mv, j = i + +mv.dataset.dir; [p.images[i], p.images[j]] = [p.images[j], p.images[i]]; thumbs(); }
    if (rm) { p.images.splice(+rm.dataset.rmimg, 1); thumbs(); }
  };
  $('#addOpt').onclick = () => { read(); p.options.push({ name: '', values: [] }); opts(); $$('.opt-row input').at(-2)?.focus(); };
  $('#opts').onclick = (e) => { const b = e.target.closest('[data-rmopt]'); if (b) { read(); p.options.splice(+b.dataset.rmopt, 1); opts(); } };

  $('#saveP').onclick = async () => {
    read();
    if (!p.title.trim()) { $('#title').focus(); return toast('পণ্যের নাম দিন', true); }
    if (!+p.price) { $('#price').focus(); return toast('বিক্রয় মূল্য দিন', true); }
    if (!p.images.length) toast('টিপস: অন্তত একটি ছবি যোগ করলে বিক্রি বাড়ে', false);
    const btn = $('#saveP'); btn.disabled = true;
    try {
      const body = { ...p, options: p.options.filter((o) => o.name && o.values.length) };
      const saved = await api(isNew ? '/api/admin/products' : '/api/admin/products/' + p.id, { method: isNew ? 'POST' : 'PUT', body });
      if (isNew) A.products.unshift(saved); else Object.assign(src, saved);
      toast(isNew ? 'পণ্য প্রকাশিত হয়েছে 🎉' : 'পরিবর্তন সেভ হয়েছে');
      location.hash = '#/products';
    } catch (err) { toast(err.message, true); btn.disabled = false; }
  };
  $('#delP')?.addEventListener('click', async () => {
    if (!(await confirmBox('পণ্যটি মুছবেন?', 'এটি স্থায়ীভাবে মুছে যাবে।'))) return;
    await api('/api/admin/products/' + p.id, { method: 'DELETE' });
    A.products = A.products.filter((x) => x.id !== p.id); toast('পণ্য মুছে ফেলা হয়েছে'); location.hash = '#/products';
  });
}

// ---------------- categories ----------------
async function viewCategories(el) {
  const cats = JSON.parse(JSON.stringify(A.categories));
  const counts = {};
  if (!A.products.length) A.products = await api('/api/admin/products');
  for (const p of A.products) counts[p.category] = (counts[p.category] || 0) + 1;
  el.innerHTML = `
    ${topbar('ক্যাটাগরি', 'প্রথম ৫টি ক্যাটাগরি হোমপেজে দেখাবে, প্রথমটি বড় করে', `<button class="btn ghost" id="addCat">${ic('plus')} নতুন ক্যাটাগরি</button><button class="btn accent" id="saveCats">${ic('check')} সেভ করুন</button>`)}
    <div class="cats" id="cats"></div>`;
  const draw = () => {
    $('#cats').innerHTML = cats.map((c, i) => `
      <div class="card cat-ed" style="--d:${i * 0.04}s">
        <div class="ph" style="background-image:url('${esc(c.image)}')"><button type="button" class="btn ghost sm" data-cimg="${i}">${ic('upload', 16)} ছবি</button></div>
        <div class="field"><label>নাম</label><input class="input" data-k="name" data-i="${i}" value="${esc(c.name)}"></div>
        <div class="field"><label>ছোট বর্ণনা</label><input class="input" data-k="tagline" data-i="${i}" value="${esc(c.tagline || '')}"></div>
        <div class="field"><label>লিংক আইডি (ইংরেজিতে)</label><input class="input" data-k="id" data-i="${i}" value="${esc(c.id)}" placeholder="যেমন: fashion"${c._saved ? ' readonly title="পণ্যের সাথে যুক্ত, পরিবর্তন করা যাবে না"' : ''}></div>
        <div style="display:flex;align-items:center;gap:6px"><span class="muted" style="flex:1;font-size:14px">${bn(counts[c.id] || 0)}টি পণ্য</span>
          ${i > 0 ? `<button class="icon-btn" data-cmv="${i}" data-dir="-1" aria-label="আগে নিন">${ic('up', 18)}</button>` : ''}
          ${i < cats.length - 1 ? `<button class="icon-btn" data-cmv="${i}" data-dir="1" aria-label="পরে নিন">${ic('down', 18)}</button>` : ''}
          <button class="icon-btn danger" data-cdel="${i}" aria-label="মুছুন">${ic('trash', 18)}</button></div>
      </div>`).join('');
  };
  cats.forEach((c) => (c._saved = true));
  draw();
  $('#cats').addEventListener('input', (e) => { const i = e.target.dataset.i; if (i !== undefined) cats[i][e.target.dataset.k] = e.target.value; });
  $('#cats').addEventListener('click', async (e) => {
    const im = e.target.closest('[data-cimg]'), mv = e.target.closest('[data-cmv]'), del = e.target.closest('[data-cdel]');
    if (im) { const [f] = await pickFiles(false); if (f) { try { cats[im.dataset.cimg].image = await uploadImage(f, 1400); draw(); } catch (err) { toast(err.message, true); } } }
    if (mv) { const i = +mv.dataset.cmv, j = i + +mv.dataset.dir; [cats[i], cats[j]] = [cats[j], cats[i]]; draw(); }
    if (del) {
      const c = cats[+del.dataset.cdel];
      if (counts[c.id] && !(await confirmBox('ক্যাটাগরি মুছবেন?', `এই ক্যাটাগরিতে ${bn(counts[c.id])}টি পণ্য আছে। পণ্যগুলো মুছবে না, তবে ক্যাটাগরি ছাড়া থাকবে।`))) return;
      cats.splice(+del.dataset.cdel, 1); draw();
    }
  });
  $('#addCat').onclick = () => { cats.push({ id: 'cat-' + Date.now().toString(36), name: 'নতুন ক্যাটাগরি', tagline: '', image: '' }); draw(); $$('.cat-ed').at(-1).scrollIntoView({ behavior: 'smooth' }); };
  $('#saveCats').onclick = async () => {
    try {
      A.categories = await api('/api/admin/categories', { method: 'PUT', body: { categories: cats.map(({ _saved, ...c }) => c) } });
      toast('ক্যাটাগরি সেভ হয়েছে'); viewCategories(el);
    } catch (err) { toast(err.message, true); }
  };
}

// ---------------- settings ----------------
const ACCENTS = ['#ff5a36', '#e11d48', '#db2777', '#7c3aed', '#2563eb', '#0891b2', '#059669', '#65a30d', '#ca8a04', '#141414'];
async function viewSettings(el, section) {
  const s = JSON.parse(JSON.stringify(A.settings));
  s.reviews ||= []; s.faqs ||= []; s.heroImages ||= [];
  const f = (k, label, opts = {}) => `<div class="field"><label for="s-${k}">${label}</label>${opts.area
    ? `<textarea class="input" id="s-${k}" data-s="${k}" style="min-height:${opts.h || 100}px">${esc(s[k])}</textarea>`
    : `<input class="input" id="s-${k}" data-s="${k}" value="${esc(s[k])}"${opts.type ? ` type="${opts.type}"` : ''}${opts.ph ? ` placeholder="${esc(opts.ph)}"` : ''}>`}${opts.hint ? `<span class="hint">${opts.hint}</span>` : ''}</div>`;
  const imgF = (label, key, idx) => {
    const v = idx === undefined ? s[key] : s[key][idx];
    return `<div class="field"><label>${label}</label><div class="img-field"><span class="ph" style="background-image:url('${esc(v || '')}')"></span><div class="ctl"><input class="input" data-img="${key}" data-idx="${idx ?? ''}" value="${esc(v || '')}" placeholder="ছবির লিংক"><div><button type="button" class="btn ghost sm" data-up="${key}" data-idx="${idx ?? ''}">${ic('upload', 16)} আপলোড</button>${v ? `<button type="button" class="btn ghost sm" data-clr="${key}" data-idx="${idx ?? ''}">সরান</button>` : ''}</div></div></div></div>`;
  };
  const draw = () => {
    el.innerHTML = `
    ${topbar('সেটিংস', 'আপনার দোকানের নাম, রং, লেখা ও ডেলিভারি চার্জ — সব এখান থেকে বদলান')}
    <div class="settings">
      <nav>${[['brand', 'ব্র্যান্ড'], ['hero', 'হিরো সেকশন'], ['promo', 'অফার ব্যানার'], ['announce', 'ঘোষণা বার'], ['delivery', 'ডেলিভারি চার্জ'], ['contact', 'যোগাযোগ'], ['reviews', 'রিভিউ'], ['faq', 'প্রশ্নোত্তর'], ['password', 'পাসওয়ার্ড']].map(([k, t]) => `<a href="#/settings/${k}">${t}</a>`).join('')}</nav>
      <div id="sform">
        <div class="card" id="sec-brand"><h3>ব্র্যান্ড</h3><p class="muted">নতুন কোনো ব্যবসার জন্য এখানে নাম, লোগো ও রং বদলান।</p>
          <div class="grid2">${f('storeName', 'দোকানের নাম')}${f('logoText', 'লোগো লেখা', { hint: 'লোগো ছবি না থাকলে এই লেখা দেখাবে' })}</div>
          ${f('tagline', 'ট্যাগলাইন')}
          ${imgF('লোগো ছবি (ঐচ্ছিক)', 'logoImage')}
          <div class="field"><label>ব্র্যান্ড রং</label><div class="swatches">${ACCENTS.map((c) => `<button type="button" data-accent="${c}" style="--c:${c}" class="${s.accent === c ? 'on' : ''}" aria-label="${c}"></button>`).join('')}<input type="color" id="customAccent" value="${esc(s.accent)}" title="নিজের রং বাছুন"></div></div>
          ${f('aboutText', 'আমাদের সম্পর্কে (ফুটারে দেখাবে)', { area: true })}
        </div>
        <div class="card" id="sec-hero"><h3>হিরো সেকশন</h3><p class="muted">হোমপেজের একদম উপরের অংশ। শিরোনামের শেষ শব্দটি ব্র্যান্ড রঙে দেখাবে।</p>
          ${f('heroEyebrow', 'ছোট লেবেল')}${f('heroTitle', 'শিরোনাম')}${f('heroSubtitle', 'বিবরণ', { area: true, h: 80 })}
          <div class="grid3">${imgF('বড় ছবি', 'heroImages', 0)}${imgF('ছবি ২', 'heroImages', 1)}${imgF('ছবি ৩', 'heroImages', 2)}</div>
        </div>
        <div class="card" id="sec-promo"><h3>অফার ব্যানার</h3><p class="muted">শিরোনাম খালি রাখলে ব্যানারটি লুকানো থাকবে।</p>
          <div class="grid2">${f('promoTitle', 'শিরোনাম')}${f('promoEnds', 'অফার শেষ হবে', { type: 'datetime-local', hint: 'কাউন্টডাউন টাইমার দেখাবে' })}</div>
          ${f('promoText', 'বিবরণ')}${imgF('ব্যাকগ্রাউন্ড ছবি', 'promoImage')}
        </div>
        <div class="card" id="sec-announce"><h3>ঘোষণা বার</h3><p class="muted">সাইটের একদম উপরে চলমান লেখা। প্রতি লাইনে একটি ঘোষণা।</p>
          <textarea class="input" id="ann" style="min-height:120px">${esc((s.announcements || []).join('\n'))}</textarea>
        </div>
        <div class="card" id="sec-delivery"><h3>ডেলিভারি চার্জ</h3><p class="muted">পেমেন্ট শুধুমাত্র ক্যাশ অন ডেলিভারি। চেকআউটে জেলা অনুযায়ী চার্জ যোগ হবে।</p>
          <div class="grid3">
            <div class="field"><label>ঢাকার ভিতরে</label><div class="prefix"><span>৳</span><input class="input" data-n="deliveryInsideDhaka" value="${esc(s.deliveryInsideDhaka)}" inputmode="numeric"></div></div>
            <div class="field"><label>ঢাকার বাইরে</label><div class="prefix"><span>৳</span><input class="input" data-n="deliveryOutsideDhaka" value="${esc(s.deliveryOutsideDhaka)}" inputmode="numeric"></div></div>
            <div class="field"><label>ফ্রি ডেলিভারি (ন্যূনতম অর্ডার)</label><div class="prefix"><span>৳</span><input class="input" data-n="freeDeliveryMin" value="${esc(s.freeDeliveryMin)}" inputmode="numeric"></div><span class="hint">০ দিলে ফ্রি ডেলিভারি বন্ধ</span></div>
          </div>
        </div>
        <div class="card" id="sec-contact"><h3>যোগাযোগ ও সোশ্যাল</h3>
          <div class="grid2">${f('phone', 'ফোন নম্বর')}${f('whatsapp', 'হোয়াটসঅ্যাপ', { ph: '8801XXXXXXXXX', hint: 'দেশের কোডসহ, শুধু সংখ্যা' })}${f('email', 'ইমেইল')}${f('address', 'ঠিকানা')}${f('facebook', 'ফেসবুক পেজ লিংক')}${f('instagram', 'ইনস্টাগ্রাম লিংক')}</div>
        </div>
        <div class="card" id="sec-reviews"><h3>গ্রাহক রিভিউ <button type="button" class="btn ghost sm" id="addRev">${ic('plus', 16)} যোগ করুন</button></h3><p class="muted">হোমপেজে চলমান রিভিউ। আসল গ্রাহকদের মতামত দিন — ডেমো রিভিউগুলো লাইভে যাওয়ার আগে বদলে নিন।</p>
          <div id="revs">${s.reviews.map((r, i) => `<div class="rep-row"><button type="button" class="icon-btn danger rm" data-rmrev="${i}" aria-label="মুছুন">${ic('trash', 18)}</button><div class="grid2" style="padding-right:36px"><input class="input" data-rev="${i}" data-k="name" value="${esc(r.name)}" placeholder="নাম"><input class="input" data-rev="${i}" data-k="city" value="${esc(r.city)}" placeholder="শহর"></div><textarea class="input" data-rev="${i}" data-k="text" style="min-height:64px" placeholder="মতামত">${esc(r.text)}</textarea></div>`).join('')}</div>
        </div>
        <div class="card" id="sec-faq"><h3>সাধারণ প্রশ্নোত্তর <button type="button" class="btn ghost sm" id="addFaq">${ic('plus', 16)} যোগ করুন</button></h3>
          <div id="faqs">${s.faqs.map((q, i) => `<div class="rep-row"><button type="button" class="icon-btn danger rm" data-rmfaq="${i}" aria-label="মুছুন">${ic('trash', 18)}</button><input class="input" data-faq="${i}" data-k="q" value="${esc(q.q)}" placeholder="প্রশ্ন" style="width:calc(100% - 40px)"><textarea class="input" data-faq="${i}" data-k="a" style="min-height:64px" placeholder="উত্তর">${esc(q.a)}</textarea></div>`).join('')}</div>
        </div>
        <form class="card" id="sec-password"><h3>পাসওয়ার্ড পরিবর্তন</h3>
          <div class="grid2"><div class="field"><label for="pw-cur">বর্তমান পাসওয়ার্ড</label><input class="input" id="pw-cur" type="password" autocomplete="current-password"></div>
          <div class="field"><label for="pw-new">নতুন পাসওয়ার্ড</label><input class="input" id="pw-new" type="password" autocomplete="new-password" placeholder="কমপক্ষে ৬ অক্ষর"></div></div>
          <button class="btn">${ic('lock')} পাসওয়ার্ড বদলান</button>
        </form>
      </div>
    </div>
    <div class="savebar" id="savebar"><span>অসংরক্ষিত পরিবর্তন আছে</span><button class="btn ghost sm" id="discard">বাতিল</button><button class="btn accent sm" id="saveS">সেভ করুন</button></div>`;
  };
  draw();
  const dirty = () => $('#savebar').classList.add('show');
  const root = el;
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (t.closest('#sec-password')) return;
    if (t.dataset.s) s[t.dataset.s] = t.value;
    if (t.dataset.n) s[t.dataset.n] = enDigits(t.value).replace(/\D/g, '');
    if (t.dataset.img) { if (t.dataset.idx === '') s[t.dataset.img] = t.value; else s[t.dataset.img][+t.dataset.idx] = t.value; t.closest('.img-field').querySelector('.ph').style.backgroundImage = `url('${t.value}')`; }
    if (t.id === 'ann') s.announcements = t.value.split('\n').map((x) => x.trim()).filter(Boolean);
    if (t.dataset.rev) s.reviews[+t.dataset.rev][t.dataset.k] = t.value;
    if (t.dataset.faq) s.faqs[+t.dataset.faq][t.dataset.k] = t.value;
    if (t.id === 'customAccent') { s.accent = t.value; $$('[data-accent]').forEach((b) => b.classList.remove('on')); }
    dirty();
  });
  const keepScroll = (fn) => { const y = scrollY; fn(); draw(); scrollTo(0, y); dirty(); };
  root.addEventListener('click', async (e) => {
    const t = e.target;
    const acc = t.closest('[data-accent]');
    if (acc) { s.accent = acc.dataset.accent; $$('[data-accent]').forEach((b) => b.classList.toggle('on', b === acc)); $('#customAccent').value = s.accent; dirty(); }
    const up = t.closest('[data-up]');
    if (up) {
      const [file] = await pickFiles(false); if (!file) return;
      try {
        const url = await uploadImage(file, up.dataset.up === 'logoImage' ? 600 : 1800);
        keepScroll(() => { if (up.dataset.idx === '') s[up.dataset.up] = url; else s[up.dataset.up][+up.dataset.idx] = url; });
      } catch (err) { toast(err.message, true); }
    }
    const clr = t.closest('[data-clr]');
    if (clr) keepScroll(() => { if (clr.dataset.idx === '') s[clr.dataset.clr] = ''; else s[clr.dataset.clr][+clr.dataset.idx] = ''; });
    if (t.closest('#addRev')) keepScroll(() => s.reviews.push({ name: '', city: '', text: '' }));
    if (t.closest('#addFaq')) keepScroll(() => s.faqs.push({ q: '', a: '' }));
    const rr = t.closest('[data-rmrev]'); if (rr) keepScroll(() => s.reviews.splice(+rr.dataset.rmrev, 1));
    const rf = t.closest('[data-rmfaq]'); if (rf) keepScroll(() => s.faqs.splice(+rf.dataset.rmfaq, 1));
    if (t.closest('#discard')) { viewSettings(el); }
    if (t.closest('#saveS')) {
      try {
        A.settings = await api('/api/admin/settings', { method: 'PUT', body: { ...s, heroImages: s.heroImages.filter(Boolean) } });
        $('#savebar').classList.remove('show'); toast('সেটিংস সেভ হয়েছে');
        $('.side .brand div').firstChild.textContent = A.settings.storeName;
      } catch (err) { toast(err.message, true); }
    }
  });
  $('#sec-password').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api('/api/admin/password', { method: 'PUT', body: { current: $('#pw-cur').value, next: $('#pw-new').value } });
      A.me.defaultPassword = false; e.target.reset(); toast('পাসওয়ার্ড পরিবর্তন হয়েছে');
    } catch (err) { toast(err.message, true); }
  });
  if (section) setTimeout(() => $('#sec-' + section)?.scrollIntoView({ behavior: 'smooth' }), 50);
}

// ---------------- router ----------------
const VIEWS = { dashboard: viewDashboard, orders: viewOrders, products: viewProducts, categories: viewCategories, settings: viewSettings };
function route() {
  const [view = 'dashboard', arg] = location.hash.replace(/^#\/?/, '').split('/');
  return { view: VIEWS[view] ? view : 'dashboard', arg };
}
let lastView = '';
async function render() {
  const { view, arg } = route();
  // Same settings page, different section: just scroll.
  if (view === 'settings' && lastView === 'settings' && arg) { $('#sec-' + arg)?.scrollIntoView({ behavior: 'smooth' }); return; }
  lastView = view;
  $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === view));
  closeDrawer();
  const host = $('#view');
  const el = document.createElement('div'); el.className = 'view';
  host.replaceChildren(el);
  scrollTo(0, 0);
  try {
    if (view === 'products' && arg) await viewProductEdit(el, arg);
    else await VIEWS[view](el, arg);
  } catch (err) { if (err.message !== 'লগইন করুন') el.innerHTML = `<div class="empty">${ic('alert')}${esc(err.message)}</div>`; }
}
addEventListener('hashchange', () => { if ($('.app')) render(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

async function boot() {
  try { A.me = await api('/api/admin/me'); } catch { return; }
  const st = await (await fetch('/api/store')).json();
  A.settings = st.settings; A.categories = st.categories.map(({ count, ...c }) => c);
  A.orders = await api('/api/admin/orders');
  document.documentElement.style.setProperty('--accent', A.settings.accent || '#ff5a36');
  renderShell();
  lastView = '';
  render();
}
boot();
})();
