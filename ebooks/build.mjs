// Builds the Eato Neato cookbook PDFs.
// Usage: node ebooks/build.mjs            (all books + sampler)
//        node ebooks/build.mjs soup-season (one book)
// Output: ebooks/dist/*.pdf  (HTML sources land in ebooks/.build for debugging)

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { C, LABEL, icon, iconKey, dish, mascot } from './lib/art.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'eatoneato.com';
const YEAR = 2026;
const ORDER = ['weeknight-wins', 'noodle-around', 'protein-no-fuss', 'soup-season', 'little-sweet-things'];
const ACCENT = { 'noodle-around': '#C8392B', 'protein-no-fuss': '#B5502F' };

const books = {};
for (const slug of ORDER) books[slug] = (await import(pathToFileURL(path.join(here, 'data', slug + '.mjs')).href)).default;
for (const b of Object.values(books)) b.accent = ACCENT[b.slug] || b.bg;

const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(here, '..', 'eato-neato', 'assets', 'logo.png')).toString('base64');
// Fonts are embedded so renders never depend on the network (both are SIL Open Font License).
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(here, 'fonts', f)).toString('base64');
const FONTS = `@font-face{font-family:'Bricolage Grotesque';font-weight:200 800;font-stretch:75% 100%;src:url(${font('bricolage-grotesque.woff2')}) format('woff2');}
@font-face{font-family:'Figtree';font-weight:300 900;src:url(${font('figtree.woff2')}) format('woff2');}
`;
const mins = m => String(m).replace(/^(\d+)/, '$1 min');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const TAGS = { V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten-free', DF: 'Dairy-free', 'GF*': 'Gluten-free with a swap' };

function findChrome() {
  const c = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'];
  const hit = c.find(p => fs.existsSync(p));
  if (!hit) throw new Error('Chrome or Edge not found. Install one to render PDFs.');
  return hit;
}

/* ---------- Styles ---------- */
const css = b => `
@page { size: 148mm 210mm; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: 'Figtree', sans-serif; color: ${C.ink}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 148mm; height: 210mm; position: relative; overflow: hidden; page-break-after: always; background: ${C.paper}; }
.page:last-child { page-break-after: auto; }
h1, h2, h3 { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; letter-spacing: -.02em; margin: 0; line-height: .98; }
p { margin: 0; }
svg { display: block; }
.foot { position: absolute; left: 12mm; right: 12mm; bottom: 7mm; display: flex; justify-content: space-between; font-size: 7.5pt; color: #8B6E60; }
.foot b { color: ${b.accent}; font-weight: 700; }

/* Cover */
.cover { background: ${b.bg}; color: ${b.fg}; padding: 13mm 12mm; display: flex; flex-direction: column; }
.brandrow { display: flex; align-items: center; gap: 3mm; }
.brandrow img { width: 15mm; height: 15mm; border-radius: 50%; background: ${C.paper}; }
.brandrow span { font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 12pt; letter-spacing: .02em; }
.cover h1 { font-size: 44pt; margin-top: 12mm; line-height: .9; }
.cover .sub { font-size: 12pt; margin-top: 5mm; max-width: 100mm; line-height: 1.35; opacity: .92; }
.cover .art { margin: auto -4mm 0; position: relative; height: 92mm; }
.cover .art .disc { position: absolute; left: 50%; top: 50%; width: 88mm; height: 88mm; border-radius: 50%; background: ${C.paper}; transform: translate(-50%,-50%); box-shadow: 0 0 0 3mm ${b.fg}33; }
.cover .art svg { position: absolute; left: 50%; top: 50%; width: 112mm; transform: translate(-50%,-50%); }
.cover .pill { align-self: flex-start; margin-top: 8mm; background: ${b.fg}; color: ${b.bg}; font-weight: 700; font-size: 10pt; padding: 2.2mm 5mm; border-radius: 99px; }

/* Front matter */
.inner { padding: 14mm 13mm 16mm; }
.inner h2 { font-size: 26pt; color: ${b.accent}; }
.hello p.big { font-size: 11.5pt; line-height: 1.55; margin-top: 6mm; }
.how { margin-top: 8mm; display: grid; gap: 4mm; }
.how div { display: grid; grid-template-columns: 9mm 1fr; gap: 3mm; align-items: start; font-size: 9.5pt; line-height: 1.45; }
.how b.n { width: 9mm; height: 9mm; border-radius: 50%; background: ${b.bg}; color: ${b.fg}; display: grid; place-items: center; font-family: 'Bricolage Grotesque'; font-size: 12pt; }
.how strong { display: block; font-size: 10.5pt; }
.legend { margin-top: 7mm; padding: 4mm 5mm; background: ${b.tint}; border-radius: 4mm; font-size: 8.5pt; line-height: 1.5; }
.legend .tags { display: flex; flex-wrap: wrap; gap: 2mm 4mm; margin: 2mm 0; }
.tag { display: inline-block; font-weight: 800; font-size: 7.5pt; background: ${C.paper}; border: .3mm solid ${b.accent}; color: ${b.accent}; border-radius: 99px; padding: .4mm 2mm; margin-right: 1mm; }
.toc { margin-top: 7mm; }
.toc a { display: grid; grid-template-columns: 1fr auto; gap: 3mm; align-items: baseline; padding: 2.6mm 0; border-bottom: .3mm dashed ${C.ink}33; text-decoration: none; color: inherit; }
.toc .t { font-weight: 700; font-size: 10.5pt; }
.toc .m { display: block; font-size: 8pt; color: #8B6E60; margin-top: .5mm; }
.toc .pg { font-family: 'Bricolage Grotesque'; font-weight: 800; color: ${b.accent}; font-size: 12pt; }
.pantry { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin-top: 8mm; }
.pantry div { background: ${b.tint}; border-radius: 4mm; padding: 4mm 2mm 3mm; text-align: center; font-size: 8.5pt; font-weight: 700; }
.pantry svg { width: 15mm; height: 15mm; margin: 0 auto 2mm; }

/* Recipe page A */
.hero { height: 72mm; background: ${b.tint}; position: relative; }
.hero .disc { position: absolute; left: 50%; top: 6mm; width: 60mm; height: 60mm; margin-left: -30mm; border-radius: 50%; background: ${C.paper}; }
.hero svg { position: absolute; left: 50%; top: 6mm; width: 94mm; margin-left: -47mm; }
.hero .from { position: absolute; left: 10mm; top: 7mm; font-size: 7.5pt; font-weight: 700; color: ${b.accent}; }
.ra { padding: 6mm 11mm 0; }
.ra h3 { font-size: 21pt; color: ${b.accent}; }
.ra .desc { font-size: 9.2pt; line-height: 1.45; margin-top: 2.5mm; color: #5B3B2E; }
.chips { display: flex; flex-wrap: wrap; gap: 1.6mm; margin-top: 3.5mm; }
.chip { font-size: 7.8pt; font-weight: 700; padding: .9mm 2.6mm; border-radius: 99px; background: ${b.tint}; }
.chip.p { background: ${b.bg}; color: ${b.fg}; }
.need { margin-top: 5mm; }
.need h4, .rb h4 { font-family: 'Bricolage Grotesque'; font-size: 12pt; margin: 0 0 2.5mm; color: ${C.ink}; }
.ing { display: grid; grid-template-columns: 1fr 1fr; gap: 2.6mm 4mm; }
.ing div { display: grid; grid-template-columns: 10.5mm 1fr; gap: 2.4mm; align-items: center; font-size: 9pt; line-height: 1.25; }
.ing .ic { width: 10.5mm; height: 10.5mm; border-radius: 50%; background: ${b.tint}; padding: 1.2mm; }
.ing .ic svg { width: 100%; height: 100%; }
.ing b { display: block; font-size: 8.2pt; color: ${b.accent}; }
.ing.dense { gap: 1.8mm 4mm; }
.ing.dense div { font-size: 8.2pt; grid-template-columns: 9mm 1fr; } .ing.dense .ic { width: 9mm; height: 9mm; padding: 1mm; } .ing.dense b { font-size: 7.6pt; }

/* Recipe page B */
.rb { padding: 12mm 12mm 0; }
.rb .kicker { font-size: 8pt; font-weight: 700; color: #8B6E60; }
.rb h2 { font-size: 20pt; color: ${b.accent}; margin: 1mm 0 6mm; }
.steps { display: grid; gap: 4.2mm; }
.step { display: grid; grid-template-columns: 9mm 1fr; gap: 3.5mm; align-items: start; }
.step b { width: 9mm; height: 9mm; border-radius: 50%; background: ${b.bg}; color: ${b.fg}; display: grid; place-items: center; font-family: 'Bricolage Grotesque'; font-size: 12pt; font-weight: 800; }
.step p { font-size: 10.4pt; line-height: 1.5; padding-top: .8mm; }
.tipbox { position: absolute; left: 12mm; right: 12mm; bottom: 15mm; background: ${b.tint}; border-radius: 5mm; padding: 4mm 5mm 4mm 4mm; display: grid; grid-template-columns: 15mm 1fr; gap: 3mm; align-items: center; }
.tipbox strong { font-family: 'Bricolage Grotesque'; font-size: 11pt; color: ${b.accent}; display: block; margin-bottom: .6mm; }
.tipbox p { font-size: 8.6pt; line-height: 1.45; }

/* Back cover */
.back { background: ${b.bg}; color: ${b.fg}; padding: 16mm 13mm; display: flex; flex-direction: column; }
.back h2 { font-size: 30pt; color: ${b.fg}; margin-top: 6mm; }
.back p { font-size: 10.5pt; line-height: 1.5; margin-top: 4mm; max-width: 110mm; }
.shelf { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin-top: 9mm; }
.mini { aspect-ratio: 3/4; border-radius: 1.2mm 2.5mm 2.5mm 1.2mm; padding: 2.4mm 2.4mm 0 3.2mm; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 1.5mm 3mm rgba(0,0,0,.2); }
.mini small { font-size: 4pt; font-weight: 800; letter-spacing: .06em; opacity: .85; }
.mini span { font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 8.5pt; line-height: .95; margin-top: 1mm; }
.mini svg { margin-top: auto; width: 100%; }
.minicap { font-size: 7.5pt; margin-top: 1.5mm; font-weight: 600; }
.back .site { margin-top: auto; font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 16pt; }
.back .legal { font-size: 7pt; opacity: .75; margin-top: 3mm; line-height: 1.5; }
`;

/* ---------- Page builders ---------- */
const footer = (b, n, label) => `<div class="foot"><span>${esc(label || b.title)}</span><b>${n}</b></div>`;

function coverPage(b, pillText) {
  return `<section class="page cover">
    <div class="brandrow"><img src="${logo}" alt=""><span>EATO NEATO</span></div>
    <h1>${esc(b.title)}</h1>
    <p class="sub">${esc(b.sub)}</p>
    <div class="art"><div class="disc"></div>${dish(b.cover, b.slug + 'cover')}</div>
    <div class="pill">${esc(pillText)}</div>
  </section>`;
}

function helloPage(b, n, opts = {}) {
  const tagsUsed = [...new Set(b.recipes.flatMap(r => r.tags))];
  const legend = Object.entries(TAGS).filter(([k]) => tagsUsed.includes(k)).map(([k, v]) => `<span><span class="tag">${k}</span>${v}</span>`).join('');
  return `<section class="page"><div class="inner hello">
    <h2>${esc(opts.heading || 'Hi, cook.')}</h2>
    <p class="big">${esc(b.hello)}</p>
    <div class="how">
      <div><b class="n">1</b><span><strong>Look over the ingredients</strong>Every ingredient is drawn on the first page of each recipe, so you can check the fridge at a glance.</span></div>
      <div><b class="n">2</b><span><strong>Read the steps once through</strong>The method sits on the facing page, one step at a time, with times and visual cues.</span></div>
      <div><b class="n">3</b><span><strong>Cook, taste, adjust</strong>Season as you go. Every stove runs a little hot or cold, so trust the cues over the clock.</span></div>
    </div>
    <div class="legend">
      <strong>Labels on each recipe</strong>
      <div class="tags">${legend}</div>
      ${b.proteinNote ? `<p>${esc(b.proteinNote)}</p>` : ''}
      <p>Measurements are US cups and spoons with metric weights. Oven temperatures are for a conventional oven; for fan or convection, lower by 25°F (15°C). Some cheeses, like parmesan, are made with animal rennet, so look for a vegetarian version if that matters to you.</p>
    </div>
  </div>${footer(b, n, opts.label)}</section>`;
}

function contentsPage(b, n, start, opts = {}) {
  const rows = b.recipes.map((r, i) => `<a href="#r${i}"><span><span class="t">${esc(r.t)}</span><span class="m">${esc(r.from ? 'From ' + r.from + ', ' : '')}${esc(mins(r.m))}, serves ${esc(r.s)}</span></span><span class="pg">${start + i * 2}</span></a>`).join('');
  return `<section class="page"><div class="inner">
    <h2>What's inside</h2>
    <div class="toc">${rows}</div>
  </div>${footer(b, n, opts.label)}</section>`;
}

function pantryPage(b, n) {
  const count = {};
  for (const r of b.recipes) for (const line of r.i) {
    const k = iconKey(line.split('|')[1]);
    if (['jar', 'water'].includes(k)) continue;
    count[k] = (count[k] || 0) + 1;
  }
  const top = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 12);
  return `<section class="page"><div class="inner">
    <h2>Stock up</h2>
    <p class="big" style="font-size:10.5pt;line-height:1.5;margin-top:5mm">These show up again and again in this book. Keep them around and you're always about twenty minutes from dinner.</p>
    <div class="pantry">${top.map(([k, c]) => `<div>${icon(k)}${esc(LABEL[k] || k)}<br><span style="font-weight:500;color:#8B6E60">in ${c} recipe${c > 1 ? 's' : ''}</span></div>`).join('')}</div>
  </div>${footer(b, n)}</section>`;
}

