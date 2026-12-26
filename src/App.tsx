import { useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { EDITORIAL_EASE, ScrollProgressRule } from './components/MotionPrimitives';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { useLanguage } from './i18n';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { projects } from './data/projects';

export default function App() {
  const location = useLocation();
  const { t, locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      window.requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash, shouldReduceMotion]);

  useEffect(() => {
    let title = `Shukrullakh — ${t('heroEyebrow')}`;
    if (location.pathname === '/projects') {
      title = `${t('navProjects')} — Shukrullakh`;
    } else if (location.pathname.startsWith('/projects/')) {
      const slug = location.pathname.split('/')[2];
      const match = projects.find((p) => p.slug === slug);
      if (match) {
        const name = match.localizedName ? match.localizedName[locale] : match.name;
        title = `${name} — Shukrullakh`;
      } else {
        title = `404 — Shukrullakh`;
      }
    }
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('metaDescription'));
  }, [location.pathname, locale, t]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
        <a className="skip-link" href="#main-content">
          {t('skip')}
        </a>
        <ScrollProgressRule />
        <SiteHeader />

        <AnimatePresence mode="wait">
          <motion.main
            id="main-content"
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="flex-1"
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.main>
        </AnimatePresence>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
