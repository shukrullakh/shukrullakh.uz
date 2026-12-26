# Shukrullakh.uz — Portfolio (v2)

Frontend-only editorial portfolio for **Shukrullakh Nuriddinov** (`shukrullakh.uz`).  
Built with **React + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion** — **no database, no backend, no CMS**.

All content is stored in typed TypeScript files under `src/data/` and `src/i18n/`, so you can easily add, edit, or delete anything directly on **GitHub** (click a file → pencil icon → **Commit changes**).

---

## Where to Edit Content / Ma'lumotlarni qayerdan o'zgartirish kerak

| What you want to edit | File path |
| --- | --- |
| **Add / Edit / Delete projects** | `src/data/projects.ts` |
| **Hero headline, intro, About bio, UI labels (EN / UZ)** | `src/i18n/index.tsx` |
| **Name, portrait, logo, email, social links** | `src/data/profile.ts` |
| **Skills / current focus list** | `src/data/skills.ts` |
| **Journey / education timeline** | `src/data/journey.ts` |
| **Achievements (hidden while empty)** | `src/data/achievements.ts` |
| **Navbar links** | `src/data/navigation.ts` |
| **Colors, fonts & light/dark theme tokens** | `src/index.css` |
| **SEO title, meta, OG tags & JSON-LD** | `index.html` |

---

## Quick How-To (GitHub orqali tahrirlash)

### 1. Add a new project (Yangi loyiha qo'shish)
Open `src/data/projects.ts`, copy one object inside `export const projects: Project[] = [ ... ]`, paste it into the array, and update:
- `slug` — unique URL-friendly ID (e.g. `'my-new-app'` → `/projects/my-new-app`).
- `number` — display index (`'04'`, `'05'`, etc.).
- `featured` — `true` shows it on the homepage (homepage renders the first 2 featured projects).
- `artTone` — `'1'` (sage), `'2'` (sand), or `'3'` (slate blue).
- `status` — `'active' | 'shipped' | 'paused' | 'concept' | 'pending'`.
- `links` — live demo or GitHub URLs (leave `[]` if none yet).
- `caseStudy` — `context`, `problem`, `approach`, `contribution`, `outcome` in both `en` and `uz`.

### 2. Edit or delete a project (Loyihani tahrirlash / o'chirish)
- **Edit:** change the text inside that project object in `src/data/projects.ts`.
- **Delete:** remove the entire `{ ... },` block from the `projects` array (keep commas valid between remaining items).

### 3. Change Hero text or About bio (Hero va Bio matnlarini almashtirish)
Open `src/i18n/index.tsx` and edit both `en` (default) and `uz` blocks:
- Hero headline: `heroLine1`, `heroLine2` (italic serif), `heroLine3`
- Hero intro: `heroIntro`, `heroDiscipline`, `heroEyebrow`
- About section: `about1`, `about2`, `aboutLead`, `aboutBody`

### 4. Replace portrait or logo (Portret / logoni almashtirish)
1. Upload the new image into `public/assets/`.
2. Update `portrait.src` or `logoUrl` in `src/data/profile.ts` to `/assets/your-file-name.png`.
3. Also update `og:image` / `twitter:image` / favicon in `index.html` if needed.

### 5. Show achievements (Yutuqlarni yoqish)
`src/data/achievements.ts` is currently `[]` so the section stays hidden automatically. Add an object following the example comment inside that file and the section will appear on the homepage.

### 6. Edit contact links or email (Email / ijtimoiy havolalar)
Open `src/data/profile.ts` and edit `email` and `socialLinks`. Update the matching `sameAs` list in `index.html` JSON-LD so search engines stay in sync.

---

## Local Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build into dist/
npm run preview  # Preview built app locally
```

## Deployment & SPA Routing

Because this site uses **React Router** (`/projects`, `/projects/:slug`), hosting must redirect unknown paths to `index.html`. Both configs are already included:
- **Vercel:** `vercel.json`
- **Netlify / Cloudflare Pages:** `public/_redirects`

## Languages & Theme

- **Languages:** English (`en`, default) and Uzbek Latin (`uz`), persisted in `localStorage` (`locale`).
- **Themes:** Light (warm paper) and Dark (charcoal), respecting system preference on first visit and persisted in `localStorage` (`theme`).
