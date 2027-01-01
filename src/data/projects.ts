import type { Project } from '../types/portfolio';

/**
 * PROJECTS LIST — add, edit, reorder, or delete projects right here in GitHub.
 *
 * HOW TO ADD A PROJECT:
 *   Copy the template below, paste it inside the `projects` array, and fill in real facts:
 *   {
 *     slug: 'my-project',               // unique URL -> /projects/my-project
 *     number: '04',                     // display order label (e.g. '01', '02', '04')
 *     name: 'My Project',               // canonical title
 *     eyebrow: { en: 'WEB · TOOL', uz: 'VEB · VOSITA' },
 *     summary: { en: 'Short one-liner.', uz: 'Qisqa tavsif.' },
 *     status: 'shipped',                // 'active' | 'shipped' | 'paused' | 'concept' | 'pending'
 *     statusLabel: { en: 'Shipped', uz: 'Tayyor' },
 *     featured: false,                  // set true to feature on homepage (first 2 shown)
 *     role: { en: 'Developer', uz: 'Dasturchi' },
 *     period: '2026',                   // optional timeline string
 *     tags: ['Product', 'Web'],         // built-in labels: Product, Web, Engineering, Telegram, Automation
 *     artTone: '1',                     // '1' (sage) | '2' (sand) | '3' (slate blue)
 *     links: [{ label: 'Live site', href: 'https://example.com' }],
 *     caseStudy: {
 *       context: { en: '...', uz: '...' },
 *       problem: { en: '...', uz: '...' },
 *       approach: { en: '...', uz: '...' },
 *       contribution: { en: '...', uz: '...' },
 *       outcome: { en: '...', uz: '...' },
 *     },
 *   },
 *
 * HOW TO DELETE A PROJECT:
 *   Remove the entire `{ ... },` block from the array below.
 *
 * NOTE: Project names are confirmed; descriptions, metrics, dates, and links stay
 *       explicit placeholders until Shukrullakh confirms the real facts.
 */
