import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { localized, useLanguage } from '../i18n';
import type { Project } from '../types/portfolio';

const ART_BG: Record<Project['artTone'], string> = {
  '1': 'bg-[var(--art-1)]',
  '2': 'bg-[var(--art-2)]',
  '3': 'bg-[var(--art-3)]',
};

export function ProjectCard({
  project,
  totalCount,
  featured = false,
}: {
  project: Project;
  totalCount: number;
  featured?: boolean;
}) {
  const { locale } = useLanguage();
  const displayName = project.localizedName
    ? localized(project.localizedName, locale)
    : project.name;
  const wordmark = displayName.split(' ')[0];
  const paddedTotal = String(totalCount).padStart(2, '0');

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`group block min-w-0 focus-visible:outline-offset-4 ${
        featured ? '' : ''
      }`}
    >
      <div
        className={`relative flex h-[320px] items-center justify-center overflow-hidden p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 sm:h-[380px] ${
          ART_BG[project.artTone]
        }`}
      >
        <span className="absolute left-5 top-5 z-10 font-mono-meta text-[11px] tracking-[0.1em] text-[var(--ink)]/75">
          {project.number} / {paddedTotal}
        </span>

        {project.coverImage?.status === 'approved' && project.coverImage.src ? (
          <div className="flex h-full w-full items-center justify-center pb-8 pt-6">
            <img
              src={project.coverImage.src}
              alt={localized(project.coverImage.alt, locale)}
              loading="lazy"
              className="max-h-full max-w-full rounded-sm border border-[var(--ink)]/10 object-contain shadow-[0_14px_34px_-18px_rgba(23,24,22,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <span
            className={`select-none text-center tracking-[-0.06em] text-[var(--ink)]/85 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
              project.artTone === '1'
                ? wordmark.length > 9
                  ? 'font-editorial text-[clamp(2rem,4.2vw,3.75rem)] font-medium italic'
                  : 'font-editorial text-[clamp(2.5rem,5.5vw,5.25rem)] font-medium italic'
                : project.artTone === '3'
                ? 'font-mono-meta text-[clamp(2rem,4.4vw,3.75rem)] font-medium'
                : wordmark.length > 9
                ? 'text-[clamp(2rem,4.2vw,3.75rem)] font-medium'
                : 'text-[clamp(2.5rem,5.5vw,5rem)] font-medium'
            }`}
          >
            {wordmark}
          </span>
        )}

        <span className="absolute bottom-5 left-5 z-10 font-mono-meta text-[11px] tracking-[0.08em] text-[var(--ink)]/75">
          {localized(project.eyebrow, locale)}
        </span>

        <span className="absolute bottom-4 right-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-[var(--ink)]/35 text-[var(--ink)] transition-all duration-300 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono-meta text-[11px] tracking-[0.06em] text-[var(--muted)]">
            <span>{localized(project.eyebrow, locale)}</span>
            <span aria-hidden="true">·</span>
            <span>{localized(project.statusLabel, locale)}</span>
          </div>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.04em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
            {displayName}
          </h3>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--muted)]">
            {localized(project.summary, locale)}
          </p>
        </div>
      </div>
    </Link>
  );
}