function recipePages(b, r, i, n, label) {
  const ing = r.i.map(line => {
    const [q, item] = line.split('|');
    return `<div><span class="ic">${icon(iconKey(item))}</span><span><b>${esc(q)}</b>${esc(item)}</span></div>`;
  }).join('');
  const chips = [`Serves ${r.s}`, mins(r.m)].map(c => `<span class="chip">${esc(c)}</span>`).join('')
    + (r.p ? `<span class="chip p">About ${esc(r.p)}g protein${r.pNote ? ' (' + esc(r.pNote) + ')' : ''}</span>` : '')
    + r.tags.map(t => `<span class="tag" title="${TAGS[t]}">${t}</span>`).join('');
  const dense = r.i.length > 10 ? ' dense' : '';
  const a = `<section class="page" id="r${i}">
    <div class="hero"><div class="disc"></div>${dish(r.dish, r.t)}${r.from ? `<span class="from">From ${esc(r.from)}</span>` : ''}</div>
    <div class="ra">
      <h3>${esc(r.t)}</h3>
      <p class="desc">${esc(r.d)}</p>
      <div class="chips">${chips}</div>
      <div class="need"><h4>You'll need</h4><div class="ing${dense}">${ing}</div></div>
    </div>${footer(b, n, label)}</section>`;
  const steps = r.k.map((s, j) => `<div class="step"><b>${j + 1}</b><p>${esc(s)}</p></div>`).join('');
  const bb = `<section class="page">
    <div class="rb">
      <div class="kicker">Let's cook</div>
      <h2>${esc(r.t)}</h2>
      <div class="steps">${steps}</div>
    </div>
    <div class="tipbox">${mascot(56)}<div><strong>Neato tip</strong><p>${esc(r.tip)}</p></div></div>
    ${footer(b, n + 1, label)}</section>`;
  return a + bb;
}

