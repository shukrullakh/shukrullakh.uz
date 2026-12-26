import { motion, useReducedMotion } from 'framer-motion';
import { EditorialReveal, EDITORIAL_EASE, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import { useLanguage } from '../i18n';

export function ProjectsPage() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-28 pt-16 sm:px-8 sm:pt-20">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      >
        <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
          {t('selected')}
        </p>
        <h1 className="mt-6 text-[clamp(3.25rem,8vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[var(--ink)]">
          {t('pageTitle1')}
          <br />
          <em className="font-editorial font-medium italic">{t('pageTitle2')}</em>
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
          {t('pageIntro')}
        </p>
      </motion.div>

      <StaggerGroup className="mt-16 grid gap-12 md:grid-cols-2 md:items-start md:gap-10">
        {projects.map((project, index) => (
          <StaggerItem
            key={project.slug}
            className={index % 2 === 1 ? 'md:mt-16' : ''}
          >
            <ProjectCard project={project} totalCount={projects.length} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      <EditorialReveal className="mt-20 border-t border-[var(--line)] pt-6">
        <p className="font-mono-meta text-[11px] text-[var(--muted)]">
          {String(projects.length).padStart(2, '0')} · {t('navProjects')}
        </p>
      </EditorialReveal>
    </div>
  );
}
