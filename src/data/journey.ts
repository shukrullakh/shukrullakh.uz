import type { JourneyItem } from '../types/portfolio';

/**
 * JOURNEY TIMELINE — add new milestones at the top of the array (most recent first).
 * - `id`: unique string key
 * - `dateLabel`: short date or approximate period in both `en` and `uz`
 */
export const journey: JourneyItem[] = [
  {
    id: 'tuit',
    dateLabel: { en: '2025—PRESENT', uz: '2025—HOZIR' },
    title: {
      en: 'Software Engineering · TUIT',
      uz: 'Dasturiy injiniring · TUIT',
    },
    description: {
      en: 'Studying Software Engineering at Tashkent University of Information Technologies.',
      uz: 'Toshkent axborot texnologiyalari universitetida dasturiy injiniring yo‘nalishida tahsil olaman.',
    },
  },
  {
    id: 'independent-dev',
    dateLabel: { en: 'ONGOING', uz: 'DAVOM ETMOQDA' },
    title: {
      en: 'Independent Software Development',
      uz: 'Mustaqil dasturiy ishlab chiqish',
    },
    description: {
      en: 'Building working software through clean architecture, backend focus, and hands-on problem-solving.',
      uz: 'Toza arxitektura, backend yo‘nalishi va amaliy yondashuv orqali ishlaydigan dasturlar yarataman.',
    },
  },
  {
    id: 'product-dev',
    dateLabel: { en: 'ONGOING', uz: 'DAVOM ETMOQDA' },
    title: {
      en: 'Product Development',
      uz: 'Mahsulot yaratish',
    },
    description: {
      en: 'Developing and refining TCamp, FinBridge, auto_premium, and Python Roadmap through continuous iteration.',
      uz: 'TCamp, FinBridge, auto_premium va Python Roadmap ustida izchil ishlab, ularni bosqichma-bosqich rivojlantirib boraman.',
    },
  },
];