export const projects: Project[] = [
  {
    slug: 'tcamp',
    number: '01',
    name: 'TCamp',
    eyebrow: {
      en: 'SOCIAL PLATFORM · COMMUNITY',
      uz: 'IJTIMOIY PLATFORMA · JAMIYAT',
    },
    summary: {
      en: 'A live social and community platform ("Your world. Your people.") built with Django REST Framework and a React + TypeScript frontend.',
      uz: 'Django REST Framework va React + TypeScript asosida qurilgan jonli ijtimoiy va jamiyat platformasi (“Your world. Your people.”).',
    },
    status: 'active',
    statusLabel: {
      en: 'Live · tcamp.uz',
      uz: 'Faol · tcamp.uz',
    },
    featured: true,
    role: {
      en: 'Full-Stack Developer',
      uz: 'Full-Stack dasturchi',
    },
    tags: ['Django', 'DRF', 'React', 'TypeScript'],
    artTone: '1',
    coverImage: {
      src: '/assets/projects/tcamp-card.png',
      alt: {
        en: 'TCamp create account page interface screenshot',
        uz: 'TCamp ro‘yxatdan o‘tish sahifasi skrinshoti',
      },
      status: 'approved',
    },
    links: [
      { label: 'Live site (tcamp.uz)', href: 'https://tcamp.uz' },
      { label: 'Backend (GitHub)', href: 'https://github.com/shukrullakh/tcamp-backend' },
      { label: 'Frontend (GitHub)', href: 'https://github.com/shukrullakh/tcamp-frontend' },
    ],
    caseStudy: {
      context: {
        en: 'TCamp (tcamp.uz) is a live online community platform where people connect, share posts and thoughts, follow others, and discover discussions across their network.',
        uz: 'TCamp (tcamp.uz) — odamlar o‘zaro bog‘lanishi, fikr va postlarini ulashishi, boshqalarni kuzatishi hamda muhokamalarni kashf etishi uchun yaratilgan jonli onlayn platforma.',
      },
      problem: {
        en: 'Online discussions need clear social structure, reliable account and session handling, moderation tools, and a responsive interface that stays easy to navigate as activity grows.',
        uz: 'Onlayn muhokamalar faollik oshgan sayin aniq ijtimoiy tuzilma, ishonchli hisob va sessiya boshqaruvi, moderatsiya vositalari hamda qulay interfeysni talab qiladi.',
      },
      approach: {
        en: 'Separated backend and frontend architecture: a Python/Django 5 + Django REST Framework API serving relational models (users, universities, questions, answers, replies, reposts, saves, follows, notifications, mentions, search, and reporting) paired with a React, TypeScript, Vite, Radix UI, and TanStack Query frontend with localization support.',
        uz: 'Backend va frontend ajratilgan arxitektura: Python/Django 5 + Django REST Framework API (foydalanuvchilar, universitetlar, savollar, javoblar, izohlar, repost, saqlanganlar, obunalar, bildirishnomalar, eslatmalar, qidiruv va shikoyatlar) hamda React, TypeScript, Vite, Radix UI va TanStack Query asosidagi ko‘p tilli frontend.',
      },
      contribution: {
        en: 'Built REST APIs for social interactions, user discovery, search, multi-device session management (list, delete, logout all), user blocking/reporting, contact messages, and dedicated admin-panel endpoints for stats, users, posts, and messages, alongside the frontend client.',
        uz: 'Ijtimoiy amallar, foydalanuvchilarni topish, qidiruv, ko‘p qurilmali sessiya boshqaruvi (ro‘yxat, o‘chirish, hammasidan chiqish), bloklash/shikoyat qilish, aloqa xabarlari hamda statistika, foydalanuvchilar, postlar va xabarlar uchun admin API’larni hamda frontend qismini ishlab chiqdim.',
      },
      outcome: {
        en: 'Deployed publicly at tcamp.uz with open-source backend and frontend repositories on GitHub.',
        uz: 'tcamp.uz manzilida ochiq ishga tushirildi; backend va frontend kodlari GitHub’da ochiq joylashtirilgan.',
      },
    },
  },
  {
    slug: 'finbridge',
    number: '02',
    name: 'FinBridge',
    eyebrow: {
      en: 'FINTECH · HACKATHON MVP',
      uz: 'FINTECH · HAKATON MVP',
    },
    summary: {
      en: 'A behavioral finance web platform tailored for Uzbekistan (UZS) to help users build healthier spending, saving, and debt habits.',
      uz: 'O‘zbekiston (UZS) uchun moslashtirilgan, xarajatlarni nazorat qilish, jamg‘arma va qarz intizomini shakllantiruvchi moliyaviy veb-platforma.',
    },
    status: 'shipped',
    statusLabel: {
      en: 'Hackathon MVP',
      uz: 'Hakaton MVP',
    },
    featured: true,
    role: {
      en: 'Full-Stack Developer',
      uz: 'Full-Stack dasturchi',
    },
    period: '2026',
    tags: ['FastAPI', 'Python', 'React', 'TypeScript'],
    artTone: '2',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/shukrullakh/FinBridge' },
    ],
    caseStudy: {
      context: {
        en: 'FinBridge is a hackathon MVP focused on behavioral finance for the Uzbekistan market (UZS), built around the idea: "Don’t just track money. Train your financial behavior."',
        uz: 'FinBridge — O‘zbekiston bozori (UZS) uchun yaratilgan hakaton MVP bo‘lib, “Faqat pulingizni hisoblab bormang. Moliyaviy xulq-atvoringizni shakllantiring” g‘oyasiga asoslangan.',
      },
      problem: {
        en: 'Traditional expense trackers show past numbers without helping users pause before impulse purchases, automate small savings, or compare practical debt payoff strategies.',
        uz: 'An’anaviy xarajat hisoblagichlari faqat o‘tgan raqamlarni ko‘rsatadi, biroq emotsional xaridlarning oldini olish, kichik jamg‘armalarni shakllantirish yoki qarz to‘lash strategiyalarini taqqoslashga yordam bermaydi.',
      },
      approach: {
        en: 'Built a decoupled full-stack application with a Python, FastAPI, Pydantic v2, and SQLAlchemy backend using deterministic Decimal calculations (avoiding binary float errors), paired with a React 18, TypeScript, Vite, Tailwind CSS, and Recharts frontend.',
        uz: 'Python, FastAPI, Pydantic v2 va SQLAlchemy asosidagi backend (aniq Decimal hisob-kitoblar bilan, float xatolarisiz) hamda React 18, TypeScript, Vite, Tailwind CSS va Recharts frontend asosida qurildi.',
      },
      contribution: {
        en: 'Implemented five core modules: Dashboard (balance, spending limits, upcoming debts, goals), Smart Pause (purchase risk check with a 15-minute cooling-off timer), Invisible Savings (1,000/5,000 UZS round-up simulation), Debt Coach (Snowball vs. Avalanche comparison), and a 100-point Financial Behavior Score across four weighted dimensions.',
        uz: 'Beshta asosiy modulni amalga oshirdim: Dashboard (balans, limitlar, qarzlar va maqsadlar), Smart Pause (15 daqiqalik sovutish taymeri bilan xarid xavfini baholash), Invisible Savings (1 000/5 000 UZS yaxlitlash simulyatsiyasi), Debt Coach (Snowball va Avalanche taqqoslovi) hamda 4 o‘lchamli 100 ballik Financial Behavior Score.',
      },
      outcome: {
        en: 'Completed as a tested hackathon MVP (16/16 Pytest checks passing as documented in the repository) and published open-source on GitHub.',
        uz: 'Sinovdan o‘tgan hakaton MVP sifatida yakunlandi (repozitoriyda qayd etilganidek, 16/16 Pytest tekshiruvlari o‘tgan) va GitHub’da ochiq joylashtirildi.',
      },
    },
  },
  {
    slug: 'auto-premium',
    number: '03',
    name: 'auto_premium',
    eyebrow: {
      en: 'AUTOMATION · PYTHON',
      uz: 'AVTOMATLASHTIRISH · PYTHON',
    },
    summary: {
      en: 'A modular automation tool combining a Telegram bot interface, Playwright browser workflows, and SQLite storage.',
      uz: 'Telegram bot interfeysi, Playwright brauzer avtomatlashtiruvi va SQLite bazasini birlashtirgan modulli vosita.',
    },
    status: 'active',
    statusLabel: {
      en: 'Open Source',
      uz: 'Ochiq kod',
    },
    featured: false,
    role: {
      en: 'Python Developer',
      uz: 'Python dasturchi',
    },
    period: '2026',
    tags: ['Python', 'Playwright', 'aiogram', 'SQLite'],
    artTone: '3',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/shukrullakh/auto_premium' },
    ],
    caseStudy: {
      context: {
        en: 'auto_premium is a Python automation project that connects a Telegram bot controller with browser automation and local persistence.',
        uz: 'auto_premium — Telegram bot boshqaruvi, brauzer avtomatlashtiruvi va mahalliy ma’lumotlar bazasini birlashtirgan Python loyihasi.',
      },
      problem: {
        en: 'Multi-step browser workflows require structured state transitions, queueing, logging, and reliable storage to stay manageable.',
        uz: 'Ko‘p bosqichli brauzer jarayonlarini boshqarish uchun aniq holat almashinuvi, navbat, jurnal yozish va ishonchli saqlash mexanizmi zarur.',
      },
      approach: {
        en: 'Organized into focused Python modules: aiogram 3 FSM handlers with inline keyboards (main.py), Playwright automation and queue handling (playwright_module.py), masked input handling (card_reader.py), SQLite persistence (database.py / db_manager.py), logging (stat_logger.py), and a browser test script (test_browser.py).',
        uz: 'Alohida Python modullariga bo‘lindi: inline tugmalar va FSM holatlariga ega aiogram 3 bot (main.py), Playwright avtomatlashtiruvi va navbat (playwright_module.py), niqoblangan ma’lumot o‘qish (card_reader.py), SQLite bazasi (database.py / db_manager.py), statistika/loglash (stat_logger.py) va test skripti (test_browser.py).',
      },
      contribution: {
        en: 'Designed and implemented the bot workflow states, Playwright browser automation module, SQLite database layer, and logging utilities.',
        uz: 'Bot holatlari oqimi, Playwright avtomatlashtirish moduli, SQLite qatlami hamda loglash vositalarini ishlab chiqdim.',
      },
      outcome: {
        en: 'Published as an open-source repository on GitHub with setup instructions and a browser verification script.',
        uz: 'O‘rnatish yo‘riqnomasi va brauzer tekshiruv skripti bilan GitHub’da ochiq repozitoriy sifatida joylashtirildi.',
      },
    },
  },
  {
    slug: 'python-learn',
    number: '04',
    name: 'Python Roadmap',
    eyebrow: {
      en: 'EDUCATION · WEB APP',
      uz: 'TA’LIM · VEB-ILOVA',
    },
    summary: {
      en: 'An interactive 12-module week-by-week Python learning roadmap for beginners with topic tracking and practice views.',
      uz: 'Boshlang‘ichlar uchun mavzularni belgilash va jarayonni saqlash imkoniga ega interaktiv 12 modulli Python o‘quv yo‘li.',
    },
    status: 'shipped',
    statusLabel: {
      en: 'Open Source',
      uz: 'Ochiq kod',
    },
    featured: false,
    role: {
      en: 'Full-Stack Developer',
      uz: 'Full-Stack dasturchi',
    },
    period: '2026',
    tags: ['TypeScript', 'React', 'Express', 'PostgreSQL'],
    artTone: '2',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/shukrullakh/python-learn' },
    ],
    caseStudy: {
      context: {
        en: 'Python Roadmap (python-learn) is a beginner-focused web application organizing Python fundamentals into a structured 12-module week-by-week path in Uzbek.',
        uz: 'Python Roadmap (python-learn) — boshlang‘ich o‘rganuvchilar uchun Python asoslarini o‘zbek tilida haftama-hafta 12 ta modulga ajratgan interaktiv veb-ilova.',
      },
      problem: {
        en: 'Beginners often struggle to follow a clear sequence of Python topics and keep track of what they have completed over time.',
        uz: 'Yangi o‘rganuvchilar ko‘pincha Python mavzularini qaysi tartibda o‘rganishni va qaysilarini yakunlaganini kuzatishda qiynalishadi.',
      },
      approach: {
        en: 'Structured as a pnpm TypeScript monorepo combining a React + Vite + Tailwind CSS + Radix UI frontend with an Express 5 API server, Zod validation, and PostgreSQL with Drizzle ORM.',
        uz: 'React + Vite + Tailwind CSS + Radix UI frontendi, Express 5 API serveri, Zod tekshiruvi hamda Drizzle ORM bilan PostgreSQL bazasini birlashtirgan pnpm TypeScript monorepozitoriy sifatida qurildi.',
      },
      contribution: {
        en: 'Built the interactive roadmap interface, practice page, and supporting workspace setup for persistent learning progress.',
        uz: 'Interaktiv o‘quv yo‘li interfeysi, amaliyot sahifasi va o‘rganish jarayonini saqlash uchun workspace tuzilmasini tayyorladim.',
      },
      outcome: {
        en: 'Published as an open-source repository on GitHub (shukrullakh/python-learn).',
        uz: 'GitHub’da ochiq repozitoriy (shukrullakh/python-learn) sifatida joylashtirildi.',
      },
    },
  },
  {
    slug: 'anonim-bot',
    number: '05',
    name: 'anonimBot',
    eyebrow: {
      en: 'TELEGRAM BOT · PYTHON',
      uz: 'TELEGRAM BOT · PYTHON',
    },
    summary: {
      en: 'A Telegram bot for exchanging anonymous text, photo, and video messages via personal links with aiogram 3, SQLAlchemy 2, and Telegram Stars.',
      uz: 'Shaxsiy havolalar orqali anonim matn, rasm va video almashishga mo‘ljallangan Telegram bot (aiogram 3, SQLAlchemy 2 va Telegram Stars).',
    },
    status: 'active',
    statusLabel: {
      en: 'Open Source',
      uz: 'Ochiq kod',
    },
    featured: false,
    role: {
      en: 'Python Developer',
      uz: 'Python dasturchi',
    },
    period: '2026',
    tags: ['Python 3.12+', 'aiogram 3', 'SQLAlchemy 2', 'SQLite', 'PostgreSQL', 'Telegram Stars'],
    artTone: '3',
    links: [
      { label: 'Live', href: 'https://t.me/anonimlinkuzbot' },
      { label: 'GitHub Repository', href: 'https://github.com/shukrullakh/anonimBot' },
    ],
    caseStudy: {
      context: {
        en: 'anonimBot is an asynchronous Python Telegram bot built with aiogram 3 and SQLAlchemy 2 (SQLite by default, optional PostgreSQL), supporting Uzbek, Russian, and English interfaces.',
        uz: 'anonimBot — aiogram 3 va SQLAlchemy 2 asosidagi asinxron Telegram bot (standart SQLite, ixtiyoriy PostgreSQL) bo‘lib, o‘zbek, rus va ingliz tillarini qo‘llab-quvvatlaydi.',
      },
      problem: {
        en: 'Anonymous messaging requires privacy-safe routing, spam/rate limiting, moderation controls, media handling without leaking IDs, and idempotent digital subscriptions.',
        uz: 'Anonim yozishmalarda maxfiylikni saqlash, rate-limit va dublikatlarni cheklash, bloklash/shikoyat, media boshqaruvi hamda to‘lovlarning takrorlanmas ishlovi talab etiladi.',
      },
      approach: {
        en: 'Structured into bot.py, config.py, handlers/, keyboards/, database/ (async engine and ORM models), services/ (messaging rules and report review), and tests/ (offline unittest suite with temporary SQLite), plus per-minute rate limits (3/5/10/20), blocking, reporting, and Telegram Stars checkout.',
        uz: 'Loyiha bot.py, config.py, handlers/, keyboards/, database/ (asinxron dvigatel va modellar), services/ (qoidalar va hisobot tahlili) hamda tests/ qismlariga ajratilgan; 60 soniyalik limit, bloklash, shikoyat, /inbox tarixi va Telegram Stars to‘lovlari qo‘shilgan.',
      },
      contribution: {
        en: 'Implemented the async bot architecture, personal and custom Premium username links, moderation/admin panel, Telegram Stars payment validation, and automated tests.',
        uz: 'Asinxron bot arxitekturasi, shaxsiy va maxsus Premium havolalar, admin panel, Telegram Stars validatsiyasi hamda avtomatlashtirilgan testlarni ishlab chiqdim.',
      },
      outcome: {
        en: 'Published as an open-source repository (7 commits) with setup docs, .env.example, optional PostgreSQL requirements, and offline unit tests.',
        uz: 'Sozlash yo‘riqnomasi, .env.example, ixtiyoriy PostgreSQL talablari va offline unit testlari bilan GitHub’da ochiq repozitoriy (7 commit) sifatida joylashtirildi.',
      },
    },
  },
];
