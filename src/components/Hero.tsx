import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import avatarImage from '@/assets/avatar-portrait-2026.jpg';

export function Hero() {
  const { t, lang } = useLanguage();
  const headline = lang === 'ru'
    ? 'Создаю SaaS и AI‑продукты с нуля'
    : 'I build SaaS and AI products from zero to one';
  const description = lang === 'ru'
    ? 'Соединяю продуктовый дизайн и AI-разработку, чтобы превращать идеи в реальные продукты.'
    : 'I combine product design and AI-assisted development to turn ideas into real products.';
  return (
    <section className="pb-8 pt-24 sm:pb-10 sm:pt-28">
      <div className="layout-shell grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-4 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-7 lg:grid-cols-[11rem_minmax(0,1fr)_minmax(15rem,0.56fr)] lg:gap-x-8 lg:gap-y-3">
        <div className="portrait-reveal row-start-1 aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-visual)] md:row-span-2">
          <img
            src={avatarImage}
            alt="Anton Sechin"
            width={800}
            height={800}
            decoding="async"
            className="h-full w-full scale-[1.35] origin-[50%_15%] object-cover object-center"
          />
        </div>
        <div className="motion-intro min-w-0 self-center md:self-start">
          <p className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Anton Sechin</p>
          <p className="mt-1 text-sm leading-snug text-muted-foreground sm:text-base">{t.hero.role}</p>
          <p className="mt-3 hidden items-center gap-1.5 text-xs text-muted-foreground md:flex lg:hidden">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t.hero.locationStatus}
          </p>
        </div>
        <div className="motion-intro motion-intro-later col-span-2 min-w-0 md:col-span-1 md:col-start-2">
          <h1 className="max-w-none sm:max-w-[19ch] text-[clamp(2rem,4.1vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.045em] text-foreground">
            {headline}
          </h1>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-base xl:text-lg">
            {description}
          </p>
          <p className="mt-3 text-sm font-medium text-foreground" data-hero-proof>{lang === 'ru' ? '4+ года в дизайне · 2 собственных продукта в проде' : '4+ years in design · 2 independent products live'}</p>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground md:hidden">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t.hero.locationStatus}
          </p>
        </div>
        <div className="motion-intro motion-intro-last col-span-2 flex flex-wrap items-center gap-3 md:col-span-1 md:col-start-2 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-center">
          <Button variant="default" size="lg" className="motion-cta group min-h-11 rounded-full px-5" asChild>
            <a href="#contact">
              {lang === 'ru' ? 'Связаться' : 'Contact'}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" strokeWidth={2} aria-hidden="true" />
            </a>
          </Button>
          <Button variant="outline" size="lg" className="min-h-11 rounded-full border-muted-foreground/70 bg-transparent px-5 hover:border-primary" asChild>
            <Link to={`/resume/${lang}`}>
              {t.hero.resume}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <p className="mt-1 hidden basis-full items-center gap-1.5 text-xs leading-relaxed text-muted-foreground lg:flex">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t.hero.locationStatus}
          </p>
        </div>
      </div>
    </section>
  );
}