import type { Skill } from '../types/portfolio';

/**
 * SKILLS / CURRENT FOCUS — add, edit, or delete rows freely.
 * - `mark`: displayed index ('01', '02', ...)
 * - `category`: 'languages' | 'frontend' | 'backend' | 'tools' | 'other'
 * - `state`: 'learning' | 'active' | 'experienced'
 * - `evidence`: optional internal route (e.g. '/projects/talabacampus') to make the row clickable.
 */
export const skills: Skill[] = [
  {
    mark: '01',
    name: { en: 'Backend Development', uz: 'Backend dasturlash' },
    category: 'backend',
    state: 'active',
    stateLabel: { en: 'Engineering', uz: 'Muhandislik' },
    evidence: '/projects/talabacampus',
  },
  {
    mark: '02',
    name: { en: 'API Design & REST', uz: 'API dizayni va REST' },
    category: 'backend',
    state: 'active',
    stateLabel: { en: 'Engineering', uz: 'Muhandislik' },
    evidence: '/projects/finbridge',
  },
  {
    mark: '03',
    name: { en: 'Database Management', uz: 'Ma’lumotlar bazasi' },
    category: 'backend',
    state: 'active',
    stateLabel: { en: 'Engineering', uz: 'Muhandislik' },
    evidence: '/projects/talabacampus',
  },
  {
    mark: '04',
    name: { en: 'System Architecture', uz: 'Tizim arxitekturasi' },
    category: 'other',
    state: 'active',
    stateLabel: { en: 'Engineering', uz: 'Muhandislik' },
    evidence: '/projects/finbridge',
  },
  {
    mark: '05',
    name: { en: 'Frontend Development', uz: 'Frontend dasturlash' },
    category: 'frontend',
    state: 'active',
    stateLabel: { en: 'Engineering', uz: 'Muhandislik' },
    evidence: '/projects/python-learn',
  },
  {
    mark: '06',
    name: { 
      en: 'Python · C++ · JavaScript · TypeScript · SQL · HTML/CSS',
      uz: 'Python · C++ · JavaScript · TypeScript · SQL · HTML/CSS' ,
    },
    category: 'languages',
    state: 'active',
    stateLabel: { en: 'Languages', uz: 'Tillar' },
    evidence: '/projects/talabacampus',
  },
  {
    mark: '07',
    name: {
      en: 'Django · DRF · FastAPI · Express · React',
      uz: 'Django · DRF · FastAPI · Express · React',
    },
    category: 'tools',
    state: 'active',
    stateLabel: { en: 'Frameworks', uz: 'Freymvorklar' },
    evidence: '/projects/finbridge',
  },
  {
    mark: '08',
    name: {
      en: 'PostgreSQL · SQLite · SQLAlchemy · Drizzle',
      uz: 'PostgreSQL · SQLite · SQLAlchemy · Drizzle',
    },
    category: 'backend',
    state: 'active',
    stateLabel: { en: 'Databases', uz: 'Ma’lumotlar bazalari' },
    evidence: '/projects/python-learn',
  },
  {
    mark: '09',
    name: {
      en: 'Playwright · aiogram · Pytest · Vite · Tailwind',
      uz: 'Playwright · aiogram · Pytest · Vite · Tailwind',
    },
    category: 'tools',
    state: 'active',
    stateLabel: { en: 'Tools & Automation', uz: 'Vosita va avtomatizatsiya' },
    evidence: '/projects/auto-premium',
  },
];
