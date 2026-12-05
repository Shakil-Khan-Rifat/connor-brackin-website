/* দোকান — storefront. Plain JS, no build step. */
(() => {
'use strict';

// ---------------- helpers ----------------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = new Intl.NumberFormat('bn-BD');
const bn = (n) => nf.format(n);
const taka = (n) => '৳' + bn(n);
const bnDigits = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const off = (p) => (p.comparePrice > p.price ? Math.round((1 - p.price / p.comparePrice) * 100) : 0);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = (k, v) => (v === undefined ? JSON.parse(localStorage.getItem(k) || 'null') : localStorage.setItem(k, JSON.stringify(v)));

const I = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bag: '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/>',
  ret: '<path d="M4 9h11a5 5 0 0 1 0 10H9"/><path d="m8 5-4 4 4 4"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const ic = (n, size = 22, sw = 1.8) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

const DISTRICTS = ['ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'নরসিংদী', 'মানিকগঞ্জ', 'মুন্সীগঞ্জ', 'টাঙ্গাইল', 'কিশোরগঞ্জ', 'ফরিদপুর', 'গোপালগঞ্জ', 'মাদারীপুর', 'রাজবাড়ী', 'শরীয়তপুর',
  'চট্টগ্রাম', 'কক্সবাজার', 'কুমিল্লা', 'ফেনী', 'নোয়াখালী', 'লক্ষ্মীপুর', 'চাঁদপুর', 'ব্রাহ্মণবাড়িয়া', 'খাগড়াছড়ি', 'রাঙ্গামাটি', 'বান্দরবান',
  'রাজশাহী', 'বগুড়া', 'পাবনা', 'সিরাজগঞ্জ', 'নাটোর', 'নওগাঁ', 'চাঁপাইনবাবগঞ্জ', 'জয়পুরহাট',
  'খুলনা', 'যশোর', 'সাতক্ষীরা', 'বাগেরহাট', 'কুষ্টিয়া', 'ঝিনাইদহ', 'মাগুরা', 'নড়াইল', 'চুয়াডাঙ্গা', 'মেহেরপুর',
  'বরিশাল', 'পটুয়াখালী', 'ভোলা', 'পিরোজপুর', 'বরগুনা', 'ঝালকাঠি',
  'সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ',
  'রংপুর', 'দিনাজপুর', 'কুড়িগ্রাম', 'গাইবান্ধা', 'নীলফামারী', 'লালমনিরহাট', 'ঠাকুরগাঁও', 'পঞ্চগড়',
  'ময়মনসিংহ', 'জামালপুর', 'নেত্রকোনা', 'শেরপুর'];

const STATUS = {
  pending: 'অর্ডার গৃহীত', confirmed: 'কনফার্মড', shipped: 'পাঠানো হয়েছে', delivered: 'ডেলিভারি সম্পন্ন', cancelled: 'বাতিল',
};
const FLOW = ['pending', 'confirmed', 'shipped', 'delivered'];

// ---------------- state ----------------
const S = { settings: {}, categories: [], products: [], cart: store('dk_cart') || [], wish: store('dk_wish') || [] };
const byId = (id) => S.products.find((p) => p.id === id);
const catName = (id) => (S.categories.find((c) => c.id === id) || {}).name || '';

async function api(path, opts = {}) {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...opts });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'কিছু একটা সমস্যা হয়েছে');
  return data;
}

// ---------------- cart ----------------
const cartKey = (id, options) => id + '|' + Object.entries(options || {}).map(([k, v]) => k + ':' + v).join(',');
function cartLines() {
  return S.cart.map((l) => ({ ...l, p: byId(l.id) })).filter((l) => l.p);
}
const cartCount = () => cartLines().reduce((s, l) => s + l.qty, 0);
const cartSubtotal = () => cartLines().reduce((s, l) => s + l.p.price * l.qty, 0);
function saveCart() { store('dk_cart', S.cart); updateBadges(true); }

function addToCart(id, qty = 1, options = {}, fromEl) {
  const p = byId(id);
  if (!p || p.soldOut) return toast('দুঃখিত, পণ্যটি স্টকে নেই', null, true);
  const key = cartKey(id, options);
  const line = S.cart.find((l) => l.key === key);
  if (line) line.qty = Math.min(line.qty + qty, 20);
  else S.cart.push({ key, id, qty, options });
  if (fromEl) flyToCart(fromEl);
  setTimeout(saveCart, fromEl && !reduceMotion ? 650 : 0);
  toast('কার্টে যোগ হয়েছে', p.images[0]);
}

function flyToCart(img) {
  if (reduceMotion || !img) return;
  const from = img.getBoundingClientRect();
  const to = $('#openCart').getBoundingClientRect();
  const f = document.createElement('img');
  f.src = img.currentSrc || img.src; f.className = 'flyer';
  Object.assign(f.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px' });
  document.body.appendChild(f);
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  f.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '16px' },
    { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 80}px) scale(.45)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: .4, borderRadius: '50%' },
  ], { duration: 700, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => f.remove();
}

function updateBadges(bump) {
  const n = cartCount();
  const b = $('#cartCount');
  if (b) {
    b.textContent = bn(n); b.classList.toggle('show', n > 0);
    if (bump && n) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }
  const w = $('#wishCount');
  if (w) { w.textContent = bn(S.wish.length); w.classList.toggle('show', S.wish.length > 0); }
  if ($('#drawer').classList.contains('open')) renderDrawer();
}

function toggleWish(id, btn) {
  const i = S.wish.indexOf(id);
  if (i >= 0) S.wish.splice(i, 1); else S.wish.push(id);
  store('dk_wish', S.wish);
  if (btn) btn.classList.toggle('on', i < 0);
  updateBadges();
  if (i < 0) toast('পছন্দের তালিকায় যোগ হয়েছে', byId(id)?.images[0]);
}

