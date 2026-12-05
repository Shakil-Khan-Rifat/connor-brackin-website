// Tiny JSON-file datastore. One file, atomic writes, no dependencies.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

let state = null;
let writeTimer = null;

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, hash] = stored.split(':');
  const test = crypto.scryptSync(String(password), salt, 64);
  const known = Buffer.from(hash, 'hex');
  return known.length === test.length && crypto.timingSafeEqual(known, test);
}

function load() {
  if (state) return state;
  if (fs.existsSync(DB_FILE)) {
    state = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } else {
    const seed = require('./seed');
    state = seed();
    state.admin = { passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'admin123') };
    flush();
  }
  // Fill keys added in later versions
  state.orders ||= [];
  state.products ||= [];
  state.categories ||= [];
  state.counters ||= { order: 1000 };
  return state;
}

function flush() {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

// Coalesce bursts of writes into one disk write.
function save() {
  clearTimeout(writeTimer);
  writeTimer = setTimeout(flush, 50);
}

process.on('exit', () => { if (writeTimer) flush(); });
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { if (writeTimer) flush(); process.exit(0); });

const id = (prefix = '') => prefix + crypto.randomBytes(6).toString('hex');

module.exports = { load, save, flush, id, hashPassword, verifyPassword, UPLOAD_DIR, DATA_DIR };
