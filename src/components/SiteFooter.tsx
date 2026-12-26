import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n';

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex min-h-[88px] max-w-[1240px] flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
        <Link
          to="/"
          aria-label={profile.displayName}
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          {profile.logoUrl ? (
            <img
              src={profile.logoUrl}
              alt={`${profile.displayName} logo`}
              className="h-8 w-8 rounded-md border border-[var(--line)] object-cover"
            />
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
