# Shukrullakh.uz — Portfolio (v2)

Frontend-only editorial portfolio for **Shukrullakh Nuriddinov** (`shukrullakh.uz`).  
Built with **React + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion** — **no database, no backend, no CMS**.

All content lives in typed TypeScript files under `src/data/` and `src/i18n/`, so you can add, edit, or remove anything directly on **GitHub** (open a file → pencil icon → **Commit changes**).

---

## Live Projects / Hozirgi loyihalar

| # | Project | Slug | Live / Source |
| --- | --- | --- | --- |
| `01` | **TCamp** | `/projects/talabacampus` | `https://tcamp.uz` · `tcamp-backend` · `tcamp-frontend` |
| `02` | **FinBridge** | `/projects/finbridge` | `github.com/shukrullakh/FinBridge` |
| `03` | **auto_premium** | `/projects/auto-premium` | `github.com/shukrullakh/auto_premium` |
| `04` | **Python Roadmap** | `/projects/python-learn` | `github.com/shukrullakh/python-learn` |

---

## Where to Edit Content / Ma'lumotlarni qayerdan o'zgartirish kerak

| What you want to edit | File path |
| --- | --- |
| **Add / Edit / Delete projects** | `src/data/projects.ts` |
| **Hero headline, intro, About bio, UI labels (EN / UZ)** | `src/i18n/index.tsx` |
| **Name, portrait, logo, email, social links** | `src/data/profile.ts` |
| **Skills & Expertise list** | `src/data/skills.ts` |
| **Journey / education timeline** | `src/data/journey.ts` |
| **Achievements (hidden while empty)** | `src/data/achievements.ts` |
| **Navbar links** | `src/data/navigation.ts` |
| **Colors, fonts & light/dark theme tokens** | `src/index.css` |
| **SEO title, meta, OG tags, verification & JSON-LD** | `index.html` |
| **Search engine sitemap & crawl rules** | `public/sitemap.xml`, `public/robots.txt` |

---

## Image Sizes & Guidelines / Rasm o'lchamlari va tavsiyalar

Use these dimensions so images stay sharp on Retina screens, load fast, and never break the layout:

| Asset | File Path | Recommended Size | Ratio | Format & Target Weight | Fit Behavior |
| --- | --- | --- | --- | --- | --- |
| **Hero Portrait** | `public/assets/hero.png` | **1000 × 1250 px** or **1200 × 1500 px** | **4:5** (vertical) | **WebP** or compressed **JPG/PNG**, **200–350 KB** | `object-cover` (`object-[52%_20%]`) — top ~20% stays in focus |
| **Project Covers** | `public/assets/projects/*.png` | **1400 × 900 px** or **1600 × 1000 px** | **16:10** (`16:9` / `3:2` also ok) | **PNG** (for crisp UI screenshots) or **WebP**, **100–250 KB** | `object-contain` inside framed art card — nothing is cropped |
| **Logo / Favicon** | `public/assets/logo.jpg` | **512 × 512 px** | **1:1** (square) | **JPG / PNG**, **< 50 KB** | Used in header, footer, favicon & `apple-touch-icon` |

**Quick notes / Eslatma:**
- **Hero optimization:** Current `hero.png` is `1309 × 1202 px` (`1.54 MB`). Exporting it as **4:5 WebP** (`~250 KB`) will noticeably improve initial load speed.
- **Project screenshots:** Remove OS top/menu bars before uploading (reference example: `public/assets/projects/tcamp-card.png` is `1400 × 905 px`, `87 KB`).
- **No image yet?** Omit `coverImage` and the card automatically renders the built-in editorial typographic placeholder.

---

## Quick How-To (GitHub orqali tahrirlash)

