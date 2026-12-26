import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { EditorialReveal, EDITORIAL_EASE } from '../components/MotionPrimitives';
import { projects } from '../data/projects';
import { localized, useLanguage } from '../i18n';
import type { Project } from '../types/portfolio';
import { NotFoundPage } from './NotFoundPage';

const ART_BG: Record<Project['artTone'], string> = {
  '1': 'bg-[var(--art-1)]',
  '2': 'bg-[var(--art-2)]',
  '3': 'bg-[var(--art-3)]',
};

const TAG_KEYS: Record<string, string> = {
  Product: 'tagProduct',
  Web: 'tagWeb',
  Engineering: 'tagEngineering',
  Telegram: 'tagTelegram',
  Automation: 'tagAutomation',
};

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    return <NotFoundPage />;
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const displayName = project.localizedName
    ? localized(project.localizedName, locale)
    : project.name;
  const nextName = nextProject.localizedName
    ? localized(nextProject.localizedName, locale)
    : nextProject.name;
  const formattedTags = project.tags
    .map((tag) => (TAG_KEYS[tag] ? t(TAG_KEYS[tag]) : tag))
    .join(' · ');

  const caseSections: Array<[string, string]> = [
    [t('context'), localized(project.caseStudy.context, locale)],
    [t('challenge'), localized(project.caseStudy.problem, locale)],
    [t('approach'), localized(project.caseStudy.approach, locale)],
    [t('contribution'), localized(project.caseStudy.contribution, locale)],
    [t('outcome'), localized(project.caseStudy.outcome, locale)],
  ];

  return (
    <article className="mx-auto max-w-[1240px] px-5 pb-28 pt-10 sm:px-8 sm:pt-14">
      <Link
        to="/projects"
        className="inline-flex min-h-10 items-center text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
      >
        {t('backProjects')}
      </Link>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="mt-10"
      >
        <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
          {localized(project.eyebrow, locale)} · {t('caseStudy')}
        </p>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-[clamp(3rem,8vw,6.8rem)] font-medium leading-[0.92] tracking-[-0.06em] text-[var(--ink)]">
            {displayName}
            <span className="text-[var(--accent)]">.</span>
          </h1>
          <span className="w-fit font-mono-meta text-xs text-[var(--muted)]">
            {localized(project.statusLabel, locale)}
          </span>
        </div>

        <p className="font-editorial mt-6 max-w-2xl text-[clamp(1.25rem,2.5vw,1.95rem)] leading-[1.42] text-[var(--muted)]">
          {localized(project.summary, locale)}
        </p>
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
        className={`relative mt-12 flex h-[min(54vw,520px)] min-h-[260px] items-center justify-center overflow-hidden p-6 sm:p-10 ${
          ART_BG[project.artTone]
        }`}
      >
        {project.coverImage?.status === 'approved' && project.coverImage.src ? (
          <img
            src={project.coverImage.src}
            alt={localized(project.coverImage.alt, locale)}
            className="max-h-full max-w-full rounded-sm border border-[var(--ink)]/10 object-contain shadow-[0_20px_50px_-24px_rgba(23,24,22,0.38)]"
          />
        ) : (
          <>
            <span className="select-none px-6 text-center font-editorial text-[clamp(2.75rem,10vw,8.5rem)] font-medium italic tracking-[-0.05em] text-[var(--ink)]/80">
              {displayName}
            </span>
            <span className="absolute bottom-6 left-6 font-mono-meta text-[11px] tracking-[0.1em] text-[var(--ink)]/75">
              {t('imagePlaceholder')}
            </span>
          </>
        )}
      </motion.div>

      <div className="mt-12 grid gap-6 border-y border-[var(--line)] py-6 sm:grid-cols-3">
        <div>
          <span className="block font-mono-meta text-[11px] tracking-[0.1em] text-[var(--muted)]">
            {t('role')}
          </span>
          <strong className="mt-2 block text-sm font-medium text-[var(--ink)]">
            {localized(project.role, locale)}
          </strong>
        </div>
        <div>
          <span className="block font-mono-meta text-[11px] tracking-[0.1em] text-[var(--muted)]">
            {t('tools')}
          </span>
          <strong className="mt-2 block text-sm font-medium text-[var(--ink)]">
            {formattedTags}
          </strong>
        </div>
        <div>
          <span className="block font-mono-meta text-[11px] tracking-[0.1em] text-[var(--muted)]">
            {t('period')}
          </span>
          <strong className="mt-2 block text-sm font-medium text-[var(--ink)]">
            {project.period ?? t('periodUnknown')}
          </strong>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        {caseSections.map(([title, body], idx) => (
          <EditorialReveal
            key={title}
            delay={idx * 0.04}
            className="grid gap-3 border-b border-[var(--line)] py-7 sm:grid-cols-[180px_1fr] sm:gap-8"
          >
            <h2 className="font-mono-meta text-xs tracking-[0.1em] text-[var(--muted)]">
              {title}
            </h2>
            <p className="text-[15px] leading-[1.8] text-[var(--muted)]">{body}</p>
          </EditorialReveal>
        ))}

        {project.links.length > 0 ? (
          <div className="grid gap-3 border-b border-[var(--line)] py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
            <h2 className="font-mono-meta text-xs tracking-[0.1em] text-[var(--muted)]">
              {t('linksTitle')}
            </h2>
            <div className="flex flex-wrap gap-5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <EditorialReveal className="mt-20 flex items-center justify-between border-t border-[var(--line)] pt-6">
        <span className="font-mono-meta text-[11px] tracking-[0.1em] text-[var(--muted)]">
          {t('nextProject')}
        </span>
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group inline-flex items-center gap-2 text-lg font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          {nextName}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </EditorialReveal>
    </article>
  );
}
