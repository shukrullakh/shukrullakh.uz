import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigationItems } from '../data/navigation';
import { profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../i18n';
import type { Locale } from '../types/portfolio';
import { EDITORIAL_EASE } from './MotionPrimitives';

const LANGUAGES: Array<{ code: Locale; label: string; name: string }> = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'uz', label: 'UZ', name: 'O‘zbekcha' },
];

export function SiteHeader() {
  const { t, locale, setLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          to="/"
          aria-label={profile.displayName}
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          {profile.logoUrl ? (
            <img
              src={profile.logoUrl}
              alt={`${profile.displayName} logo`}
              className="h-9 w-9 rounded-md border border-[var(--line)] object-cover"
            />
          ) : (
            <span className="font-editorial text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)] whitespace-nowrap">
              {profile.wordmark}
              <span className="text-[var(--accent)]">.</span>
            </span>
          )}
        </Link>

        <nav
          aria-label={t('navLabel')}
          className="hidden items-center gap-8 md:flex"
        >
          {navigationItems.map((item) => {
            const isHash = item.to.includes('#');
            if (isHash) {
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  className="text-sm font-medium text-[var(--muted)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink)]"
                >
                  {t(item.labelKey)}
                </Link>
              );
            }
            return (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active = isActive && !(item.to === '/' && location.hash);
                  return `relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`;
                }}
              >
                {({ isActive }) => {
                  const active = isActive && !(item.to === '/' && location.hash);
                  return (
                    <>
                      {t(item.labelKey)}
                      {active ? (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="absolute inset-x-0 -bottom-1.5 h-[1.5px] bg-[var(--accent)]"
                        />
                      ) : null}
                    </>
                  );
                }}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t('languageLabel')}
            className="flex items-center rounded-full border border-[var(--line)] p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = locale === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  lang={lang.code}
                  aria-pressed={active}
                  aria-label={lang.name}
                  onClick={() => setLocale(lang.code)}
                  className={`relative rounded-full px-2.5 py-1.5 font-mono-meta text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--bg)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="lang-pill-active"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[var(--ink)]"
                    />
                  ) : null}
                  <span className="relative z-10">{lang.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('lightAria') : t('darkAria')}
            aria-pressed={theme === 'dark'}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--line)] px-3 font-mono-meta text-[11px] font-medium text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--ink)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {theme === 'dark' ? t('dark') : t('light')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t('menuClose') : t('menuOpen')}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--ink)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] md:hidden"
          >
            <nav aria-label={t('navLabel')} className="flex flex-col px-5 py-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center border-b border-[var(--line)] text-base font-medium text-[var(--ink)] last:border-b-0"
                >
                  {t(item.labelKey)}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
