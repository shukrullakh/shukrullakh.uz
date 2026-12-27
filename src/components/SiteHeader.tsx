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
            <span className="inline-flex items-center">
              <img
                src={theme === 'dark' ? '/logo-dark.svg' : profile.logoUrl}
                alt=""
                aria-hidden="true"
                className="h-11 w-11 shrink-0 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-bold tracking-[-0.04em] text-[var(--ink)]">
                  shukrullakh.uz
                </span>
                <span className="mt-1.5 font-mono-meta text-[10px] tracking-[0.08em] text-[var(--muted)]">
                  let it happen
                </span>
              </span>
            </span>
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
                          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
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
            className="relative flex h-9 w-[76px] items-center rounded-full border border-[var(--line)] p-0.5"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute left-0.5 top-0.5 h-8 w-[35px] rounded-full bg-[var(--ink)]"
              animate={{ x: locale === 'en' ? 0 : 35 }}
              transition={{ duration: 0.4, ease: [0.35, 0.1, 0.59, 0.93] }}
            />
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
                  className={`relative flex h-8 w-[35px] items-center justify-center rounded-full font-mono-meta text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--bg)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] shrink-0 transition-colors hover:border-[var(--ink)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -75, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 75, scale: 0.7 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="inline-flex"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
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
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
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
