import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { cases, type CaseStudy } from '@/config/cases';
import type { Language } from '@/config/i18n';
import { cn } from '@/lib/utils';
import { BlurFade } from '@/components/magicui/blur-fade';
import { MotionCover } from '@/components/MotionCover';
import { motionPreviews } from '@/config/motion-previews';
import { caseTransitionName, usePortfolioTransition } from '@/hooks/usePortfolioTransition';

interface ProjectCardProps {
  item: CaseStudy;
  lang: Language;
  viewCase: string;
  featured?: boolean;
  paired?: boolean;
}

const projectTypes: Record<string, { ru: string; en: string }> = {
  'igaming-game-search': { ru: 'Дизайн-концепция', en: 'Design concept' },
  remy: { ru: 'Собственный продукт', en: 'Independent Product' },
  nvc: { ru: 'B2B AI · 0→1 · до запуска', en: 'B2B AI · 0→1 · Pre-launch' },
  workenglish: { ru: 'Собственный продукт', en: 'Independent Product' },
  'mobile-app-concept': { ru: 'Концепт Agentic UX', en: 'Agentic UX Concept' },
  'forex-trading-simulator': { ru: 'Редизайн продукта', en: 'Product Redesign' },
};

function ProjectCard({ item, lang, viewCase, featured = false, paired = false }: ProjectCardProps) {
  const editorial = featured && !paired;
  const animate = usePortfolioTransition();
  const preload = () => { void import('@/pages/CasePage').catch(() => {}); };
  return (
    <article className={cn(!featured && 'h-full')}>
      <Link
        to={`/case/${item.slug}`}
        viewTransition={animate}
        onPointerEnter={preload}
        onFocus={preload}
        className={cn('group block focus-visible:outline-none', !editorial && 'flex flex-col')}
      >
        <MotionCover preview={motionPreviews[item.slug]} transitionName={caseTransitionName(item.slug)}
          className={cn(
            'project-cover overflow-hidden rounded-[var(--radius-visual)] bg-muted ring-offset-background transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-4',
            (item.slug === 'remy' || item.slug === 'workenglish') && 'portrait-case-cover',
            item.slug === 'forex-trading-simulator' && 'bg-[#0c1220]',
            item.slug === 'mobile-app-concept' && 'bg-[#11111d]',
            featured || paired ? (item.slug === 'remy' ? 'aspect-[16/9]' : item.slug === 'workenglish' ? 'aspect-[16/9]' : (item.coverAspect ?? 'aspect-[16/9]')) : 'aspect-[14/11]'
          )}
        >
          <img
            src={item.coverImage}
            alt={item.title[lang]}
            loading="lazy"
            decoding="async"
            className={cn(
              'h-full w-full transition-transform duration-500 ease-out',
              'object-contain'
            )}
          />
        </MotionCover>

        <div className={cn('mt-5', editorial ? 'sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(18rem,0.62fr)] sm:gap-10' : 'flex flex-1 flex-col')}>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {projectTypes[item.slug][lang]} · {item.content[lang].hero.role}
            </p>
            <h3 className={cn('font-semibold tracking-[-0.025em] text-foreground', editorial ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl')}>
              {item.title[lang]}
            </h3>
          </div>

          <div className={cn(editorial ? 'mt-4 sm:mt-0' : 'mt-3 flex flex-1 flex-col')}>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {item.summary[lang]}
            </p>
            <span className={cn('inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors group-hover:text-primary', editorial ? 'mt-4' : 'mt-auto pt-4')}>
              <span className="border-b border-transparent transition-colors group-hover:border-primary">{viewCase}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
            </span>
          </div>
        </div>
      </Link>
      {item.projectUrl && item.projectCta && (
        <a href={item.projectUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
          {item.projectCta[lang]} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

export function Portfolio() {
  const { lang, t } = useLanguage();
  const selectedCases = ['remy', 'workenglish', 'nvc', 'mobile-app-concept', 'forex-trading-simulator']
    .map((slug) => cases.find((item) => item.slug === slug))
    .filter((item): item is CaseStudy => Boolean(item));
  const [featured, secondFeatured, thirdFeatured, ...secondary] = selectedCases.filter(item => !['forex-trading-simulator', 'nvc'].includes(item.slug));
  const forex = selectedCases.find(item => item.slug === 'forex-trading-simulator');
  const nvc = selectedCases.find(item => item.slug === 'nvc');
  const igamingCases = cases.filter(item => item.tags.includes('iGaming'));

  if (!featured) return null;

  return (
    <section id="selected-work" className="scroll-mt-20 pb-[var(--section-space)] pt-3 sm:pt-5">
      <div className="layout-shell">
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
          <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-bold leading-none tracking-[-0.04em] text-foreground">
            {t.cases.title}
          </h2>
          <span className="hidden text-xs font-semibold tracking-[0.16em] text-muted-foreground sm:block" aria-hidden="true">
            01—{String(selectedCases.length + igamingCases.length).padStart(2, '0')}
          </span>
        </div>

        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-6 lg:gap-8">
          <BlurFade><ProjectCard item={featured} lang={lang} viewCase={t.cases.viewCase} featured paired /></BlurFade>
          {secondFeatured && <BlurFade><ProjectCard item={secondFeatured} lang={lang} viewCase={t.cases.viewCase} featured paired /></BlurFade>}
        </div>

        {thirdFeatured && <BlurFade className="mt-16 sm:mt-24"><ProjectCard item={thirdFeatured} lang={lang} viewCase={t.cases.viewCase} featured /></BlurFade>}

        {secondary.length > 0 && <div className="mt-16 grid gap-12 sm:mt-24 sm:gap-6 lg:gap-10">
          {secondary.map((item, index) => (
            <BlurFade key={item.slug} className="h-full" delay={index * 60}>
              <ProjectCard item={item} lang={lang} viewCase={t.cases.viewCase} featured />
            </BlurFade>
          ))}
        </div>}
        {igamingCases.length > 0 && <section id="igaming" className="mt-20 scroll-mt-24 border-t border-border/70 pt-10 sm:mt-28 sm:pt-14" aria-labelledby="igaming-title">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 id="igaming-title" className="section-heading text-foreground">iGaming</h2>
            <span className="text-xs text-muted-foreground">{lang === 'ru' ? 'Отраслевые проекты' : 'Industry projects'}</span>
          </div>
          {igamingCases.map(item => <BlurFade key={item.slug} className="mb-12 last:mb-0"><ProjectCard item={item} lang={lang} viewCase={t.cases.viewCase} featured /></BlurFade>)}
        </section>}
        {nvc && <BlurFade className="mt-16 border-t border-border/70 pt-10 sm:mt-24 sm:pt-14"><ProjectCard item={nvc} lang={lang} viewCase={t.cases.viewCase} featured /></BlurFade>}
        {forex && <div className="mt-16 border-t border-border/70 pt-10 sm:mt-24 sm:pt-14"><BlurFade><ProjectCard item={forex} lang={lang} viewCase={t.cases.viewCase} featured /></BlurFade></div>}
      </div>
    </section>
  );
}
