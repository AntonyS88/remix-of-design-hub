import type { ReactNode } from 'react';
import type { CaseContent } from '@/config/cases';

const body = 'max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg';
const stage = 'mt-8 rounded-[var(--radius-visual)] bg-[#151520] px-4 py-7 text-[#f5f3ff] sm:px-8 sm:py-12 [background-image:radial-gradient(ellipse_at_50%_45%,#2c2146_0%,#151520_75%)]';
function Chapter({ index, label, title, children }: { index: string; label: string; title: string; children: ReactNode }) {
  return <section className="border-t border-border/70 py-12 sm:py-20"><div className="mb-8 max-w-4xl"><p className="eyebrow mb-4">{index} / {label}</p><h2 className="text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.045em]">{title}</h2></div>{children}</section>;
}

export function VideoCaseSections({ lang, content, onOpen }: { lang: 'ru' | 'en'; content: CaseContent; onOpen: (index: number) => void }) {
  const tr = (r: string, e: string) => lang === 'ru' ? r : e;
  const states = [
    tr('Предложение агента','Agent suggestion'),
    tr('Голосовое уточнение','Voice refinement'),
    tr('Сборка черновика','Draft assembly'),
    tr('Предпросмотр и выбор','Preview and approval'),
    tr('Экспорт и публикация','Export and sharing')
  ];
  const shot = (i: number) => <figure key={i} className="mx-auto w-full min-w-0 max-w-[400px]"><button type="button" onClick={() => onOpen(i)} aria-label={content.galleryCaptions?.[i]} className="block w-full overflow-hidden rounded-xl bg-[#151520] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] focus-visible:ring-offset-4 focus-visible:ring-offset-[#151520]"><img src={content.gallery[i]} width={380} height={730} loading="lazy" decoding="async" alt={content.galleryCaptions?.[i] ?? ''} className="block h-auto w-full"/></button><figcaption className="mt-5"><h3 className="text-lg font-semibold">{states[i]}</h3><p className="mt-2 text-sm leading-relaxed text-[#c8c1db]">{content.galleryCaptions?.[i]}</p></figcaption></figure>;
  const cards = [
    [tr('Инициатива агента','Agent initiative'),tr('Система предлагает начать с имеющихся материалов, а не с пустого монтажного проекта.','The system proposes starting with available media instead of an empty editing project.')],
    [tr('Намерение вместо настроек','Intent over settings'),tr('Голос и варианты стиля позволяют описать желаемый результат без последовательной настройки каждого параметра.','Voice and style options let users express the intended result without configuring each parameter.')],
    [tr('Контроль результата','User control'),tr('Рекомендованный ролик можно принять, выбрать альтернативу или вернуться к редактированию.','The recommended reel can be approved, replaced with an alternative or refined.')]
  ];
  return <>
    <Chapter index="01" label={tr('О проекте','Overview')} title={tr('Создать ролик, не осваивая монтаж.','Create a reel without learning to edit.')}>
      <p className={body}>{content.problem}</p>
      <dl className="my-8 grid grid-cols-2 gap-6 sm:grid-cols-3">{[[tr('Роль','Role'),content.hero.role],[tr('Статус','Status'),tr('Дизайн-концепт','Design concept')],[tr('Платформа','Platform'),'Mobile / iOS']].map(([label,value])=><div key={label} className="border-t-2 border-[#8b5cf6] pt-4"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-2 font-semibold">{value}</dd></div>)}</dl>
      <p className={body}>{content.role}</p>
      <div className={stage+' grid items-start gap-8 sm:grid-cols-2'}>{shot(0)}<div className="mx-auto max-w-sm self-center sm:px-5"><p className="text-sm font-semibold text-[#c4b5fd]">{tr('Первое взаимодействие','First interaction')}</p><h3 className="mt-4 text-3xl font-semibold tracking-tight">{tr('Не пустой проект, а готовая точка входа.','A starting point, not an empty project.')}</h3><p className="mt-4 text-base leading-relaxed text-[#c8c1db]">{tr('Агент предлагает идею ролика, выбор стиля и возможность ручного выбора материалов. Пользователь решает, как продолжить.','The agent proposes a reel idea, style options and manual selection. The user decides how to proceed.')}</p></div></div>
    </Chapter>
    <Chapter index="02" label={tr('Продуктовая гипотеза','Product hypothesis')} title={tr('От ручного монтажа к управлению намерением.','From manual editing to intent-driven creation.')}>
      <p className={body}>{tr('Гипотеза: пользователю, который хочет поделиться моментом, не всегда нужен полноценный редактор. AI-first и voice-first паттерны стали основой концепции, в которой агент выполняет подготовительную работу, а человек контролирует результат.','Hypothesis: a person who wants to share a moment does not always need a full editor. AI-first and voice-first patterns informed a concept where the agent prepares the work and the person controls the result.')}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{cards.map(([t,d])=><article key={t} className="rounded-xl border border-border bg-card p-6"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p></article>)}</div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-xl border border-border p-6"><p className="text-sm font-semibold text-muted-foreground">{tr('Традиционный сценарий','Traditional flow')}</p><p className="mt-3 leading-relaxed">{tr('Импорт → выбор кадров → стиль → музыка → монтаж → экспорт','Import → select clips → style → music → edit → export')}</p></div><div className="rounded-xl bg-[#282044] p-6 text-[#f5f3ff]"><p className="text-sm font-semibold text-[#c4b5fd]">{tr('Целевой сценарий','Target flow')}</p><p className="mt-3 text-xl font-semibold">{tr('Открыть → подтвердить → поделиться','Open → approve → share')}</p></div></div>
    </Chapter>
    <Chapter index="03" label={tr('Agentic UX','Agentic UX')} title={tr('Пять состояний. Одна последовательность решений.','Five states. One coherent decision flow.')}>
      <p className={body}>{content.solution}</p>
      <div className={stage+' grid items-start gap-8 sm:grid-cols-2'}>{shot(1)}{shot(2)}</div>
      <p className={body+' mt-6'}>{tr('Голосовое уточнение позволяет изменить творческое направление. Состояние обработки делает ход работы агента видимым, не возвращая пользователя к сложному таймлайну.','Voice refinement lets users change the creative direction. Processing makes the agent’s work visible without returning the user to a complex timeline.')}</p>
      <div className={stage+' grid items-start gap-8 sm:grid-cols-2'}>{shot(3)}{shot(4)}</div>
      <p className={body+' mt-6'}>{tr('Рекомендованный вариант получает главный акцент, но альтернативы остаются доступны. Публикация — отдельное действие пользователя.','The recommended option receives the primary emphasis, while alternatives remain available. Sharing is a separate user action.')}</p>
    </Chapter>
    <Chapter index="04" label={tr('Визуальный язык','Visual language')} title={tr('Интерфейс поддерживает диалог с агентом.','An interface designed around the agent.')}>
      <p className={body}>{content.uiDetails}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">{[[tr('Тёмные поверхности','Dark surfaces'),'#151520'],[tr('Фиолетовый акцент','Violet accent'),'#7250F5'],[tr('Контрастный текст','Contrasting text'),'#F5F3FF']].map(([label,color])=><div key={label} className="overflow-hidden rounded-xl border border-border"><div className="h-24 border-b border-border" style={{backgroundColor:color}}/><div className="p-4"><p className="font-semibold">{label}</p><p className="mt-1 font-mono text-xs text-muted-foreground">{color}</p></div></div>)}</div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{tr('Цветовые образцы иллюстрируют направление существующих экранов, а не документированную дизайн-систему.','Color samples illustrate the existing screens’ visual direction, not a documented design system.')}</p>
    </Chapter>
    <Chapter index="05" label={tr('Результат','Outcome')} title={tr('Автоматизация подготовки. Контроль творческого результата.','Automate preparation. Keep creative control.')}>
      <p className={body}>{content.outcome}</p>
      <p className={body+' mt-5'}>{tr('Это концепт интерфейса и пользовательского сценария, а не выпущенный видеоредактор. Ускорение монтажа и снижение нагрузки остаются гипотезами для проверки прототипа.','This is an interface and interaction concept, not a released video editor. Editing speed and reduced cognitive effort remain hypotheses for prototype validation.')}</p>
      <a className="mt-7 inline-flex rounded-full border border-border px-5 py-3 text-sm font-semibold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href="https://www.behance.net/gallery/248210635/Mobile-Video-Editor-Agentic-UX" target="_blank" rel="noopener noreferrer">{tr('Исходный кейс на Behance','Original case on Behance')} ↗</a>
      <ul className="mt-6 flex flex-wrap gap-2">{content.tools.map(t=><li key={t} className="rounded-full border border-border px-3 py-2 text-xs font-medium">{t}</li>)}</ul>
    </Chapter>
  </>;
}
