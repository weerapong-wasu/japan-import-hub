// The four import tools. Used by the homepage, /tools and the tool footer.
export const TOOLS = [
  {
    href: '/calculator',
    emoji: '🧮',
    name: 'Landed Cost Calculator',
    blurb: 'Item + shipping + customs, shown in USD or THB before you buy.',
  },
  {
    href: '/tools/will-it-work',
    emoji: '🔌',
    name: 'Will It Work? Checker',
    blurb: 'Game, disc or gadget from Japan: will it play or power on where you live?',
  },
  {
    href: '/tools/japanese-label-decoder',
    emoji: '🈂️',
    name: 'Japanese Label Decoder',
    blurb: 'Paste a Japanese store listing and see what 初回限定盤, 特典 and 中古 mean.',
  },
  {
    href: '/tools/direct-or-proxy',
    emoji: '🧭',
    name: 'Direct or Proxy?',
    blurb: 'Three questions to know if you can order direct or need a proxy service.',
  },
] as const;
