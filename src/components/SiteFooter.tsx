import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../i18n';

export function SiteFooter() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex min-h-[88px] max-w-[1240px] flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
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
            <span className="font-editorial text-xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
              {profile.wordmark}
              <span className="text-[var(--accent)]">.</span>
            </span>
          )}
        </Link>
        <p className="font-mono-meta text-[11px] tracking-[0.06em] text-[var(--muted)]">
          {t('footer')}
        </p>
        <a
          href="#top"
          className="font-mono-meta text-[11px] tracking-[0.06em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          {t('backTop')}
        </a>
      </div>
    </footer>
  );
}
