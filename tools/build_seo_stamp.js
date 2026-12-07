#!/usr/bin/env node
/**
 * build_seo_stamp.js — data/seo_stamp.txt: one hash over everything the SEO
 * pages (index.php + seo/*.php) read to render HTML.
 *
 * index.php caches each rendered page (gzip, in the server's temp dir) under
 * this stamp, so a cached page is served without loading any data at all. Any
 * change to the PHP, the exported JSON, the shards or the minimap SVGs changes
 * the stamp, and the next request renders afresh. Deployment is a bare
 * `git pull`, so the stamp is committed; check_all fails when it is stale.
 *
 *   node tools/build_seo_stamp.js           # write
 *   node tools/build_seo_stamp.js --check   # "stale: 0|1"
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'data', 'seo_stamp.txt');
const CHECK = process.argv.includes('--check');

const files = [];
const addDir = (dir, re) => {
  const d = path.join(ROOT, dir);
  if (!fs.existsSync(d)) return;
  for (const f of fs.readdirSync(d).sort()) if (re.test(f)) files.push(path.join(dir, f));
};
files.push('index.php');
addDir('seo', /\.php$/);
addDir('seo/minimaps', /\.svg$/);
addDir('data', /(_seo\.json|^seo_counts\.json)$/);
addDir('data/wm_desc', /\.json$/);
addDir('data/wordorder', /\.json$/);
addDir('data/trivia_body', /\.json$/);

const h = crypto.createHash('sha1');
for (const f of files) {
  h.update(f + '\0');
  h.update(fs.readFileSync(path.join(ROOT, f)));
  h.update('\0');
}
const stamp = h.digest('hex').slice(0, 16) + '\n';

if (CHECK) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  const stale = cur === stamp ? 0 : 1;
  console.log('stale: ' + stale);
  if (stale) console.log('  run: node tools/build_seo_stamp.js');
  process.exit(0);
}
fs.writeFileSync(OUT, stamp);
console.log('data/seo_stamp.txt ' + stamp.trim() + ' (' + files.length + ' files)');