// ---------------- toast ----------------
function toast(msg, img, bad) {
  const t = document.createElement('div');
  t.className = 'toast' + (bad ? ' bad' : '');
  t.innerHTML = (img ? `<img src="${esc(img)}" alt="">` : `<span class="ok">${ic(bad ? 'x' : 'check', 16, 2.5)}</span>`) + `<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2400);
}

// ---------------- shell (header, footer, drawers) ----------------
function renderShell() {
  const s = S.settings;
  document.documentElement.style.setProperty('--accent', s.accent || '#ff5a36');
  document.title = `${s.storeName} — ${s.tagline || 'অনলাইন শপ'}`;

  const ann = (s.announcements || []).map((a) => `<span>${esc(a)}</span>`).join('');
  $('#announce').innerHTML = ann ? `<div class="marquee">${ann}${ann}${ann}${ann}</div>` : '';
  $('#announce').hidden = !ann;

  const logo = s.logoImage
    ? `<img src="${esc(s.logoImage)}" alt="${esc(s.storeName)}">`
    : `<span class="logo-mark">${esc((s.logoText || s.storeName || 'দ').charAt(0))}</span><span>${esc(s.logoText || s.storeName)}</span>`;
  $('#logo').innerHTML = logo;

  const links = [['/', 'হোম'], ['/shop', 'সব পণ্য'], ...S.categories.slice(0, 3).map((c) => [`/category/${c.id}`, c.name]), ['/track', 'অর্ডার ট্র্যাক']];
  $('#nav').innerHTML = links.map(([h, t]) => `<a href="${h}" data-link>${esc(t)}</a>`).join('');
  $('#mobileNav').innerHTML = `<button class="icon-btn close" data-close-menu aria-label="বন্ধ">${ic('x', 26)}</button>` +
    [...links, ...S.categories.slice(3).map((c) => [`/category/${c.id}`, c.name]), ['/wishlist', 'পছন্দের তালিকা']]
      .map(([h, t], i) => `<a href="${h}" data-link style="transition-delay:${0.15 + i * 0.05}s">${esc(t)}</a>`).join('');

  $('#openSearch').innerHTML = ic('search');
  $('#wishBtn').innerHTML = ic('heart') + '<span class="count-badge" id="wishCount"></span>';
  $('#openCart').innerHTML = ic('bag') + '<span class="count-badge" id="cartCount"></span>';
  $('#openMenu').innerHTML = ic('menu');
  $('#closeSearch').innerHTML = ic('x', 26);
  $('#searchIcon').innerHTML = ic('search', 34, 1.6);

  const year = bnDigits(new Date().getFullYear());
  $('#footer').innerHTML = `
  <div class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a href="/" class="logo" data-link>${logo}</a>
          <p class="about">${esc(s.aboutText)}</p>
          <div class="socials">
            ${s.facebook ? `<a href="${esc(s.facebook)}" target="_blank" rel="noopener" aria-label="ফেসবুক">${ic('fb', 19)}</a>` : ''}
            ${s.instagram ? `<a href="${esc(s.instagram)}" target="_blank" rel="noopener" aria-label="ইনস্টাগ্রাম">${ic('ig', 19)}</a>` : ''}
            ${s.whatsapp ? `<a href="https://wa.me/${esc(s.whatsapp)}" target="_blank" rel="noopener" aria-label="হোয়াটসঅ্যাপ">${ic('wa', 19)}</a>` : ''}
          </div>
        </div>
        <div><h4>শপ</h4><ul>
          <li><a href="/shop" data-link>সব পণ্য</a></li>
          ${S.categories.map((c) => `<li><a href="/category/${esc(c.id)}" data-link>${esc(c.name)}</a></li>`).join('')}
        </ul></div>
        <div><h4>সহায়তা</h4><ul>
          <li><a href="/track" data-link>অর্ডার ট্র্যাক করুন</a></li>
          <li><a href="/#faq" data-link>সাধারণ জিজ্ঞাসা</a></li>
          <li><a href="/wishlist" data-link>পছন্দের তালিকা</a></li>
          <li><a href="/checkout" data-link>চেকআউট</a></li>
        </ul></div>
        <div><h4>যোগাযোগ</h4><ul>
          ${s.phone ? `<li><a href="tel:${esc(s.phone)}">${esc(s.phone)}</a></li>` : ''}
          ${s.email ? `<li><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></li>` : ''}
          ${s.address ? `<li>${esc(s.address)}</li>` : ''}
          <li style="margin-top:8px"><span class="cod-pill">${ic('cash', 18)} ক্যাশ অন ডেলিভারি</span></li>
        </ul></div>
      </div>
      <div class="giant" aria-hidden="true">${esc(s.storeName)}</div>
      <div class="footer-bottom"><span>© ${year} ${esc(s.storeName)} — সর্বস্বত্ব সংরক্ষিত</span><span>পণ্য হাতে পেয়ে টাকা দিন</span></div>
    </div>
  </div>`;
  updateBadges();
}

// ---------------- product card ----------------
function card(p, i = 0) {
  const pct = off(p);
  const wished = S.wish.includes(p.id);
  return `
  <article class="card${p.soldOut ? ' soldout' : ''}" data-reveal style="--d:${(i % 4) * 0.08}s">
    <div class="media">
    <a href="/product/${p.id}" data-link class="media-link" aria-label="${esc(p.title)}">
      <img src="${esc(p.images[0] || '')}" alt="${esc(p.title)}" loading="lazy">
      ${p.images[1] ? `<img class="alt" src="${esc(p.images[1])}" alt="" loading="lazy">` : ''}
    </a>
    <div class="tags">
      ${pct ? `<span class="tag sale">-${bn(pct)}%</span>` : ''}
      ${p.badge ? `<span class="tag dark">${esc(p.badge)}</span>` : ''}
    </div>
    <button class="wish${wished ? ' on' : ''}" data-wish="${p.id}" aria-label="পছন্দের তালিকায় রাখুন">${ic('heart', 19)}</button>
    ${p.soldOut ? '' : `<button class="quick" data-quick="${p.id}">${ic(p.options?.length ? 'arrow' : 'plus', 18, 2.2)}<span class="lbl">${p.options?.length ? 'অপশন বাছুন' : 'কার্টে যোগ করুন'}</span></button>`}
    </div>
    <div class="info">
      <span class="cat">${esc(catName(p.category))}</span>
      <h3><a href="/product/${p.id}" data-link>${esc(p.title)}</a></h3>
      <div class="price"><b>${taka(p.price)}</b>${p.comparePrice > p.price ? `<s>${taka(p.comparePrice)}</s>` : ''}</div>
    </div>
  </article>`;
}

const sectionHead = (kicker, title, link) => `
  <div class="section-head" data-reveal>
    <div><div class="kicker">${kicker}</div><h2>${title}</h2></div>
    ${link || ''}
  </div>`;
const arrowLink = (href, text) => `<a href="${href}" data-link class="link-arrow"><span>${text}</span>${ic('arrow', 20)}</a>`;

// ---------------- views ----------------
const views = {};

views.home = () => {
  const s = S.settings;
  const words = (s.heroTitle || '').split(/\s+/);
  const title = words.map((w, i) => `<span class="split-word"><span class="${i === words.length - 1 ? 'hl' : ''}" style="--d:${0.1 + i * 0.08}s">${esc(w)}</span></span>`).join(' ');
  const imgs = s.heroImages || [];
  const featured = S.products.filter((p) => p.featured);
  const cats = S.categories.slice(0, 5);
  const reviews = s.reviews || [];
  const half = Math.ceil(reviews.length / 2);
  const reviewCard = (r) => `<div class="review"><div class="stars">★★★★★</div><p>“${esc(r.text)}”</p>
    <div class="who"><span class="av">${esc(r.name.charAt(0))}</span><div><b>${esc(r.name)}</b><small>${esc(r.city)}</small></div></div></div>`;
  // Repeat short lists so one half of the marquee is always wider than the screen.
  const rowOf = (list) => { let base = list; while (base.length && base.length < 6) base = base.concat(list); const h = base.map(reviewCard).join(''); return h + h; };

  return `
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <span class="eyebrow" data-reveal><span class="pulse"></span>${esc(s.heroEyebrow)}</span>
        <h1>${title}</h1>
        <p class="lead" data-reveal style="--d:.5s">${esc(s.heroSubtitle)}</p>
        <div class="hero-cta" data-reveal style="--d:.6s">
          <a href="/shop" data-link class="btn magnetic">এখনই কিনুন ${ic('arrow', 20)}</a>
          <a href="#categories" class="btn ghost">ক্যাটাগরি দেখুন</a>
        </div>
        <div class="hero-stats" data-reveal style="--d:.75s">
          <div><b data-count="${S.products.length}">০</b><span>+ বাছাই করা পণ্য</span></div>
          <div><b data-count="64">০</b><span>জেলায় ডেলিভারি</span></div>
          <div><b data-count="100" data-suffix="%">০</b><span>ক্যাশ অন ডেলিভারি</span></div>
        </div>
      </div>
      <div class="collage" id="collage">
        ${imgs[0] ? `<div class="ph p1" data-parallax="-0.06"><img src="${esc(imgs[0])}" alt="" fetchpriority="high"></div>` : ''}
        ${imgs[1] ? `<div class="ph p2" data-parallax="0.1"><img src="${esc(imgs[1])}" alt=""></div>` : ''}
        ${imgs[2] ? `<div class="ph p3" data-parallax="0.05"><img src="${esc(imgs[2])}" alt=""></div>` : ''}
        <div class="float-card f1"><span class="fi">${ic('cash', 22)}</span><div>ক্যাশ অন ডেলিভারি<small>পণ্য হাতে পেয়ে টাকা</small></div></div>
        <div class="float-card f2"><span class="fi">${ic('truck', 22)}</span><div>দ্রুত ডেলিভারি<small>সারা বাংলাদেশে</small></div></div>
        <div class="spin-badge" aria-hidden="true">
          <svg viewBox="0 0 100 100"><defs><path id="circ" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"/></defs>
            <circle cx="50" cy="50" r="49" fill="#fff"/>
            <text font-family="Anek Bangla" font-size="11.6" font-weight="600" fill="#141414"><textPath href="#circ">সেরা দামে • সেরা মানের পণ্য • ক্যাশ অন ডেলিভারি •</textPath></text></svg>
          <span class="core">${ic('sparkle', 22, 2)}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap">
    <div class="trust" data-reveal>
      <div><span class="ti">${ic('cash')}</span><div><b>ক্যাশ অন ডেলিভারি</b><span>হাতে পেয়ে টাকা দিন</span></div></div>
      <div><span class="ti">${ic('truck')}</span><div><b>সারাদেশে ডেলিভারি</b><span>৬৪ জেলায় পৌঁছে দিই</span></div></div>
      <div><span class="ti">${ic('ret')}</span><div><b>৭ দিনে রিটার্ন</b><span>সহজ পরিবর্তন সুবিধা</span></div></div>
      <div><span class="ti">${ic('shield')}</span><div><b>মানের নিশ্চয়তা</b><span>যাচাই করা পণ্য</span></div></div>
    </div>
  </section>

  ${cats.length ? `
  <section class="section wrap" id="categories">
    ${sectionHead('ক্যাটাগরি', 'যা খুঁজছেন, সব এক জায়গায়', arrowLink('/shop', 'সব পণ্য দেখুন'))}
    <div class="bento">
      ${cats.map((c, i) => `
      <a href="/category/${esc(c.id)}" data-link class="cat-card spot" data-reveal="scale" style="--d:${i * 0.08}s">
        <img src="${esc(c.image)}" alt="" loading="lazy">
        <span class="cnt">${bn(c.count)}টি পণ্য</span>
        <div class="cc"><div><h3>${esc(c.name)}</h3><p>${esc(c.tagline || '')}</p></div><span class="go">${ic('arrowUR', 20, 2)}</span></div>
      </a>`).join('')}
    </div>
  </section>` : ''}

  <section class="section wrap">
    <div class="section-head" data-reveal>
      <div><div class="kicker">আমাদের কালেকশন</div><h2>এই সপ্তাহের বাছাই</h2></div>
      <div class="tabs" id="homeTabs">
        <span class="ind"></span>
        <button class="on" data-tab="featured">ফিচারড</button>
        <button data-tab="new">নতুন</button>
        <button data-tab="popular">বেস্টসেলার</button>
        <button data-tab="offer">অফার</button>
      </div>
    </div>
    <div class="grid" id="homeGrid">${(featured.length ? featured : S.products).slice(0, 8).map(card).join('')}</div>
    <div style="text-align:center;margin-top:48px" data-reveal><a href="/shop" data-link class="btn ghost">সব পণ্য দেখুন ${ic('arrow', 20)}</a></div>
  </section>

  ${s.promoTitle ? `
  <section class="section wrap">
    <div class="promo" data-reveal="scale">
      ${s.promoImage ? `<div class="bgimg" data-parallax="0.12"><img src="${esc(s.promoImage)}" alt="" loading="lazy"></div>` : ''}
      <div>
        <span class="eyebrow" style="background:rgba(255,255,255,.12);color:#fff;box-shadow:none">${ic('clock', 18)} সীমিত সময়</span>
        <h2 style="margin-top:20px">${esc(s.promoTitle)}</h2>
        <p>${esc(s.promoText)}</p>
        <a href="/shop?sort=discount" data-link class="btn accent magnetic">অফার দেখুন ${ic('arrow', 20)}</a>
      </div>
      ${s.promoEnds ? `<div class="countdown" id="countdown" data-ends="${esc(s.promoEnds)}">
        <div><b data-u="d">০০</b><span>দিন</span></div><div><b data-u="h">০০</b><span>ঘণ্টা</span></div>
        <div><b data-u="m">০০</b><span>মিনিট</span></div><div><b data-u="s">০০</b><span>সেকেন্ড</span></div>
      </div>` : ''}
    </div>
  </section>` : ''}

  <section class="section wrap">
    ${sectionHead('কীভাবে কাজ করে', 'অর্ডার করুন মাত্র ৩ ধাপে')}
    <div class="steps">
      <div class="step" data-reveal style="--d:0s"><span class="n">১</span><span class="si">${ic('bag', 26)}</span><h3>পছন্দের পণ্য বাছুন</h3><p>কার্টে যোগ করুন যত খুশি পণ্য, সাইজ ও রং বেছে নিন।</p></div>
      <div class="step" data-reveal style="--d:.1s"><span class="n">২</span><span class="si">${ic('phone', 26)}</span><h3>নাম, নম্বর ও ঠিকানা দিন</h3><p>কোনো অ্যাকাউন্ট বা অগ্রিম টাকা লাগবে না। আমরা ফোনে কনফার্ম করব।</p></div>
      <div class="step" data-reveal style="--d:.2s"><span class="n">৩</span><span class="si">${ic('cash', 26)}</span><h3>হাতে পেয়ে টাকা দিন</h3><p>পণ্য দেখে নিন, তারপর ডেলিভারি ম্যানকে ক্যাশে পরিশোধ করুন।</p></div>
    </div>
  </section>

  ${reviews.length ? `
  <section class="section">
    <div class="wrap">${sectionHead('গ্রাহকদের কথা', 'তাঁরা যা বলছেন')}</div>
    <div class="reviews" data-reveal>
      <div class="row">${rowOf(reviews.slice(0, half))}</div>
      ${reviews.length > 1 ? `<div class="row rev">${rowOf(reviews.slice(half))}</div>` : ''}
    </div>
  </section>` : ''}

  ${(s.faqs || []).length ? `
  <section class="section wrap" id="faq">
    <div class="faq-grid">
      <div data-reveal="left">
        <div class="kicker">সাধারণ জিজ্ঞাসা</div>
        <h2 class="h2">কোনো প্রশ্ন আছে?</h2>
        <p class="muted" style="margin:16px 0 26px">উত্তর না পেলে সরাসরি কল করুন, আমরা সাহায্য করতে প্রস্তুত।</p>
        ${s.phone ? `<a href="tel:${esc(s.phone)}" class="btn">${ic('phone', 20)} ${esc(s.phone)}</a>` : ''}
      </div>
      <div class="faq-list">
        ${s.faqs.map((f, i) => `<details class="acc" data-reveal style="--d:${i * 0.06}s"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}<span class="plus"></span></summary><div class="body">${esc(f.a)}</div></details>`).join('')}
      </div>
    </div>
  </section>` : ''}

  <section class="wrap">
    <div class="cta-band" data-reveal="scale">
      <span class="ring" style="width:420px;height:420px;right:-120px;top:-180px"></span>
      <span class="ring" style="width:260px;height:260px;right:-40px;top:-100px"></span>
      <h2>আজই অর্ডার করুন, টাকা দিন পণ্য হাতে পেয়ে</h2>
      <a href="/shop" data-link class="btn light magnetic">কেনাকাটা শুরু করুন ${ic('arrow', 20)}</a>
    </div>
  </section>`;
};

views.home.mount = () => {
  requestAnimationFrame(() => $('#collage')?.classList.add('ready'));
  // tabs
  const tabs = $('#homeTabs');
  const moveInd = () => { const on = $('.on', tabs); const ind = $('.ind', tabs); ind.style.left = on.offsetLeft + 'px'; ind.style.width = on.offsetWidth + 'px'; };
  moveInd(); document.fonts?.ready.then(moveInd);
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', tabs).forEach((x) => x.classList.toggle('on', x === b)); moveInd();
    const t = b.dataset.tab;
    let list = [...S.products];
    if (t === 'featured') list = list.filter((p) => p.featured);
    if (t === 'new') list.sort((a, b2) => b2.createdAt - a.createdAt);
    if (t === 'popular') list = S.popular.map(byId).filter(Boolean);
    if (t === 'offer') list = list.filter((p) => off(p) > 0).sort((a, b2) => off(b2) - off(a));
    const grid = $('#homeGrid');
    grid.innerHTML = list.slice(0, 8).map(card).join('');
    observeReveals(grid);
  });
  // counters
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    const start = performance.now(), dur = 1600;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      el.textContent = bn(Math.round(end * (1 - Math.pow(1 - t, 4)))) + suf;
      if (t < 1) requestAnimationFrame(tick);
    };
    setTimeout(() => requestAnimationFrame(tick), 700);
  });
  startCountdown();
};

function startCountdown() {
  const el = $('#countdown'); if (!el) return;
  const ends = new Date(el.dataset.ends).getTime();
  const prev = {};
  const tick = () => {
    if (!document.body.contains(el)) return clearInterval(timer);
    let ms = Math.max(0, ends - Date.now());
    const v = { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
    for (const [k, n] of Object.entries(v)) {
      if (prev[k] === n) continue; prev[k] = n;
      const b = $(`[data-u="${k}"]`, el);
      b.textContent = bnDigits(String(n).padStart(2, '0'));
      b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick');
    }
  };
  const timer = setInterval(tick, 1000); tick();
}

// ----- shop -----
views.shop = (params, query) => {
  const cat = params.id || query.get('category') || '';
  const c = S.categories.find((x) => x.id === cat);
  const title = c ? c.name : query.get('q') ? `"${esc(query.get('q'))}" এর ফলাফল` : 'সব পণ্য';
  return `
  <section class="page-hero wrap">
    <div class="crumbs" data-reveal><a href="/" data-link>হোম</a><span>/</span>${c ? `<a href="/shop" data-link>সব পণ্য</a><span>/</span><span>${esc(c.name)}</span>` : '<span>সব পণ্য</span>'}</div>
    <h1 data-reveal>${title}</h1>
    ${c?.tagline ? `<p class="muted" data-reveal style="margin-top:10px;font-size:19px">${esc(c.tagline)}</p>` : ''}
  </section>
  <section class="wrap">
    <div class="toolbar" data-reveal>
      <div class="chips" id="catChips">
        <a href="/shop" data-link class="chip${!cat ? ' on' : ''}">সব</a>
        ${S.categories.map((x) => `<a href="/category/${esc(x.id)}" data-link class="chip${x.id === cat ? ' on' : ''}">${esc(x.name)} <small>${bn(x.count)}</small></a>`).join('')}
      </div>
      <select class="select" id="sort" aria-label="সাজান">
        <option value="new">নতুন আগে</option>
        <option value="popular">জনপ্রিয়</option>
        <option value="price-asc">দাম: কম থেকে বেশি</option>
        <option value="price-desc">দাম: বেশি থেকে কম</option>
        <option value="discount">সর্বোচ্চ ছাড়</option>
      </select>
    </div>
    <p class="muted" id="resultCount" style="margin-bottom:22px"></p>
    <div class="grid" id="shopGrid"></div>
  </section>`;
};
views.shop.mount = (params, query) => {
  const cat = params.id || query.get('category') || '';
  const q = (query.get('q') || '').toLowerCase();
  const sortSel = $('#sort');
  sortSel.value = query.get('sort') || 'new';
  const draw = () => {
    let list = S.products.filter((p) => (!cat || p.category === cat) && (!q || (p.title + ' ' + p.description).toLowerCase().includes(q)));
    const sort = sortSel.value;
    if (sort === 'new') list.sort((a, b) => b.createdAt - a.createdAt);
    if (sort === 'popular') { const rank = new Map(S.popular.map((id, i) => [id, i])); list.sort((a, b) => (rank.get(a.id) ?? 1e9) - (rank.get(b.id) ?? 1e9)); }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'discount') list.sort((a, b) => off(b) - off(a));
    $('#resultCount').textContent = `${bn(list.length)}টি পণ্য পাওয়া গেছে`;
    $('#shopGrid').innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty" style="grid-column:1/-1"><div class="ei">${ic('search', 44, 1.5)}</div><h3>কোনো পণ্য পাওয়া যায়নি</h3><p>অন্য কিছু খুঁজে দেখুন বা সব পণ্য ব্রাউজ করুন।</p><a href="/shop" data-link class="btn">সব পণ্য</a></div>`;
    observeReveals($('#shopGrid'));
  };
  sortSel.addEventListener('change', () => {
    const u = new URL(location.href); u.searchParams.set('sort', sortSel.value); history.replaceState(null, '', u); draw();
  });
  draw();
};

