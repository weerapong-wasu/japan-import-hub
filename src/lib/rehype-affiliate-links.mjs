// Marks store links in Markdown articles as affiliate links:
// rel="nofollow sponsored noopener" and a new tab, the same as AffiliateCta.
const STORE_HOSTS = ['play-asia.com', 'cdjapan.co.jp'];

function isStoreLink(href) {
  try {
    const host = new URL(href).hostname;
    return STORE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

function walk(node) {
  if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string' && isStoreLink(node.properties.href)) {
    node.properties.rel = ['nofollow', 'sponsored', 'noopener'];
    node.properties.target = '_blank';
  }
  for (const child of node.children ?? []) walk(child);
}

export default function rehypeAffiliateLinks() {
  return (tree) => walk(tree);
}