const miniCover = b => `<div><div class="mini" style="background:${b.bg};color:${b.fg}"><small>EATO NEATO</small><span>${esc(b.title)}</span>${dish(b.cover, b.slug + 'mini')}</div></div>`;

function backPage(b, others, heading, text) {
  return `<section class="page back">
    ${mascot(90)}
    <h2>${esc(heading)}</h2>
    <p>${esc(text)}</p>
    <div class="shelf" style="grid-template-columns:repeat(${others.length},1fr)">${others.map(o => `<div>${miniCover(o)}<div class="minicap">${esc(o.title)}</div></div>`).join('')}</div>
    <div class="site">${SITE}</div>
    <div class="legal">© ${YEAR} Eato Neato. This cookbook is for your personal use. Please don't share or resell the file. Thank you for supporting a small kitchen.</div>
  </section>`;
}

function htmlDoc(b, body) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(b.title)} | Eato Neato</title>
<style>${FONTS}${css(b)}</style></head><body>${body}</body></html>`;
}

/* ---------- Book assembly ---------- */
function buildBook(b) {
  const start = 5; // cover, hello, contents, pantry
  let body = coverPage(b, `${b.recipes.length} illustrated recipes`) + helloPage(b, 2) + contentsPage(b, 3, start) + pantryPage(b, 4);
  b.recipes.forEach((r, i) => { body += recipePages(b, r, i, start + i * 2); });
  const others = ORDER.filter(s => s !== b.slug).map(s => books[s]);
  body += backPage(b, others, 'Thanks for cooking with us.', 'If you loved these, the rest of the collection is waiting. Every book is drawn the same way: pictured ingredients, clear steps and food you\'ll actually make again.');
  return htmlDoc(b, body);
}

function buildSampler() {
  const picks = [['weeknight-wins', 0], ['weeknight-wins', 10], ['noodle-around', 0], ['noodle-around', 4], ['protein-no-fuss', 1],
    ['protein-no-fuss', 6], ['soup-season', 0], ['soup-season', 3], ['little-sweet-things', 0], ['little-sweet-things', 3]];
  const s = {
    slug: 'sampler', title: 'A Little Taste of Eato Neato', sub: 'Ten favorite recipes from across the collection, on the house',
    bg: '#F7C95E', fg: '#C8392B', tint: '#FCEFC8', accent: '#C8392B',
    cover: 'bowl|#F6D98A|#4F9B4B,#E5553A,#4F9B4B|steam,spoon',
    hello: 'Welcome to the kitchen. This little book pulls two favorites from each of our cookbooks so you can taste what they\'re like: a quick dinner, a noodle bowl, a protein-packed meal, a soup and something sweet. Cook one this week and tell us how it went.',
    recipes: picks.map(([slug, i]) => ({ ...books[slug].recipes[i], from: books[slug].title }))
  };
  s.proteinNote = 'Recipes from Protein, No Fuss show estimated protein per serving, based on standard nutrition values for the ingredients.';
  const start = 4;
  let body = coverPage(s, 'Free sampler: 10 recipes') + helloPage(s, 2, { heading: 'Hi, new friend.', label: 'A Little Taste' }) + contentsPage(s, 3, start, { label: 'A Little Taste' });
  s.recipes.forEach((r, i) => {
    const src = Object.values(books).find(x => x.title === r.from);
    body += recipePages({ ...src, title: src.title }, r, i, start + i * 2, 'A Little Taste');
  });
  body += backPage(s, ORDER.map(x => books[x]), 'Hungry for more?', 'Each full cookbook has twelve recipes drawn just like these. Pick the one that matches your cravings, or grab the whole set and save.');
  return htmlDoc(s, body);
}

/* ---------- Render ---------- */
const outDir = path.join(here, 'dist'), tmpDir = path.join(here, '.build');
const coverDir = path.join(here, '..', 'eato-neato', 'assets', 'covers');
for (const d of [outDir, tmpDir, coverDir]) fs.mkdirSync(d, { recursive: true });
const chrome = findChrome();
const want = process.argv.slice(2);
const jobs = [...ORDER.map(s => [s, () => buildBook(books[s]), `Eato Neato - ${books[s].title.replace(',', '')}.pdf`]),
  ['sampler', buildSampler, 'Eato Neato - A Little Taste (Free Sampler).pdf']];

for (const [slug, make, file] of jobs) {
  if (want.length && !want.includes(slug)) continue;
  const html = path.join(tmpDir, slug + '.html');
  fs.writeFileSync(html, make());
  const pdf = path.join(outDir, file);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=20000', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'ignore' });
  console.log('built', file, (fs.statSync(pdf).size / 1024).toFixed(0) + ' KB');

  // Cover image for the website (same artwork as page 1 of the PDF).
  const doc = fs.readFileSync(html, 'utf8');
  const cover = doc.slice(doc.indexOf('<section class="page cover">'), doc.indexOf('</section>') + 10);
  const coverHtml = path.join(tmpDir, slug + '-cover.html');
  fs.writeFileSync(coverHtml, doc.replace(/<body>[\s\S]*<\/body>/, () => `<body style="margin:0;overflow:hidden">${cover}</body>`));
  const png = path.join(coverDir, slug + '.png');
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1.5',
    '--window-size=559,794', '--virtual-time-budget=20000', `--screenshot=${png}`, pathToFileURL(coverHtml).href], { stdio: 'ignore' });
  console.log('cover', path.relative(path.join(here, '..'), png), (fs.statSync(png).size / 1024).toFixed(0) + ' KB');
}
