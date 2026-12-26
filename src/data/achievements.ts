import type { Achievement } from '../types/portfolio';

/**
 * ACHIEVEMENTS — the section is automatically hidden on the homepage while this array is empty.
 * Add verified awards, launches, or community contributions like this:
 *
 * {
 *   id: 'example-award',
 *   title: { en: 'Achievement title', uz: 'Yutuq nomi' },
 *   issuer: 'Organization',
 *   dateLabel: '2026',
 *   description: { en: 'Short verified description.', uz: 'Qisqa tasdiqlangan tavsif.' },
 *   link: 'https://example.com',
 * },
 * 
 * export const achievements: Achievement[] = [
    {
        id: 'tuit-scholarship',
        title: { en: 'TUIT Scholarship', uz: 'TUIT stipendiyasi' },
        issuer: 'Tashkent University of Information Technologies',
        dateLabel: '2025',
        description: {
            en: 'Awarded a scholarship for academic excellence in Software Engineering.',
            uz: 'Dasturiy injiniring bo‘yicha akademik muvaffaqiyat uchun stipendiya bilan taqdirlandi.',
        },
        link: 'https://tuit.uz/',   
    },
];

 */
export const achievements: Achievement[] = [];
