import { EditorialHero } from '../components/EditorialHero';
import {
  AboutSection,
  ContactSection,
  JourneySection,
  ProjectsSection,
  SkillsSection,
} from '../components/Sections';
import { achievements } from '../data/achievements';
import { localized, useLanguage } from '../i18n';
import { EditorialReveal } from '../components/MotionPrimitives';

export function HomePage() {
  const { locale } = useLanguage();

  return (
    <>
      <EditorialHero />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      {achievements.length > 0 ? (
        <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
          <EditorialReveal className="border-t border-[var(--line)] pt-12">
            <ul className="divide-y divide-[var(--line)]">
              {achievements.map((item) => (
                <li key={item.id} className="py-5">
                  <p className="text-lg font-medium text-[var(--ink)]">
                    {localized(item.title, locale)}
                  </p>
                  {item.description ? (
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {localized(item.description, locale)}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </EditorialReveal>
        </section>
      ) : null}
      <ContactSection />
    </>
  );
}
