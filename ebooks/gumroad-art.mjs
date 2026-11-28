// Makes Gumroad listing images (1280x720 cover, 600x600 thumbnail) and gathers each
// product's upload files into ebooks/gumroad/<permalink>/.
// Run after build.mjs:  node ebooks/gumroad-art.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const covers = path.join(here, '..', 'eato-neato', 'assets', 'covers');
const dist = path.join(here, 'dist');
const out = path.join(here, 'gumroad');
const tmp = path.join(here, '.build');
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => fs.existsSync(p));
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(here, 'fonts', f)).toString('base64');
const img = f => 'data:image/png;base64,' + fs.readFileSync(path.join(covers, f + '.png')).toString('base64');
const pdf = t => `Eato Neato - ${t}.pdf`;

const P = [
  { slug: 'weeknight-wins', title: 'Weeknight Wins', line: '12 dinners in 30 minutes or less', bg: '#2F5E3F', fg: '#F7C95E', books: ['weeknight-wins'], files: [pdf('Weeknight Wins')] },
  { slug: 'noodle-around', title: 'Noodle Around', line: '12 pasta & noodle bowls', bg: '#F7C95E', fg: '#C8392B', books: ['noodle-around'], files: [pdf('Noodle Around')] },
  { slug: 'protein-no-fuss', title: 'Protein, No Fuss', line: '12 high-protein meals', bg: '#E9A27F', fg: '#3A1E15', books: ['protein-no-fuss'], files: [pdf('Protein No Fuss')] },
  { slug: 'soup-season', title: 'Soup Season', line: '12 cozy soups for cold nights', bg: '#C8392B', fg: '#FFF8EC', books: ['soup-season'], files: [pdf('Soup Season')] },
  { slug: 'little-sweet-things', title: 'Little Sweet Things', line: '12 small-batch desserts', bg: '#3A1E15', fg: '#F7C95E', books: ['little-sweet-things'], files: [pdf('Little Sweet Things')] },
  { slug: 'a-little-taste', title: 'A Little Taste', line: '10 free recipes from every book', bg: '#F7C95E', fg: '#C8392B', books: ['sampler'], files: [pdf('A Little Taste (Free Sampler)')] },
  { slug: 'weeknight-trio', title: 'The Weeknight Trio', line: '3 cookbooks, 36 recipes. $29', bg: '#F7C95E', fg: '#3A1E15', books: ['weeknight-wins', 'noodle-around', 'protein-no-fuss'], files: [] },
  { slug: 'whole-pantry', title: 'The Whole Pantry', line: 'All 5 cookbooks, 60 recipes. $45', bg: '#C8392B', fg: '#FFF8EC', books: ['soup-season', 'protein-no-fuss', 'noodle-around', 'little-sweet-things', 'weeknight-wins'], files: [] }
];

function fan(books, w) {
  const n = books.length, mid = (n - 1) / 2;
  return books.map((b, i) => {
    const rot = n === 1 ? -4 : (i - mid) * (n > 3 ? 9 : 12), x = n === 1 ? 0 : (i - mid) * w * (n > 3 ? .38 : .55);
    const z = 10 - Math.abs(Math.round(i - mid));
    return `<img src="${img(b)}" style="position:absolute;left:50%;bottom:0;width:${w}px;margin-left:${-w / 2 + x}px;transform:rotate(${rot}deg);transform-origin:50% 100%;z-index:${z};border-radius:6px 14px 14px 6px;box-shadow:0 24px 40px -14px rgba(0,0,0,.55),-5px 6px 0 rgba(0,0,0,.18)">`;
  }).join('');
}

const page = (p, body, w, h) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;font-weight:200 800;src:url(${font('bricolage-grotesque.woff2')}) format('woff2')}
@font-face{font-family:F;font-weight:300 900;src:url(${font('figtree.woff2')}) format('woff2')}
html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${p.bg};color:${p.fg};font-family:F}
.dots{position:absolute;inset:0;background-image:radial-gradient(${p.fg}22 2px,transparent 2.5px);background-size:28px 28px}
</style></head><body>${body}</body></html>`;

function shot(html, file, w, h) {
  const f = path.join(tmp, 'g-' + path.basename(file) + '.html');
  fs.writeFileSync(f, html);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`,
    '--virtual-time-budget=10000', `--screenshot=${file}`, pathToFileURL(f).href], { stdio: 'ignore' });
}

fs.mkdirSync(tmp, { recursive: true });
for (const p of P) {
  const dir = path.join(out, p.slug);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const cover = `<div class="dots"></div>
    <div style="position:absolute;left:84px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center">
      <div style="font:800 22px B;letter-spacing:.06em;opacity:.85">EATO NEATO</div>
      <div style="font:800 ${p.title.length > 16 ? 84 : 100}px/0.92 B;letter-spacing:-.025em;margin-top:18px">${p.title}</div>
      <div style="font:600 30px/1.3 F;margin-top:26px;opacity:.92">${p.line}</div>
      <div style="font:500 22px F;margin-top:34px;opacity:.8">Illustrated PDF cookbook${p.books.length > 1 ? 's' : ''} for phone or print</div>
    </div>
    <div style="position:absolute;right:40px;top:80px;width:560px;height:560px;border-radius:50%;background:#FBF0DD;box-shadow:0 0 0 14px ${p.fg}33"></div>
    <div style="position:absolute;right:50px;bottom:40px;width:540px;height:600px">${fan(p.books, p.books.length > 3 ? 220 : p.books.length > 1 ? 260 : 330)}</div>`;
  shot(page(p, cover, 1280, 720), path.join(dir, 'gumroad-cover.png'), 1280, 720);
  const thumb = `<div class="dots"></div><div style="position:absolute;left:40px;top:40px;width:520px;height:520px;border-radius:50%;background:#FBF0DD;box-shadow:0 0 0 12px ${p.fg}33"></div>
    <div style="position:absolute;left:0;right:0;bottom:44px;height:520px">${fan(p.books, p.books.length > 3 ? 190 : p.books.length > 1 ? 220 : 300)}</div>`;
  shot(page(p, thumb, 600, 600), path.join(dir, 'gumroad-thumbnail.png'), 600, 600);
  for (const f of p.files) fs.copyFileSync(path.join(dist, f), path.join(dir, f));
  console.log(p.slug, fs.readdirSync(dir).join(', '));
}
