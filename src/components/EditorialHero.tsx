import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from '../data/profile';
import { localized, useLanguage } from '../i18n';
import { EDITORIAL_EASE, ParallaxPortrait } from './MotionPrimitives';

export function EditorialHero() {
  const { t, locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const lineVariants = {
    hidden: { opacity: 0, y: '105%' },
    visible: (step: number) => ({
      opacity: 1,
      y: '0%',
      transition: {
        duration: 0.78,
        delay: 0.08 + step * 0.09,
        ease: EDITORIAL_EASE,
      },
    }),
  };

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-10 sm:px-8 sm:pt-14 lg:pt-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between py-2 lg:col-span-7">
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 font-mono-meta text-[11px] tracking-[0.12em] text-[var(--muted)]"
            >
              <span>{t('heroEyebrow')}</span>
            </motion.div>

            <h1
              key={locale}
              className="mt-7 font-medium leading-[0.94] tracking-[-0.055em] text-[var(--ink)] text-[clamp(2.9rem,6.8vw,6.15rem)]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={0}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                  variants={lineVariants}
                  className="block"
                >
                  {t('heroLine1')}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2 sm:pl-[0.85em]">
                <motion.span
                  custom={1}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                  variants={lineVariants}
                  className="block font-editorial italic font-medium tracking-[-0.03em] text-[var(--ink)]"
                >
                  {t('heroLine2')}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={2}
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                  variants={lineVariants}
                  className="block"
                >
                  {t('heroLine3')}
                  <span className="text-[var(--accent)]">.</span>
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
            className="mt-10 border-t border-[var(--line)] pt-6 lg:mt-14"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[400px]">
                <p className="font-mono-meta text-[11px] tracking-[0.06em] text-[var(--muted)]">
                  {t('heroDiscipline')}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[var(--ink)]/90 sm:text-base">
                  {t('heroIntro')}
                </p>
              </div>

              <a
                href="#projects"
                className="group inline-flex min-h-11 w-fit items-center gap-3 border-b border-[var(--ink)] pb-2 text-sm font-medium text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {t('selectedWork')}
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.975 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
          className="lg:col-span-5"
        >
          <div className="relative h-[420px] w-full overflow-hidden bg-[var(--portrait-bg)] sm:h-[500px] lg:h-full lg:min-h-[540px]">
            <ParallaxPortrait className="h-full w-full">
              {profile.portrait.status === 'approved' && profile.portrait.src ? (
                <img
                  src={profile.portrait.src}
                  alt={localized(profile.portrait.alt, locale)}
                  loading="eager"
                  fetchPriority="high"
                  className="h-[108%] w-full -mt-[4%] object-cover object-[52%_20%]"
                />
              ) : (
                <div className="relative h-[108%] w-full -top-[4%]">
                  <div
                    aria-hidden="true"
                    className="absolute right-[10%] top-[10%] h-[230px] w-[230px] rounded-full bg-[#d9b494]/85 sm:h-[260px] sm:w-[260px]"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 500"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="xMidYMax slice"
                  >
                    <ellipse cx="200" cy="212" rx="64" ry="80" fill="#514b45" />
                    <path
                      d="M66 500 C74 374 128 314 200 314 C272 314 326 374 334 500 Z"
                      fill="#2c312f"
                    />
                  </svg>
                </div>
              )}
            </ParallaxPortrait>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171816]/60 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute inset-x-6 bottom-5 flex items-end justify-between gap-4 font-mono-meta text-[11px] tracking-[0.08em] text-[#f5f3ee]">
              <span>
                {profile.portrait.status === 'approved'
                  ? profile.name.toUpperCase()
                  : `${t('portrait')} ${t('imagePlaceholder')}`}
              </span>
              <span>{t('placeTashkent')} · 2026</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.44, ease: EDITORIAL_EASE }}
        className="mt-10 flex items-center justify-between border-t border-[var(--line)] py-4 font-mono-meta text-[11px] tracking-[0.1em] text-[var(--muted)]"
      >
        <span>{t('intro')}</span>
        <span>{t('scroll')}</span>
      </motion.div>
    </section>
  );
}
