import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { useLanguage } from '../i18n';

export function NotFoundPage() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mx-auto flex min-h-[68vh] max-w-[1240px] flex-col justify-center px-5 py-20 sm:px-8">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      >
        <p className="font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]">
          {t('notFound')}
        </p>
        <h1 className="mt-6 text-[clamp(3.25rem,8vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[var(--ink)]">
          {t('lost1')}
          <br />
          <em className="font-editorial font-medium italic">{t('lost2')}</em>
        </h1>
        <Link
          to="/"
          className="group mt-10 inline-flex min-h-11 items-center gap-2.5 border-b border-[var(--ink)] pb-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {t('home')}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </motion.div>
    </section>
  );
}