### 1. Add a new project (Yangi loyiha qo'shish)
Open `src/data/projects.ts`, copy one object inside `export const projects: Project[] = [ ... ]`, paste it into the array, and update:
- `slug` — unique URL-friendly ID (e.g. `'my-new-app'` → `/projects/my-new-app`).
- `number` — display index (`'05'`, `'06'`, etc.).
- `featured` — `true` shows it on the homepage (homepage renders the first 2 featured projects).
- `artTone` — `'1'` (sage), `'2'` (sand), or `'3'` (slate blue).
- `status` — `'active' | 'shipped' | 'paused' | 'concept' | 'pending'`.
- `links` — live demo or GitHub URLs (leave `[]` if none yet).
- `caseStudy` — `context`, `problem`, `approach`, `contribution`, `outcome` in both `en` and `uz`.
- `coverImage` *(optional)*:
  ```ts
  coverImage: {
    src: '/assets/projects/my-app.png',
    alt: {
      en: 'My App interface screenshot',
      uz: 'My App interfeys skrinshoti',
    },
    status: 'approved',
  },
  ```

After adding or removing a project:
1. Update the project count/numbers (`01`, `02`, ...) in `src/data/projects.ts`.
2. Add or remove its `<url>` entry and update `<lastmod>` in `public/sitemap.xml`.
3. Note: the **Projects** page (`/projects`) automatically staggers every even-numbered card (`02`, `04`, `06`, ...) into the asymmetric editorial layout.

### 2. Edit or delete a project (Loyihani tahrirlash / o'chirish)
- **Edit:** change the fields inside that project object in `src/data/projects.ts`.
- **Delete:** remove the entire `{ ... },` block from the `projects` array (keep commas valid between remaining items) and check if any `evidence` link in `src/data/skills.ts` points to the deleted slug.

### 3. Change Hero text or About bio (Hero va Bio matnlarini almashtirish)
Open `src/i18n/index.tsx` and edit both `en` (default) and `uz` blocks:
- Hero headline: `heroLine1`, `heroLine2` (italic serif), `heroLine3`
- Hero intro: `heroIntro`, `heroDiscipline`, `heroEyebrow`
- About section: `about1`, `about2`, `aboutLead`, `aboutBody`

### 4. Replace portrait or logo (Portret / logoni almashtirish)
1. Upload the optimized file into `public/assets/` (recommended: `hero.png` / `hero.webp`, `logo.jpg`).
2. Update `portrait.src` or `logoUrl` in `src/data/profile.ts` if the filename changed.
3. Also update `og:image`, `twitter:image`, and favicon paths in `index.html` if needed.

### 5. Edit contact links or email (Email / ijtimoiy havolalar)
Open `src/data/profile.ts` and edit `email` and `socialLinks` (currently includes Email, GitHub, Telegram, Instagram, Twitter/X). Update the matching `sameAs` array in `index.html` JSON-LD so search engines stay in sync.

### 6. Show achievements (Yutuqlarni yoqish)
`src/data/achievements.ts` is currently `[]` so the section stays hidden automatically. Add an object following the example comment inside that file and the section will appear on the homepage.

---

## SEO & Search Console

- **Google verification:** `<meta name="google-site-verification" ... />` is set in `index.html`.
- **Sitemap:** `public/sitemap.xml` includes `/`, `/projects`, all project case-study URLs, and image sitemap entries (`hero.png`, `tcamp-card.png`).
- **Robots:** `public/robots.txt` points crawlers to `https://shukrullakh.uz/sitemap.xml`.
- **Submit URL:** In Google Search Console → **Sitemaps**, submit `https://shukrullakh.uz/sitemap.xml`.

---

## Local Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build into dist/
npm run preview  # Preview built app locally
npm run lint     # TypeScript check (tsc --noEmit)
```

## Deployment & SPA Routing

Because this site uses **React Router** (`/projects`, `/projects/:slug`), hosting must redirect unknown paths to `index.html`. Static files in `public/` (`sitemap.xml`, `robots.txt`, `assets/`) are served directly before rewrites:
- **Vercel:** `vercel.json` (Framework: `Vite`, Build: `npm run build`, Output: `dist`)
- **Netlify / Cloudflare Pages:** `public/_redirects`

## Languages & Theme

- **Languages:** English (`en`, default) and Uzbek Latin (`uz`), persisted in `localStorage` (`locale`).
- **Themes:** Light (warm paper) and Dark (charcoal), respecting system preference on first visit and persisted in `localStorage` (`theme`).