// ----- product -----
views.product = (params) => {
  const p = byId(params.id);
  if (!p) return views.notFound();
  const pct = off(p);
  const s = S.settings;
  const related = S.products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const stockCls = p.soldOut ? 'out' : p.stock <= 5 ? 'low' : '';
  const stockTxt = p.soldOut ? 'স্টক শেষ' : p.stock <= 5 ? `মাত্র ${bn(p.stock)}টি বাকি আছে — দ্রুত অর্ডার করুন` : 'স্টকে আছে, আজই পাঠানো সম্ভব';
  return `
  <section class="wrap" style="padding-top:24px">
    <div class="crumbs"><a href="/" data-link>হোম</a><span>/</span><a href="/category/${esc(p.category)}" data-link>${esc(catName(p.category))}</a><span>/</span><span>${esc(p.title)}</span></div>
    <div class="pdp">
      <div class="gallery" data-reveal="scale">
        <div class="thumbs">${p.images.map((src, i) => `<button class="${i ? '' : 'on'}" data-img="${i}" aria-label="ছবি ${bn(i + 1)}"><img src="${esc(src)}" alt=""></button>`).join('')}</div>
        <div class="main-img" id="mainImg">
          <div class="tags">${pct ? `<span class="tag sale">-${bn(pct)}%</span>` : ''}${p.badge ? `<span class="tag dark">${esc(p.badge)}</span>` : ''}</div>
          <img src="${esc(p.images[0] || '')}" alt="${esc(p.title)}">
        </div>
      </div>
      <div class="pdp-info">
        <a href="/category/${esc(p.category)}" data-link class="kicker" data-reveal>${esc(catName(p.category))}</a>
        <h1 data-reveal style="--d:.05s">${esc(p.title)}</h1>
        <div data-reveal style="--d:.1s">
          <div class="price"><b>${taka(p.price)}</b>${p.comparePrice > p.price ? `<s>${taka(p.comparePrice)}</s>` : ''}</div>
          ${pct ? `<span class="save">আপনি সাশ্রয় করছেন ${taka(p.comparePrice - p.price)}</span>` : ''}
        </div>
        <div class="hr"></div>
        <div data-reveal style="--d:.15s">
          ${(p.options || []).map((o, oi) => `
            <div class="opt-label">${esc(o.name)}: <span data-opt-label="${oi}">বাছাই করুন</span></div>
            <div class="opt-values" data-opt="${oi}">${o.values.map((v) => `<button type="button" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`).join('')}
          <div class="stock-line ${stockCls}"><i></i>${stockTxt}</div>
          <div class="buy-row">
            <div class="qty" id="qty"><button type="button" data-q="-1" aria-label="কমান">−</button><span>১</span><button type="button" data-q="1" aria-label="বাড়ান">+</button></div>
            <button class="btn ghost" id="addBtn"${p.soldOut ? ' disabled' : ''}>${ic('bag', 20)} কার্টে যোগ করুন</button>
          </div>
          <button class="btn accent block magnetic" id="buyNow" style="margin-top:12px"${p.soldOut ? ' disabled' : ''}>এখনই অর্ডার করুন ${ic('arrow', 20)}</button>
          <div class="perks">
            <div class="perk"><span class="pi">${ic('cash', 20)}</span><div><b>ক্যাশ অন ডেলিভারি</b>পণ্য হাতে পেয়ে টাকা দিন</div></div>
            <div class="perk"><span class="pi">${ic('truck', 20)}</span><div><b>ঢাকায় ${taka(s.deliveryInsideDhaka)}, বাইরে ${taka(s.deliveryOutsideDhaka)}</b>${s.freeDeliveryMin ? `${taka(s.freeDeliveryMin)}+ অর্ডারে ফ্রি` : 'সারাদেশে ডেলিভারি'}</div></div>
          </div>
        </div>
        <div data-reveal style="margin-top:20px;--d:.2s">
          <details class="acc" open><summary>পণ্যের বিবরণ<span class="plus"></span></summary><div class="body">${esc(p.description)}</div></details>
          <details class="acc"><summary>ডেলিভারি তথ্য<span class="plus"></span></summary><div class="body">ঢাকার ভিতরে ১–২ দিন, ঢাকার বাইরে ২–৪ কর্মদিবস। অর্ডারের পর আমাদের প্রতিনিধি ফোন করে অর্ডার কনফার্ম করবেন।</div></details>
          <details class="acc"><summary>রিটার্ন ও পরিবর্তন<span class="plus"></span></summary><div class="body">পণ্যে ত্রুটি থাকলে বা ভুল পণ্য পেলে ৭ দিনের মধ্যে জানান — বিনা খরচে পরিবর্তন করে দেওয়া হবে।</div></details>
        </div>
      </div>
    </div>
  </section>
  ${related.length ? `<section class="section wrap">${sectionHead('আরও দেখুন', 'আপনার পছন্দ হতে পারে', arrowLink('/category/' + esc(p.category), 'সব দেখুন'))}<div class="grid">${related.map(card).join('')}</div></section>` : ''}
  <div class="sticky-buy" id="stickyBuy">
    <div class="t">${taka(p.price)}<span>${esc(p.title)}</span></div>
    <button class="btn accent sm" id="stickyBtn"${p.soldOut ? ' disabled' : ''}>অর্ডার করুন</button>
  </div>`;
};
views.product.mount = (params) => {
  const p = byId(params.id); if (!p) return;
  document.title = `${p.title} — ${S.settings.storeName}`;
  const chosen = {}; let qty = 1;
  const main = $('#mainImg'), mainImg = $('img', main);
  $$('.thumbs button').forEach((b) => b.addEventListener('click', () => {
    $$('.thumbs button').forEach((x) => x.classList.toggle('on', x === b));
    mainImg.style.opacity = 0;
    setTimeout(() => { mainImg.src = p.images[+b.dataset.img]; mainImg.style.opacity = 1; }, 180);
  }));
  if (matchMedia('(hover: hover)').matches) {
    main.addEventListener('mousemove', (e) => {
      const r = main.getBoundingClientRect();
      mainImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });
    main.addEventListener('mouseenter', () => main.classList.add('zoom'));
    main.addEventListener('mouseleave', () => main.classList.remove('zoom'));
  }
  $$('[data-opt]').forEach((group) => group.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const o = p.options[+group.dataset.opt];
    chosen[o.name] = b.dataset.v;
    $$('button', group).forEach((x) => x.classList.toggle('on', x === b));
    group.classList.remove('err');
    $(`[data-opt-label="${group.dataset.opt}"]`).textContent = b.dataset.v;
  }));
  $('#qty').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    qty = Math.max(1, Math.min(Math.min(20, p.stock), qty + +b.dataset.q));
    $('#qty span').textContent = bn(qty);
  });
  const valid = () => {
    const missing = (p.options || []).findIndex((o) => !chosen[o.name]);
    if (missing >= 0) {
      const g = $(`[data-opt="${missing}"]`);
      g.classList.remove('err'); void g.offsetWidth; g.classList.add('err');
      g.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast(`${p.options[missing].name} নির্বাচন করুন`, null, true);
      return false;
    }
    return true;
  };
  $('#addBtn').addEventListener('click', () => { if (valid()) { addToCart(p.id, qty, { ...chosen }, mainImg); } });
  const buy = () => { if (valid()) { addToCart(p.id, qty, { ...chosen }); navigate('/checkout'); } };
  $('#buyNow').addEventListener('click', buy);
  $('#stickyBtn').addEventListener('click', buy);
  const sticky = $('#stickyBuy');
  const io = new IntersectionObserver(([en]) => sticky.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0));
  io.observe($('#buyNow'));
  cleanups.push(() => io.disconnect());
};

// ----- wishlist -----
views.wishlist = () => {
  const list = S.wish.map(byId).filter(Boolean);
  return `
  <section class="page-hero wrap"><div class="crumbs"><a href="/" data-link>হোম</a><span>/</span><span>পছন্দের তালিকা</span></div><h1 data-reveal>পছন্দের তালিকা</h1></section>
  <section class="wrap">${list.length ? `<div class="grid">${list.map(card).join('')}</div>` :
    `<div class="empty"><div class="ei">${ic('heart', 44, 1.5)}</div><h3>তালিকা এখনো খালি</h3><p>পণ্যের ছবিতে হার্ট আইকনে চাপ দিয়ে পছন্দের পণ্য সেভ করুন।</p><a href="/shop" data-link class="btn">পণ্য দেখুন ${ic('arrow', 20)}</a></div>`}</section>`;
};

// ----- checkout -----
views.checkout = () => {
  const lines = cartLines();
  if (!lines.length) return `
    <section class="wrap"><div class="empty" style="padding-top:120px"><div class="ei">${ic('bag', 44, 1.5)}</div><h3>আপনার কার্ট খালি</h3><p>চেকআউট করার আগে কার্টে কিছু পণ্য যোগ করুন।</p><a href="/shop" data-link class="btn">কেনাকাটা শুরু করুন ${ic('arrow', 20)}</a></div></section>`;
  const saved = store('dk_customer') || {};
  return `
  <section class="page-hero wrap" style="padding-bottom:10px"><div class="crumbs"><a href="/" data-link>হোম</a><span>/</span><span>চেকআউট</span></div><h1 data-reveal>চেকআউট</h1></section>
  <section class="wrap">
    <form class="checkout" id="checkoutForm" novalidate>
      <div style="display:flex;flex-direction:column;gap:22px">
        <div class="panel" data-reveal>
          <h2><span class="num">১</span>ডেলিভারি তথ্য</h2>
          <div class="row2">
            <div class="field"><label for="f-name">আপনার নাম <em>*</em></label><input class="input" id="f-name" name="name" autocomplete="name" placeholder="পূর্ণ নাম" value="${esc(saved.name || '')}"><span class="err">আপনার নাম লিখুন</span></div>
            <div class="field"><label for="f-phone">মোবাইল নম্বর <em>*</em></label><input class="input" id="f-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01XXXXXXXXX" value="${esc(saved.phone || '')}"><span class="err">সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন</span></div>
          </div>
          <div class="field"><label for="f-district">জেলা <em>*</em></label>
            <select class="select" id="f-district" name="district"><option value="">জেলা নির্বাচন করুন</option>${DISTRICTS.map((d) => `<option${saved.district === d ? ' selected' : ''}>${d}</option>`).join('')}</select>
            <span class="err">জেলা নির্বাচন করুন</span></div>
          <div class="field"><label for="f-address">পূর্ণ ঠিকানা <em>*</em></label><textarea id="f-address" name="address" autocomplete="street-address" placeholder="বাসা/ফ্ল্যাট নং, রোড, এলাকা, থানা">${esc(saved.address || '')}</textarea><span class="err">পূর্ণ ঠিকানা লিখুন</span></div>
          <div class="field" style="margin-bottom:0"><label for="f-note">অর্ডার নোট (ঐচ্ছিক)</label><input class="input" id="f-note" name="note" placeholder="ডেলিভারি সংক্রান্ত বিশেষ কোনো নির্দেশনা"></div>
        </div>
        <div class="panel" data-reveal style="--d:.1s">
          <h2><span class="num">২</span>পেমেন্ট পদ্ধতি</h2>
          <div class="pay-card"><span class="radio"></span><div><b>ক্যাশ অন ডেলিভারি</b><span class="muted">পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে টাকা দিন</span></div><span class="cash">${ic('cash', 28)}</span></div>
          <p class="muted" style="margin-top:14px;font-size:14.5px">অর্ডার করার পর আমাদের প্রতিনিধি আপনাকে ফোন করে অর্ডারটি কনফার্ম করবেন। আগে কোনো টাকা দিতে হবে না।</p>
        </div>
      </div>
      <aside class="panel summary" data-reveal="scale" style="--d:.15s">
        <h2>অর্ডার সারসংক্ষেপ</h2>
        <div>${lines.map((l) => `
          <div class="line"><span class="qbadge"><img src="${esc(l.p.images[0])}" alt=""><i>${bn(l.qty)}</i></span>
          <div><h4>${esc(l.p.title)}</h4><div class="opts">${Object.entries(l.options || {}).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(' · ')}</div></div>
          <b style="font-family:var(--head)">${taka(l.p.price * l.qty)}</b></div>`).join('')}</div>
        <div style="margin-top:18px">
          <div class="sum-row"><span class="muted">সাবটোটাল</span><span>${taka(cartSubtotal())}</span></div>
          <div class="sum-row"><span class="muted">ডেলিভারি চার্জ</span><span id="deliveryAmt">জেলা বাছাই করুন</span></div>
          <div class="sum-row total"><span>সর্বমোট</span><span id="totalAmt">${taka(cartSubtotal())}</span></div>
        </div>
        <button class="btn accent block" type="submit" id="placeOrder">অর্ডার কনফার্ম করুন ${ic('arrow', 20)}</button>
        <div class="secure">${ic('shield', 18)} আপনার তথ্য নিরাপদ ও গোপন থাকবে</div>
      </aside>
    </form>
  </section>`;
};
function deliveryFor(district, subtotal) {
  const s = S.settings;
  if (!district) return null;
  if (s.freeDeliveryMin && subtotal >= s.freeDeliveryMin) return 0;
  return district === 'ঢাকা' ? s.deliveryInsideDhaka : s.deliveryOutsideDhaka;
}
views.checkout.mount = () => {
  const form = $('#checkoutForm'); if (!form) return;
  const sub = cartSubtotal();
  const calc = () => {
    const d = deliveryFor(form.district.value, sub);
    $('#deliveryAmt').textContent = d === null ? 'জেলা বাছাই করুন' : d === 0 ? 'ফ্রি' : taka(d);
    $('#totalAmt').textContent = taka(sub + (d || 0));
  };
  form.district.addEventListener('change', calc); calc();
  form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('bad'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const phone = form.phone.value.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[^\d]/g, '').replace(/^88/, '');
    const checks = [
      [form.name, form.name.value.trim().length >= 2],
      [form.phone, /^01[3-9]\d{8}$/.test(phone)],
      [form.district, !!form.district.value],
      [form.address, form.address.value.trim().length >= 5],
    ];
    let first = null;
    for (const [el, ok] of checks) { el.closest('.field').classList.toggle('bad', !ok); if (!ok && !first) first = el; }
    if (first) { first.focus(); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const btn = $('#placeOrder');
    btn.disabled = true; btn.innerHTML = '<span class="spin"></span> অর্ডার হচ্ছে...';
    const customer = { name: form.name.value, phone, district: form.district.value, address: form.address.value, note: form.note.value };
    try {
      const lines = cartLines();
      const res = await api('/api/orders', { method: 'POST', body: JSON.stringify({ customer, items: lines.map((l) => ({ productId: l.id, qty: l.qty, options: l.options })) }) });
      store('dk_customer', { name: customer.name, phone, district: customer.district, address: customer.address });
      sessionStorage.setItem('dk_last', JSON.stringify({ ...res, name: customer.name, phone, lines: lines.map((l) => ({ title: l.p.title, image: l.p.images[0], qty: l.qty, price: l.p.price })) }));
      S.cart = []; saveCart();
      refreshProducts();
      navigate('/order/' + res.id);
    } catch (err) {
      toast(err.message, null, true);
      btn.disabled = false; btn.innerHTML = `অর্ডার কনফার্ম করুন ${ic('arrow', 20)}`;
    }
  });
};

// ----- success -----
views.order = (params) => {
  const last = JSON.parse(sessionStorage.getItem('dk_last') || 'null');
  const o = last && last.id === params.id ? last : null;
  const s = S.settings;
  return `
  <section class="wrap success">
    <svg class="check-anim" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="54" stroke="var(--ok)" stroke-width="6"/><path d="m38 62 15 15 30-33" stroke="var(--ok)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <h1 data-reveal>ধন্যবাদ${o ? ', ' + esc(o.name.split(' ')[0]) : ''}! অর্ডার সফল হয়েছে</h1>
    <div class="order-no" data-reveal style="--d:.1s">অর্ডার নম্বর <b>#${bnDigits(esc(params.id))}</b></div>
    <p class="muted" data-reveal style="--d:.15s;font-size:18px">আমাদের প্রতিনিধি শিগগিরই ${o ? `<b style="color:var(--ink)">${bnDigits(esc(o.phone))}</b> নম্বরে` : 'আপনাকে'} ফোন করে অর্ডারটি কনফার্ম করবেন।<br>পণ্য হাতে পেয়ে ${o ? `<b style="color:var(--ink)">${taka(o.total)}</b>` : 'টাকা'} পরিশোধ করুন।</p>
    ${timeline('pending')}
    ${o ? `<div class="panel" data-reveal style="text-align:left;--d:.2s">${o.lines.map((l) => `
      <div class="line" style="grid-template-columns:64px 1fr auto;align-items:center"><img src="${esc(l.image)}" alt="" style="width:64px;height:76px"><div><h4>${esc(l.title)}</h4><span class="muted">${bn(l.qty)} × ${taka(l.price)}</span></div><b style="font-family:var(--head)">${taka(l.qty * l.price)}</b></div>`).join('')}
      <div style="margin-top:16px"><div class="sum-row"><span class="muted">সাবটোটাল</span><span>${taka(o.subtotal)}</span></div><div class="sum-row"><span class="muted">ডেলিভারি</span><span>${o.delivery ? taka(o.delivery) : 'ফ্রি'}</span></div><div class="sum-row total" style="margin-bottom:0"><span>ক্যাশ অন ডেলিভারি</span><span>${taka(o.total)}</span></div></div>
    </div>` : ''}
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:30px">
      <a href="/shop" data-link class="btn">আরও কেনাকাটা করুন ${ic('arrow', 20)}</a>
      <a href="/track?id=${esc(params.id)}" data-link class="btn ghost">অর্ডার ট্র্যাক করুন</a>
    </div>
    ${s.phone ? `<p class="muted" style="margin-top:26px">যেকোনো প্রয়োজনে কল করুন: <a href="tel:${esc(s.phone)}" style="color:var(--ink);font-weight:600">${esc(s.phone)}</a></p>` : ''}
  </section>`;
};
views.order.mount = () => { confetti(); animateTimeline(); };

function timeline(status) {
  const cancelled = status === 'cancelled';
  const idx = cancelled ? 0 : FLOW.indexOf(status);
  const icons = ['check', 'phone', 'truck', 'box'];
  const pct = cancelled ? 0 : (idx / (FLOW.length - 1)) * 80;
  return `<div class="timeline" data-reveal style="--d:.2s"><span class="bar" data-w="${pct}" style="width:0"></span>
    ${FLOW.map((st, i) => {
      const cls = cancelled && i === 0 ? 'cancel' : i <= idx ? 'done' : '';
      return `<div class="${cls}"><i>${ic(cancelled && i === 0 ? 'x' : icons[i], 20, 2.2)}</i>${cancelled && i === 0 ? STATUS.cancelled : STATUS[st]}</div>`;
    }).join('')}</div>`;
}
const animateTimeline = () => setTimeout(() => $$('.timeline .bar').forEach((b) => (b.style.width = b.dataset.w + '%')), 500);

// ----- track -----
views.track = (_, query) => `
  <section class="page-hero wrap"><div class="crumbs"><a href="/" data-link>হোম</a><span>/</span><span>অর্ডার ট্র্যাক</span></div><h1 data-reveal>অর্ডার ট্র্যাক করুন</h1>
    <p class="muted" data-reveal style="margin-top:10px;font-size:19px">অর্ডার নম্বর ও মোবাইল নম্বর দিয়ে জেনে নিন আপনার অর্ডার কোথায় আছে।</p></section>
  <section class="wrap" style="max-width:820px">
    <form class="panel" id="trackForm" data-reveal>
      <div class="row2">
        <div class="field"><label for="t-id">অর্ডার নম্বর</label><input class="input" id="t-id" name="id" inputmode="numeric" placeholder="যেমন: ১০২৫" value="${esc(query.get('id') || '')}"></div>
        <div class="field"><label for="t-phone">মোবাইল নম্বর</label><input class="input" id="t-phone" name="phone" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX" value="${esc((store('dk_customer') || {}).phone || '')}"></div>
      </div>
      <button class="btn block" type="submit">${ic('search', 20)} খুঁজুন</button>
    </form>
    <div id="trackResult" style="margin-top:26px"></div>
  </section>`;
views.track.mount = () => {
  $('#trackForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, out = $('#trackResult');
    out.innerHTML = '<div class="sk" style="height:220px"></div>';
    try {
      const o = await api(`/api/orders/track?id=${encodeURIComponent(f.id.value)}&phone=${encodeURIComponent(f.phone.value)}`);
      out.innerHTML = `<div class="panel" style="animation:pageIn .6s var(--ease-out)">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><h2 style="margin:0">অর্ডার #${bnDigits(o.id)}</h2><span class="tag ${o.status === 'cancelled' ? 'sale' : 'dark'}" style="align-self:center">${STATUS[o.status]}</span></div>
        <p class="muted">${new Date(o.createdAt).toLocaleString('bn-BD', { dateStyle: 'long', timeStyle: 'short' })} · মোট ${taka(o.total)}</p>
        ${timeline(o.status)}
        ${o.items.map((l) => `<div class="line" style="grid-template-columns:56px 1fr auto;align-items:center;animation:none"><img src="${esc(l.image)}" alt="" style="width:56px;height:66px"><div><h4>${esc(l.title)}</h4><span class="muted">${bn(l.qty)} × ${taka(l.price)}</span></div></div>`).join('')}
      </div>`;
      observeReveals(out); animateTimeline();
    } catch (err) {
      out.innerHTML = `<div class="empty" style="padding:40px"><div class="ei">${ic('box', 44, 1.5)}</div><h3>অর্ডার পাওয়া যায়নি</h3><p>${esc(err.message)}</p></div>`;
    }
  });
  if ($('#t-id').value && $('#t-phone').value) $('#trackForm').requestSubmit();
};

views.notFound = () => `<section class="wrap"><div class="empty" style="padding-top:120px"><div class="ei" style="font-family:var(--head);font-size:36px;font-weight:800">৪০৪</div><h3>পাতাটি পাওয়া যায়নি</h3><p>আপনি যে পাতাটি খুঁজছেন সেটি নেই বা সরানো হয়েছে।</p><a href="/" data-link class="btn">হোমে ফিরুন</a></div></section>`;

// ---------------- cart drawer ----------------
function renderDrawer() {
  const lines = cartLines();
  const sub = cartSubtotal();
  const min = S.settings.freeDeliveryMin || 0;
  const left = Math.max(0, min - sub);
  $('#drawer').innerHTML = `
    <div class="drawer-head"><h3>আপনার কার্ট <sup>(${bn(cartCount())})</sup></h3><button class="icon-btn" data-close-cart aria-label="বন্ধ">${ic('x', 24)}</button></div>
    ${lines.length && min ? `<div class="ship-bar">${left ? `আর মাত্র <b>${taka(left)}</b> কিনলেই ডেলিভারি <b>ফ্রি!</b>` : '🎉 অভিনন্দন! আপনি <b>ফ্রি ডেলিভারি</b> পাচ্ছেন'}
      <div class="track"><div class="fill" style="width:${Math.min(100, (sub / min) * 100)}%"></div></div></div>` : ''}
    <div class="drawer-items">${lines.length ? lines.map((l, i) => `
      <div class="line" style="--d:${i * 0.05}s" data-key="${esc(l.key)}">
        <a href="/product/${l.id}" data-link><img src="${esc(l.p.images[0])}" alt=""></a>
        <div><h4>${esc(l.p.title)}</h4>
          <div class="opts">${Object.entries(l.options || {}).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(' · ')}</div>
          <div class="row"><div class="qty sm"><button data-dq="-1" aria-label="কমান">−</button><span>${bn(l.qty)}</span><button data-dq="1" aria-label="বাড়ান">+</button></div><b style="font-family:var(--head)">${taka(l.p.price * l.qty)}</b></div>
          <button class="rm" data-rm>সরিয়ে দিন</button>
        </div>
      </div>`).join('') : `<div class="empty" style="padding:60px 0"><div class="ei">${ic('bag', 44, 1.5)}</div><h3>কার্ট খালি</h3><p>পছন্দের পণ্য যোগ করুন।</p><a href="/shop" data-link class="btn">কেনাকাটা শুরু করুন</a></div>`}
    </div>
    ${lines.length ? `<div class="drawer-foot">
      <div class="sum-row"><span class="muted">সাবটোটাল</span><span>${taka(sub)}</span></div>
      <div class="sum-row"><span class="muted">ডেলিভারি</span><span class="muted">চেকআউটে হিসাব হবে</span></div>
      <div class="sum-row total"><span>মোট</span><span>${taka(sub)}</span></div>
      <a href="/checkout" data-link class="btn accent block">চেকআউট করুন ${ic('arrow', 20)}</a>
      <div class="cod-note">${ic('cash', 18)} ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে টাকা দিন</div>
    </div>` : ''}`;
}
function openCart() { renderDrawer(); $('#drawer').classList.add('open'); $('#backdrop').classList.add('show'); document.body.classList.add('lock'); }
function closeOverlays() {
  $('#drawer').classList.remove('open'); $('#backdrop').classList.remove('show');
  $('#search').classList.remove('open'); $('#mobileNav').classList.remove('open');
  document.body.classList.remove('lock');
}

$('#drawer').addEventListener('click', (e) => {
  const line = e.target.closest('.line'); if (!line) return;
  const l = S.cart.find((x) => x.key === line.dataset.key); if (!l) return;
  const dq = e.target.closest('[data-dq]');
  if (dq) {
    const p = byId(l.id);
    l.qty = Math.max(1, Math.min(20, p ? p.stock : 20, l.qty + +dq.dataset.dq));
    saveCart();
  }
  if (e.target.closest('[data-rm]')) {
    line.classList.add('removing');
    setTimeout(() => { S.cart = S.cart.filter((x) => x !== l); saveCart(); }, 320);
  }
});

// ---------------- search ----------------
function openSearch() { $('#search').classList.add('open'); document.body.classList.add('lock'); setTimeout(() => $('#searchInput').focus(), 100); drawSearch(); }
function drawSearch() {
  const q = $('#searchInput').value.trim().toLowerCase();
  const list = q ? S.products.filter((p) => (p.title + ' ' + p.description + ' ' + catName(p.category)).toLowerCase().includes(q)) : S.products.filter((p) => p.featured);
  $('#searchResults').innerHTML = (q ? '' : '<p class="muted" style="grid-column:1/-1">জনপ্রিয় পণ্য</p>') +
    (list.length ? list.slice(0, 12).map((p, i) => `<a href="/product/${p.id}" data-link class="sr-item" style="--d:${i * 0.03}s"><img src="${esc(p.images[0])}" alt=""><div><b>${esc(p.title)}</b><span class="muted">${taka(p.price)}</span></div></a>`).join('')
      : `<p class="muted" style="grid-column:1/-1">"${esc(q)}" এর জন্য কিছু পাওয়া যায়নি।</p>`) +
    (q && list.length > 12 ? `<a href="/shop?q=${encodeURIComponent(q)}" data-link class="link-arrow" style="grid-column:1/-1"><span>সব ${bn(list.length)}টি ফলাফল দেখুন</span>${ic('arrow', 20)}</a>` : '');
}
let searchTimer;
$('#searchInput').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(drawSearch, 120); });
$('#searchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.value.trim()) navigate('/shop?q=' + encodeURIComponent(e.target.value.trim())); });

// ---------------- effects ----------------
let revealIO;
function observeReveals(root = document) {
  if (reduceMotion) { $$('[data-reveal]', root).forEach((el) => el.classList.add('in')); return; }
  revealIO ||= new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('[data-reveal]:not(.in)', root).forEach((el) => revealIO.observe(el));
}

let lastY = 0;
function onScroll() {
  const y = scrollY;
  const header = $('#header');
  header.classList.toggle('scrolled', y > 10);
  header.classList.toggle('hide', y > 400 && y > lastY && !document.body.classList.contains('lock'));
  lastY = y;
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  if (!reduceMotion) for (const el of $$('[data-parallax]')) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const c = r.top + r.height / 2 - innerHeight / 2;
    el.style.translate = `0 ${c * +el.dataset.parallax}px`;
  }
}
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });

// magnetic buttons + spotlight cards
if (matchMedia('(hover: hover)').matches && !reduceMotion) {
  document.addEventListener('pointermove', (e) => {
    const m = e.target.closest?.('.magnetic');
    if (m) {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    }
    const sp = e.target.closest?.('.spot');
    if (sp) {
      const r = sp.getBoundingClientRect();
      sp.style.setProperty('--mx', e.clientX - r.left + 'px'); sp.style.setProperty('--my', e.clientY - r.top + 'px');
    }
  });
  document.addEventListener('pointerout', (e) => { const m = e.target.closest?.('.magnetic'); if (m && !m.contains(e.relatedTarget)) m.style.transform = ''; });
}

function confetti() {
  if (reduceMotion) return;
  const c = document.createElement('canvas'); c.id = 'confetti'; document.body.appendChild(c);
  const ctx = c.getContext('2d'); c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio; ctx.scale(devicePixelRatio, devicePixelRatio);
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const colors = [accent, '#141414', '#f5a524', '#17915a', '#4f7cff', '#ffffff'];
  const parts = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 16, vy: Math.random() * -16 - 4,
    w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[(Math.random() * colors.length) | 0],
  }));
  const start = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (now - start < 3500) requestAnimationFrame(frame); else c.remove();
  })(start);
}

// ---------------- router ----------------
const routes = [
  [/^\/$/, 'home'], [/^\/shop\/?$/, 'shop'], [/^\/category\/([\w-]+)$/, 'shop', ['id']], [/^\/product\/([\w-]+)$/, 'product', ['id']],
  [/^\/checkout\/?$/, 'checkout'], [/^\/order\/(\d+)$/, 'order', ['id']], [/^\/track\/?$/, 'track'], [/^\/wishlist\/?$/, 'wishlist'],
];
let cleanups = [];

function render() {
  cleanups.forEach((f) => f()); cleanups = [];
  const path = location.pathname;
  const query = new URLSearchParams(location.search);
  let view = views.notFound, params = {};
  for (const [re, name, keys = []] of routes) {
    const m = path.match(re);
    if (m) { view = views[name]; keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1]))); break; }
  }
  document.title = `${S.settings.storeName} — ${S.settings.tagline || 'অনলাইন শপ'}`;
  const app = $('#app');
  app.innerHTML = view(params, query);
  app.classList.remove('entering'); void app.offsetWidth; app.classList.add('entering');
  view.mount?.(params, query);
  observeReveals(app);
  $$('#nav a, .mobile-nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === path));
  if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120);
  onScroll();
}

function navigate(url, replace) {
  closeOverlays();
  const go = () => {
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
    const u = new URL(url, location.origin);
    if (!u.hash) scrollTo({ top: 0, behavior: 'instant' });
    render();
  };
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(go); else go();
}
addEventListener('popstate', render);

document.addEventListener('click', (e) => {
  const wish = e.target.closest('[data-wish]');
  if (wish) { e.preventDefault(); return toggleWish(wish.dataset.wish, wish); }
  const quick = e.target.closest('[data-quick]');
  if (quick) {
    e.preventDefault();
    const p = byId(quick.dataset.quick);
    if (p.options?.length) return navigate('/product/' + p.id);
    return addToCart(p.id, 1, {}, quick.closest('.card').querySelector('.media img'));
  }
  if (e.target.closest('#openCart')) return openCart();
  if (e.target.closest('#openSearch')) return openSearch();
  if (e.target.closest('#openMenu')) { $('#mobileNav').classList.add('open'); document.body.classList.add('lock'); return; }
  if (e.target.closest('[data-close-cart], #backdrop, #closeSearch, [data-close-menu]')) return closeOverlays();
  const a = e.target.closest('a[href]');
  if (a && a.origin === location.origin && !a.target && !e.metaKey && !e.ctrlKey && !e.shiftKey && !a.hasAttribute('download')) {
    if (a.pathname.startsWith('/admin')) return;
    if (a.pathname === location.pathname && a.search === location.search && a.hash) {
      e.preventDefault(); closeOverlays(); document.getElementById(a.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }); return;
    }
    e.preventDefault();
    navigate(a.pathname + a.search + a.hash);
  }
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOverlays();
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});
addEventListener('storage', (e) => { if (e.key === 'dk_cart') { S.cart = store('dk_cart') || []; updateBadges(); } });

// ---------------- boot ----------------
async function refreshProducts() {
  const [list, popular] = await Promise.all([api('/api/products?sort=new'), api('/api/products?sort=popular')]);
  S.products = list; S.popular = popular.map((p) => p.id);
}

(async function boot() {
  $('#app').innerHTML = `<div class="wrap" style="padding:60px 0"><div class="grid">${'<div class="sk" style="aspect-ratio:4/5"></div>'.repeat(4)}</div></div>`;
  try {
    const [st] = await Promise.all([api('/api/store'), refreshProducts()]);
    S.settings = st.settings; S.categories = st.categories;
  } catch (e) {
    $('#app').innerHTML = `<div class="wrap empty"><h3>দোকান লোড করা যায়নি</h3><p>${esc(e.message)}</p><button class="btn" onclick="location.reload()">আবার চেষ্টা করুন</button></div>`;
    return;
  }
  // Drop cart lines whose products no longer exist
  S.cart = S.cart.filter((l) => byId(l.id)); store('dk_cart', S.cart);
  renderShell();
  render();
})();
})();
