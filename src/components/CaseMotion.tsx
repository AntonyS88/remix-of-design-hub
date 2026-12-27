interface CaseMotionProps {
  lang: 'ru' | 'en';
  src: string;
  poster: string;
  title: string;
  description: string;
  duration: string;
  vertical?: boolean;
}

export function CaseMotion({lang,src,poster,title,description,duration,vertical=false}:CaseMotionProps) {
  return (
    <figure className="mb-10 sm:mb-14" data-case-motion>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">{lang === 'ru' ? 'Демонстрация' : 'Motion preview'}</p>
          <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
        </div>
        <span className="text-xs text-muted-foreground">{duration} · 1080p</span>
      </div>
      <video controls playsInline preload="none" poster={poster}
        aria-label={title} data-project-video
        className={'mx-auto block w-full rounded-[var(--radius-visual)] border border-border bg-[#101722] ' + (vertical ? 'aspect-[9/16] max-w-[420px]' : 'aspect-video')}>
        <source src={src} type="video/mp4"/>
        {lang === 'ru' ? 'Ваш браузер не поддерживает видео.' : 'Your browser does not support video playback.'}
      </video>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-sm leading-relaxed text-muted-foreground">
        <span>{description}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="shrink-0 underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{lang === 'ru' ? 'Открыть видео' : 'Open video'}</a>
      </figcaption>
    </figure>
  );
}