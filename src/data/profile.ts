import type { Profile } from '../types/portfolio';

/**
 * PROFILE CONFIGURATION — edited directly in GitHub when details change.
 *
 * - portrait.src: path relative to /public (e.g. '/assets/portrait.jpg').
 *   Keep portrait.status as 'approved' once using your real photo.
 * - logoUrl: path relative to /public. Remove or leave undefined to fall back to text wordmark.
 * - email: public mailto address, or null to hide the email link.
 * - socialLinks: add/edit/remove items freely. Keep index.html JSON-LD `sameAs` in sync!
 */
export const profile: Profile = {
  name: 'Shukrullakh Nuriddinov',
  displayName: 'Shukrullakh',
  wordmark: 'SH',
  logoUrl: '/assets/aistudio/2026-10-08_00.06.00_5bb4a050.jpg',
  role: {
    en: 'Software Engineer',
    uz: 'Dasturchi muhandis',
  },
  location: {
    en: 'Tashkent, Uzbekistan',
    uz: 'Toshkent, O‘zbekiston',
  },
  shortBio: {
    en: 'I turn ideas into working software through thoughtful engineering, clean architecture, and a hands-on approach to problem-solving.',
    uz: 'Puxta muhandislik, toza arxitektura va amaliy yondashuv orqali g‘oyalarni ishlaydigan dasturiy yechimlarga aylantiraman.',
  },
  portrait: {
    src: '/assets/aistudio/file_00000000b77481f4b733709c54703601_f9944cb7.png',
    alt: {
      en: 'Portrait of Shukrullakh Nuriddinov',
      uz: 'Shukrullakh Nuriddinov portreti',
    },
    status: 'approved',
  },
  email: 'shukrullakh@mail.ru',
  socialLinks: [
    {
      platform: 'Telegram',
      label: 'Telegram',
      handle: '@shukrullakh',
      href: 'https://t.me/shukrullakh',
    },
    {
      platform: 'Telegram',
      label: 'Telegram',
      handle: '@iltifot',
      href: 'https://t.me/iltifot',
    },
    {
      platform: 'Instagram',
      label: 'Instagram',
      handle: '@shukrulla.kh',
      href: 'https://instagram.com/shukrulla.kh',
    },
    {
      platform: 'Instagram',
      label: 'Instagram',
      handle: '@nuriddinov.xw',
      href: 'https://instagram.com/nuriddinov.xw',
    },
    {
      platform: 'GitHub',
      label: 'GitHub',
      handle: '@shukrullakh',
      href: 'https://github.com/shukrullakh',
    },
    {
      platform: 'Twitter / X',
      label: 'Twitter / X',
      handle: '@shukrullakh',
      href: 'https://x.com/shukrullakh',
    },
  ],
};
