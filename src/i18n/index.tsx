import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale, LocalizedText } from '../types/portfolio';

type Dictionary = Record<string, string>;

/**
 * SITE COPY & TRANSLATIONS (English = default, Uzbek Latin = secondary)
 *
 * Edit Hero headline/intro, About bio, Contact copy, and UI labels here.
 * Keep every key present in BOTH `en` and `uz` so switching languages never breaks.
 *
 * Quick guide:
 * - Hero headline: `heroLine1`, `heroLine2` (italic serif), `heroLine3`
 * - Hero intro:    `heroEyebrow`, `heroDiscipline`, `heroIntro`
 * - About bio:     `about1`, `about2`, `aboutLead`, `aboutBody`
 */
const messages: Record<Locale, Dictionary> = {
  en: {
    // Navigation & controls
    navLabel: 'Primary navigation',
    navHome: 'Home',
    navProjects: 'Projects',
    navAbout: 'About',
    navContact: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Choose language',
    light: 'LIGHT',
    dark: 'DARK',
    lightAria: 'Switch to light theme',
    darkAria: 'Switch to dark theme',
    metaDescription:
      'Shukrullakh Nuriddinov — Engineering ideas into reliable systems. Software Engineering, Backend Development, and Product Building.',

    // Project category tags
    tagAll: 'All',
    tagProduct: 'Product',
    tagWeb: 'Web',
    tagEngineering: 'Engineering',
    tagTelegram: 'Telegram',
    tagAutomation: 'Automation',

    // Hero section
    heroEyebrow: 'SHUKRULLAKH NURIDDINOV · TASHKENT, UZ',
    heroLine1: 'Engineering',
    heroLine2: 'ideas into',
    heroLine3: 'reliable systems',
    heroDiscipline: 'Software Engineering · Backend Development · Product Building',
    heroIntro:
      'I turn ideas into working software through thoughtful engineering, clean architecture, and a hands-on approach to problem-solving.',
    selectedWork: 'Selected work',
    portraitAria: 'Portrait of Shukrullakh Nuriddinov',
    portrait: 'PORTRAIT',
    imagePlaceholder: '[ IMAGE PLACEHOLDER ]',
    intro: '01 — INTRODUCTION',
    scroll: 'SCROLL TO EXPLORE ↓',
    placeTashkent: 'TASHKENT',

    // Projects section
    selected: 'SELECTED WORK · 2024—26',
    ideas1: 'From concept',
    ideas2: 'to craft.',
    allProjects: 'View all projects',

    // About / Bio section
    aboutEyebrow: 'ABOUT',
    about1: 'Built on curiosity',
    about2: 'and precision.',
    aboutLead:
      'I explore technology by building, experimenting, and refining. My focus is simple: understand the problem, engineer the solution, and make it work well.',
    aboutBody:
      "I'm Shukrulloxon Nuriddinov, a Software Engineering student at Tashkent University of Information Technologies. My interests lie in backend development, software architecture, and building practical digital solutions. I combine academic learning with hands-on development, exploring ideas through independent projects and turning technical challenges into working software. I believe good engineering starts with understanding problems, not just writing code.",
    meet: 'Get in touch',

    // Skills / Focus section
    skillsEyebrow: 'SKILLS & EXPERTISE',
    skills1: 'Technical stack',
    skills2: '& capabilities.',
    skillsNote:
      'Organized across core engineering capabilities and technical foundations without artificial proficiency scores.',

    // Journey section
    journeyEyebrow: 'EXPERIENCE & EDUCATION',
    journey1: 'The journey',
    journey2: 'so far.',
    journeyNote: 'Steady progress through study and hands-on building.',
    achievementsPlaceholder: '',

    // Contact section
    contactEyebrow: 'GET IN TOUCH',
    contact1: 'Let’s make',
    contact2: 'it matter.',
    contactIntro:
      'Interested in meaningful collaborations, engineering challenges, and opportunities to build products that make a difference.',
    contactAction: 'Get in touch',
    copyEmail: 'COPY EMAIL',
    emailCopied: 'COPIED',
    contactPending: 'Contact details coming soon',
    contactPlaceholder: 'Public email and social links: [Added once confirmed]',

    // Footer & inner pages
    footer: 'ALWAYS IN PROGRESS · 2026',
    backTop: 'Back to top ↑',
    pageTitle1: 'Things in',
    pageTitle2: 'motion.',
    pageIntro: 'Products, experiments, and engineering ideas currently taking shape.',
    backProjects: '← All projects',
    caseStudy: 'CASE STUDY',
    role: 'ROLE',
    tools: 'FOCUS',
    period: 'TIMELINE',
    periodUnknown: '[To be confirmed]',
    context: 'Context',
    challenge: 'The challenge',
    approach: 'Approach',
    contribution: 'Contribution',
    outcome: 'Outcome',
    linksTitle: 'Links',
    nextProject: 'NEXT PROJECT',
    notFound: '404 · PAGE NOT FOUND',
    lost1: 'Not every path leads to ',
    lost2: 'the right place.',
    home: 'Return home',
    skip: 'Skip to content',
  },
  uz: {
    // Navigatsiya va boshqaruv
    navLabel: 'Asosiy navigatsiya',
    navHome: 'Bosh sahifa',
    navProjects: 'Loyihalar',
    navAbout: 'Men haqimda',
    navContact: 'Aloqa',
    menuOpen: 'Menyuni ochish',
    menuClose: 'Menyuni yopish',
    languageLabel: 'Tilni tanlang',
    light: 'YORUG‘',
    dark: 'TUNGI',
    lightAria: 'Yorug‘ rejimga o‘tish',
    darkAria: 'Tungi rejimga o‘tish',
    metaDescription:
      'Shukrullakh Nuriddinov — G‘oyalarni ishonchli tizimlarga aylantirish. Dasturiy injiniring, backend dasturlash va mahsulot yaratish.',

    // Loyiha teglari
    tagAll: 'Barchasi',
    tagProduct: 'Mahsulot',
    tagWeb: 'Veb',
    tagEngineering: 'Dasturlash',
    tagTelegram: 'Telegram',
    tagAutomation: 'Avtomatlashtirish',

    // Hero qismi
    heroEyebrow: 'SHUKRULLAKH NURIDDINOV · TOSHKENT, UZ',
    heroLine1: 'G‘oyalardan',
    heroLine2: 'ishonchli-',
    heroLine3: 'tizimlargacha',
    heroDiscipline: 'Dasturiy injiniring · Backend dasturlash · Mahsulot yaratish',
    heroIntro:
      'Puxta muhandislik, toza arxitektura va amaliy yondashuv orqali g‘oyalarni ishlaydigan dasturiy yechimlarga aylantiraman.',
    selectedWork: 'Tanlangan ishlar',
    portraitAria: 'Shukrullakh Nuriddinov portreti',
    portrait: 'PORTRET',
    imagePlaceholder: '[ RASM JOYI ]',
    intro: '01 — TANISHUV',
    scroll: 'KO‘RISH UCHUN PASTGA ↓',
    placeTashkent: 'TOSHKENT',

    // Loyihalar bo'limi
    selected: 'TANLANGAN ISHLAR · 2024—26',
    ideas1: 'G‘oyadan',
    ideas2: 'puxta yechimga.',
    allProjects: 'Barcha loyihalar',

    // Men haqimda / Bio bo'limi
    aboutEyebrow: 'MEN HAQIMDA',
    about1: 'Qiziqish va',
    about2: 'aniqlik asosida.',
    aboutLead:
      'Texnologiyani qurib, tajriba o‘tkazib va takomillashtirib o‘rganaman. Maqsadim oddiy: muammoni tushunish, yechimni muhandislik bilan yaratish va uni sifatli ishlatish.',
    aboutBody:
      "Men Shukrulloxon Nuriddinov, Toshkent axborot texnologiyalari universitetida Dasturiy injiniring yo‘nalishida tahsil olaman. Backend dasturlash, dasturiy ta’minot arxitekturasi va raqamli yechimlar yaratishga qiziqaman. Nazariy bilimlarimni amaliy tajriba bilan boyitib, mustaqil loyihalar ustida ishlayman va texnik muammolarga samarali yechimlar izlayman. Men uchun yaxshi muhandislik — muammoni chuqur anglash va unga to‘g‘ri yechim topishdan boshlanadi.",
    meet: 'Bog‘lanish',

    // Ko'nikmalar / Yo'nalish bo'limi
    skillsEyebrow: 'KO‘NIKMALAR VA TAJRIBA',
    skills1: 'Texnik stek va',
    skills2: 'imkoniyatlar.',
    skillsNote:
      'Sun’iy foizlar va baholarsiz, asosiy muhandislik yo‘nalishlari va texnik asoslar bo‘yicha tartiblangan.',

    // Yo'l / Tajriba bo'limi
    journeyEyebrow: 'TAJRIBA VA TA’LIM',
    journey1: 'Bosib o‘tilgan',
    journey2: 'yo‘l.',
    journeyNote: 'Ta’lim va amaliy dasturlash orqali izchil rivojlanish.',
    achievementsPlaceholder: '',

    // Aloqa bo'limi
    contactEyebrow: 'ALOQA',
    contact1: 'Keling, uni',
    contact2: 'birga quramiz.',
    contactIntro:
      'Mazmunli hamkorlik, muhandislik vazifalari va foydali mahsulotlar yaratish imkoniyatlariga qiziqaman.',
    contactAction: 'Aloqaga chiqish',
    copyEmail: 'EMAILNI NUSXALASH',
    emailCopied: 'NUSXALANDI',
    contactPending: 'Aloqa ma’lumotlari tez orada qo‘shiladi',
    contactPlaceholder: 'Ommaviy email va ijtimoiy havolalar: [Tasdiqlangandan so‘ng ulanadi]',

    // Footer va ichki sahifalar
    footer: 'DOIM RIVOJLANISHDA · 2026',
    backTop: 'Yuqoriga ↑',
    pageTitle1: 'Harakatdagi',
    pageTitle2: 'loyihalar.',
    pageIntro: 'Hozirda rivojlanayotgan mahsulotlar, tajribalar va muhandislik g‘oyalari.',
    backProjects: '← Barcha loyihalar',
    caseStudy: 'LOYIHA TAHLILI',
    role: 'ROL',
    tools: 'YO‘NALISH',
    period: 'DAVR',
    periodUnknown: '[Aniqlashtiriladi]',
    context: 'Kontekst',
    challenge: 'Muammo',
    approach: 'Yondashuv',
    contribution: 'Hissa',
    outcome: 'Natija',
    linksTitle: 'Havolalar',
    nextProject: 'KEYINGI LOYIHA',
    notFound: '404 · SAHIFA TOPILMADI',
    lost1: 'Barcha yo‘llar ham to‘g‘ri',
    lost2: 'manzilga eltmaydi.',
    home: 'Bosh sahifaga qaytish',
    skip: 'Asosiy kontentga o‘tish',
  },
};

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const stored = window.localStorage.getItem('locale');
      return stored === 'uz' || stored === 'en' ? stored : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('locale', locale);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key: string) => messages[locale][key] ?? key,
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLanguage() {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return value;
}

export function localized(value: LocalizedText, locale: Locale): string {
  return value[locale] || value.en;
}
