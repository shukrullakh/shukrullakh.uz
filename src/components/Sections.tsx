import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { journey } from '../data/journey';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { localized, useLanguage } from '../i18n';
import { EditorialReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  const { t } = useLanguage();
  const featured = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32"
    >
      <EditorialReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
            {t('selected')}
          </p>
          <h2 className="mt-4 text-[clamp(2.75rem,6.2vw,5.25rem)] font-medium leading-[0.94] tracking-[-0.055em] text-[var(--ink)]">
            {t('ideas1')}
            <br />
            <em className="font-editorial font-medium italic">{t('ideas2')}</em>
          </h2>
        </div>

        <Link
          to="/projects"
          className="group inline-flex min-h-11 w-fit items-center gap-2.5 border-b border-[var(--ink)] pb-2 text-sm font-medium text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {t('allProjects')}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </EditorialReveal>

      <StaggerGroup className="mt-14 grid gap-10 md:grid-cols-12 md:gap-8">
        {featured.map((project, index) => (
          <StaggerItem
            key={project.slug}
            className={
              index === 0
                ? 'md:col-span-7'
                : 'md:col-span-5 md:mt-20'
            }
          >
            <ProjectCard
              project={project}
              totalCount={projects.length}
              featured={index === 0}
            />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-[var(--surface)] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <EditorialReveal className="lg:col-span-5">
          <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
            {t('aboutEyebrow')}
          </p>
          <h2 className="mt-4 text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em] text-[var(--ink)]">
            {t('about1')}
            <br />
            <em className="font-editorial font-medium italic">{t('about2')}</em>
          </h2>
        </EditorialReveal>

        <EditorialReveal delay={0.08} className="max-w-xl lg:col-span-7 lg:pt-8">
          <p className="text-xl leading-[1.5] text-[var(--ink)] sm:text-2xl">
            {t('aboutLead')}
          </p>
          <p className="mt-6 text-[15px] leading-[1.85] text-[var(--muted)]">
            {t('aboutBody')}
          </p>
          <a
            href="#contact"
            className="group mt-8 inline-flex min-h-11 items-center gap-2.5 border-b border-[var(--ink)] pb-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {t('meet')}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </EditorialReveal>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const { t, locale } = useLanguage();

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <EditorialReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
            {t('skillsEyebrow')}
          </p>
          <h2 className="mt-4 text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em] text-[var(--ink)]">
            {t('skills1')}
            <br />
            <em className="font-editorial font-medium italic">{t('skills2')}</em>
          </h2>
        </div>
        <p className="max-w-[300px] text-sm leading-relaxed text-[var(--muted)]">
          {t('skillsNote')}
        </p>
      </EditorialReveal>

      <StaggerGroup
        staggerChildren={0.07}
        className="mt-14 border-b border-[var(--line)]"
      >
        {skills.map((skill) => {
          const content = (
            <div className="group grid grid-cols-[44px_1fr_auto_24px] items-center gap-3 border-t border-[var(--line)] py-6 transition-colors hover:bg-[var(--surface)]/55 sm:grid-cols-[72px_1fr_180px_28px] sm:px-2">
              <span className="font-mono-meta text-xs text-[var(--muted)] tabular-nums">
                {skill.mark}
              </span>
              <strong className="text-lg font-medium tracking-[-0.03em] text-[var(--ink)] sm:text-xl">
                {localized(skill.name, locale)}
              </strong>
              <span className="font-mono-meta text-xs text-[var(--muted)]">
                {localized(skill.stateLabel, locale)}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          );

          return (
            <StaggerItem key={skill.mark}>
              {skill.evidence ? (
                <Link to={skill.evidence} className="block">
                  {content}
                </Link>
              ) : (
                content
              )}
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}

export function JourneySection() {
  const { t, locale } = useLanguage();

  return (
    <section className="bg-[var(--surface)] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <EditorialReveal className="lg:col-span-5">
          <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
            {t('journeyEyebrow')}
          </p>
          <h2 className="mt-4 text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em] text-[var(--ink)]">
            {t('journey1')}
            <br />
            <em className="font-editorial font-medium italic">{t('journey2')}</em>
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
            {t('journeyNote')}
          </p>
        </EditorialReveal>

        <StaggerGroup className="lg:col-span-7 lg:pt-4">
          {journey.map((item) => (
            <StaggerItem key={item.id}>
              <article className="grid gap-3 border-t border-[var(--line)] py-7 sm:grid-cols-[128px_1fr] sm:gap-6">
                <span className="font-mono-meta text-xs font-medium text-[var(--accent)]">
                  {localized(item.dateLabel, locale)}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-[var(--ink)]">
                    {localized(item.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.75] text-[var(--muted)]">
                    {localized(item.description, locale)}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
          <EditorialReveal delay={0.1}>
            <p className="border-t border-[var(--line)] pt-5 font-mono-meta text-[11px] leading-relaxed text-[var(--muted)]">
              {t('achievementsPlaceholder')}
            </p>
          </EditorialReveal>
        </StaggerGroup>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32"
    >
      <EditorialReveal>
        <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
          {t('contactEyebrow')}
        </p>
        <h2 className="mt-6 text-[clamp(3.25rem,10vw,8.75rem)] font-medium leading-[0.89] tracking-[-0.06em] text-[var(--ink)]">
          {t('contact1')}
          <br />
          <em className="font-editorial font-medium italic">{t('contact2')}</em>
        </h2>

        <div className="mt-12 flex flex-col gap-6 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-[15px] text-[var(--muted)]">{t('contactIntro')}</p>

          {profile.email ? (
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex min-h-11 items-center gap-2.5 border-b border-[var(--ink)] pb-2 text-base font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {profile.email}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? t('emailCopied') : t('copyEmail')}
                className="inline-flex min-h-10 items-center gap-1.5 font-mono-meta text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? t('emailCopied') : t('copyEmail')}
              </button>
            </div>
          ) : (
            <span className="font-mono-meta text-xs text-[var(--muted)]">
              {t('contactPending')}
            </span>
          )}
        </div>

        {profile.socialLinks.length > 0 ? (
          <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {profile.socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-14 items-center justify-between gap-4 border-b border-[var(--line)] py-3 transition-colors hover:border-[var(--ink)]"
              >
                <span className="font-mono-meta text-[11px] tracking-[0.06em] text-[var(--muted)]">
                  {link.platform ?? link.label}
                </span>
                <span className="flex items-center gap-2 text-sm font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  <span>{link.handle ?? link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </EditorialReveal>
    </section>
  );
}
