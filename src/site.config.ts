// ============================================================
// SITE CONFIG — edit this file only, everything else picks it up
// ============================================================

export const SITE = {
  name: 'Japan Import Hub',
  tagline: 'Import games & Japanese music, made easy for everyone',
  description:
    'Guides, reviews and buying tips for importing Japanese video games, J-pop CDs, vinyl and Blu-rays from Play-Asia and CDJapan. No Japanese needed.',
  author: 'Japan Import Hub',
  locale: 'en',
};

// ------------------------------------------------------------
// AFFILIATE IDS — LIVE (approved 2026-07-30)
// ------------------------------------------------------------
export const AFFILIATE = {
  // Play-Asia affiliate program — confirmed link format from dashboard:
  // https://www.play-asia.com/?affiliate_id=XXXXXXX
  playAsiaTag: '6032549',

  // CDJapan affiliate program (Affiliate ID A664570).
  // Verified 2026-12-11: tracking runs through the click.cgi redirect,
  // per registered website. Site ID 7747 = "Japan Import Hub".
  // https://www.cdjapan.co.jp/aff/click.cgi/PytJTGW7Lok/<SITE>/<AFF>/<encoded path>
  cdJapanId: 'A664570',
  cdJapanSiteId: '7747',
  cdJapanKey: 'PytJTGW7Lok',
};

/** Build a Play-Asia link with the affiliate tag attached. */
export function playAsiaLink(path: string): string {
  // NOTE: real domain has a hyphen — playasia.com (no hyphen) is a
  // different domain and would have silently dropped the affiliate tag.
  const base = path.startsWith('http') ? path : `https://www.play-asia.com${path}`;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}affiliate_id=${AFFILIATE.playAsiaTag}`;
}

/** Build a CDJapan link through the affiliate click redirect (tracked). */
export function cdJapanLink(path: string): string {
  const rel = path.replace(/^https?:\/\/www\.cdjapan\.co\.jp/, '').replace(/^\//, '');
  const { cdJapanKey, cdJapanSiteId, cdJapanId } = AFFILIATE;
  return `https://www.cdjapan.co.jp/aff/click.cgi/${cdJapanKey}/${cdJapanSiteId}/${cdJapanId}/${encodeURIComponent(rel)}`;
}

// ------------------------------------------------------------
// DIGITAL PRODUCT — Income stream #2 (Stripe)
// Price is controlled in Stripe (STRIPE_TOOLKIT_PRICE_ID);
// this block is only for display copy on the /toolkit page.
// ------------------------------------------------------------
export const PRODUCT = {
  name: 'Before You Import From Japan — Checklist',
  displayPrice: 'US$4.99',
  // Sold on Gumroad (instant PDF download). Stripe checkout is not configured.
  buyUrl: 'https://weerapong7.gumroad.com/l/ewkfr',
  tagline: 'A printable checklist so you know the real cost and the right edition before you order',
  includes: [
    '10-point pre-purchase checklist: region, disc region, language, 100 V power, warranty, edition, authenticity, shipping limits, total cost, returns',
    'Landed-cost worksheet: item + shipping + import charges',
    'Shipping method chooser: courier, airmail, surface, forwarding service',
    '16 Japanese words you see on every product page, with meanings',
    'Bootleg warning signs + order tracking log',
    'PDF, A4, 7 pages — print it or fill it in on a tablet',
  ],
};
