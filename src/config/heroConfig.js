/**
 * @typedef {Object} HeroLink
 * @property {string} label
 * @property {string} href
 */

/**
 * @typedef {Object} HeroConfig
 * @property {string} brandName
 * @property {string} initial
 * @property {HeroLink[]} navLinks
 * @property {HeroLink} primaryCta
 * @property {HeroLink} secondaryCta
 * @property {[string, string, string]} headlineLines
 * @property {string} bio
 * @property {[string, string, string]} manifestoLines
 * @property {{ base: string, reveal: string }} images
 * @property {boolean} standalone
 */

/** @type {HeroConfig} */
export const HERO_CONFIG = {
  brandName: 'Rashminda Aluvihare',
  initial: 'R',
  status: 'Open to Opportunities',
  navLinks: [
    { label: 'Journey', href: '#journey' },
    { label: 'Work', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Blogs', href: '#blogs' },
  ],
  primaryCta: {
    label: "Let's Connect",
    href: '#contact',
  },
  secondaryCta: {
    label: 'View My Projects',
    href: '#projects',
  },
  headlineLines: ['Rashminda', 'Aluvihare'],
  bioLines: [
    'Turning business requirements',
    'into practical digital solutions',
  ],
  bioHighlightPrefix: 'for a ',
  bioHighlightPhrase: 'better tomorrow.',
  capabilities: [
    { label: 'Software Engineering', icon: 'code' },
    { label: 'Business Analysis', icon: 'chart' },
    { label: 'Banking Technology', icon: 'bank' },
    { label: 'Project Management', icon: 'git' },
  ],
  handwrittenNote: ['Analyze', 'Plan', 'Build', 'Grow'],
  impactNote: 'From Requirements to Real Impact',
  floatingCards: [
    { id: 'requirements', title: 'Requirements', subtitle: 'Analysis', icon: 'file', pos: 'top-left', floatClass: 'float-1' },
    { id: 'bpmn', title: 'BPMN / UML', subtitle: '', icon: 'git', pos: 'bottom-left', floatClass: 'float-2' },
    { id: 'agile', title: 'Agile / Scrum', subtitle: '', icon: 'refresh', pos: 'top-right', floatClass: 'float-3' },
    { id: 'banking', title: 'Banking', subtitle: 'Operations', icon: 'bank', pos: 'bottom-right', floatClass: 'float-4' },
  ],
  manifestoLines: [
    'FROM REQUIREMENTS',
    'TO REAL IMPACT',
    'AGILE · BPMN · BANKING',
  ],
  images: {
    base: '/images/hero/hero-base.png',
    reveal: '/images/hero/hero-reveal.png',
  },
  /**
   * Set to `false` when placed above other scrollable portfolio sections
   * (enables vertical page scrolling via `touch-action: pan-y pinch-zoom`).
   * Set to `true` for a single-screen standalone hero (`touch-action: pinch-zoom`).
   */
  standalone: false,
};

/**
 * Automatically returns external link attributes only when href begins with
 * http:// or https://.
 *
 * @param {string} href
 * @returns {{ target?: string, rel?: string }}
 */
export function getExternalLinkProps(href) {
  if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
    return { target: '_blank', rel: 'noreferrer' };
  }
  return {};
}
