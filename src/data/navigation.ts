import type { NavItem } from '../types/portfolio';

/**
 * PRIMARY NAVIGATION — order matches what appears in the header and mobile menu.
 * Add matching translation keys in `src/i18n/index.tsx` and update `NavItem['labelKey']`
 * in `src/types/portfolio.ts` if you introduce a new label.
 */
export const navigationItems: NavItem[] = [
  { id: 'home', labelKey: 'navHome', to: '/' },
  { id: 'projects', labelKey: 'navProjects', to: '/projects' },
  { id: 'about', labelKey: 'navAbout', to: '/#about' },
  { id: 'contact', labelKey: 'navContact', to: '/#contact' },
];
