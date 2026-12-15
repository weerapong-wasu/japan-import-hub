// Affiliate + link regression audit over the built site (run after `astro build`).
// Fails (exit 1) when any rule breaks, so CI blocks the change.
//
// Rules
//  1. Every Play-Asia link carries affiliate_id=6032549.
//  2. Every CDJapan link goes through /aff/click.cgi/PytJTGW7Lok/7747/A664570/ (site 7747 = Japan Import Hub).
//  3. Every affiliate link has rel="sponsored".
//  4. Every page with an affiliate link also shows commission wording (FTC: disclosure near the link).
//  5. No internal link points to a page that does not exist.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.argv[2] ?? 'dist/client';
if (!existsSync(ROOT)) {
  console.error(`audit: ${ROOT} not found, run the build first`);
  process.exit(1);
}

const PLAYASIA_TAG = 'affiliate_id=6032549';
const CDJAPAN_PREFIX = 'https://www.cdjapan.co.jp/aff/click.cgi/PytJTGW7Lok/7747/A664570/';
const DISCLOSURE = /may earn a commission/i;

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(ROOT);

const rel = (p) => '/' + relative(ROOT, p).split('\\').join('/');
const fileSet = new Set(files.map(rel));
const pages = files.filter((f) => f.endsWith('.html'));
const route = (p) => rel(p).replace(/index\.html$/, '');

const problems = [];
let affiliateLinks = 0;

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const where = route(page);
  let pageHasAffiliate = false;
  for (const m of html.matchAll(/<a\b([^>]*)>/g)) {
    const attrs = m[1];
    const hrefM = attrs.match(/href="([^"]*)"/);
    if (!hrefM) continue;
    const href = hrefM[1].replaceAll('&amp;', '&');
    const relAttr = (attrs.match(/rel="([^"]*)"/) ?? [, ''])[1];
    if (/^https?:\/\//.test(href)) {
      const host = new URL(href).hostname;
      const isPA = host.endsWith('play-asia.com');
      const isCDJ = host.endsWith('cdjapan.co.jp');
      if (host === 'playasia.com' || host.endsWith('.playasia.com'))
        problems.push(`${where}: wrong Play-Asia domain (no hyphen) ${href}`);
      if (isPA || isCDJ) {
        affiliateLinks++;
        pageHasAffiliate = true;
        if (isPA && !href.includes(PLAYASIA_TAG)) problems.push(`${where}: Play-Asia link without ${PLAYASIA_TAG}: ${href}`);
        if (isCDJ && !href.startsWith(CDJAPAN_PREFIX)) problems.push(`${where}: CDJapan link not tracked for site 7747: ${href}`);
        if (!/\bsponsored\b/.test(relAttr)) problems.push(`${where}: affiliate link missing rel="sponsored": ${href}`);
      }
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const path = href.split('#')[0].split('?')[0];
      if (!path || path.startsWith('/api/')) continue;
      const ok =
        fileSet.has(path) ||
        fileSet.has(path.replace(/\/$/, '') + '/index.html') ||
        fileSet.has(path + '.html');
      if (!ok) problems.push(`${where}: broken internal link ${href}`);
    }
  }
  if (pageHasAffiliate && !DISCLOSURE.test(html.replace(/<[^>]+>/g, ' ')))
    problems.push(`${where}: has affiliate links but no "may earn a commission" disclosure`);
}

console.log(`audit: ${pages.length} pages, ${affiliateLinks} affiliate links checked`);
if (problems.length) {
  console.error(`audit: ${problems.length} problem(s)`);
  for (const p of [...new Set(problems)]) console.error('  - ' + p);
  process.exit(1);
}
console.log('audit: OK');
