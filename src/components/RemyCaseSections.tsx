import type { ReactNode } from 'react';
import type { CaseContent } from '@/config/cases';
import { CaseMotion } from '@/components/CaseMotion';
import remyMotion from '@/assets/remy-v2/remy-mobile-workflow.mp4';
import remyPoster from '@/assets/remy-v2/remy-motion-poster.jpg';

type Lang = 'ru' | 'en';
const sizes = [[1882,917],[400,832],[1896,908],[400,832],[400,833],[400,832],[1903,919],[1893,874],[400,832]] as const;
const stage = 'overflow-hidden rounded-[var(--radius-visual)] bg-[#080d1c] p-5 sm:p-9 lg:p-12 [background-image:radial-gradient(ellipse_at_76%_55%,#1d408e_0%,#111e38_48%,#080d1c_80%)]';
const body = 'max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg';
const caption = 'mt-3 text-sm leading-relaxed text-muted-foreground';

function Chapter({ number, label, title, children }: { number: string; label: string; title: string; children: ReactNode }) {
  return <section className="border-t border-border/70 py-12 sm:py-20">
    <div className="mb-8 max-w-4xl">
      <p className="eyebrow mb-4">{number} / {label}</p>
      <h2 className="text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.045em]">{title}</h2>
    </div>
    {children}
  </section>;
}

export function RemyCaseSections({ lang, content, onOpen }: { lang: Lang; content: CaseContent; onOpen: (index: number) => void }) {
  const tr = (r: string, e: string) => lang === 'ru' ? r : e;
  const shot = (index: number, phone = false) => (
    <button type="button" onClick={() => onOpen(index)} aria-label={content.galleryCaptions?.[index]} className={phone
      ? 'relative mx-auto block w-full max-w-[260px] rounded-[2rem] border border-[#8895ad] bg-gradient-to-br from-[#8795aa] via-[#252e3d] to-[#71819c] p-[3px] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300'
      : 'block w-full min-w-0 overflow-hidden rounded-xl border border-[#526078] bg-[#171c27] p-1 shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300'}>
      {!phone && <span aria-hidden="true" className="flex h-6 items-center gap-1 px-2 text-[#aebbd1]"><span className="h-1.5 w-1.5 rounded-full bg-current opacity-60"/><span className="h-1.5 w-1.5 rounded-full bg-current opacity-60"/><span className="h-1.5 w-1.5 rounded-full bg-current opacity-60"/><span className="mx-auto text-[10px]">Re:My</span></span>}
      <span className={phone ? 'block overflow-hidden rounded-[1.8rem] bg-black p-[5px]' : 'block overflow-hidden rounded-lg'}>
        <img src={content.gallery[index]} width={sizes[index][0]} height={sizes[index][1]} loading="lazy" decoding="async" alt={content.galleryCaptions?.[index] ?? ''} className={phone ? 'block h-auto w-full rounded-[1.4rem]' : 'block h-auto w-full'} />
      </span>
    </button>
  );
  const duo = (desktop: number, mobile: number) => <div className={stage+' mt-7 grid items-center gap-7 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]'}>{shot(desktop)}{shot(mobile,true)}</div>;
  const phones = (indices: number[]) => <div className={stage+' mt-7 grid items-start justify-items-center gap-6 sm:grid-cols-3'}>{indices.map(index=><div key={index} className="w-full min-w-0">{shot(index,true)}<p className="mt-4 text-center text-xs leading-relaxed text-[#c4d2eb]">{content.galleryCaptions?.[index]}</p></div>)}</div>;
  const facts = [[tr('Моя роль','My role'),'Product Designer · AI Product Builder'],[tr('Тип проекта','Project type'),tr('Собственный продукт','Independent product')],[tr('Платформа','Platform'),'Web / Mobile web / PWA'],[tr('Статус','Status'),tr('Публичная бета','Public beta')]];
  const problems = [
    [tr('Сбор задач','Task capture'),tr('Мысли появляются в неудобный момент. Быстрый ввод не требует заранее выбирать папку, дату или приоритет.','Ideas arrive at inconvenient moments. Quick capture does not require a folder, date or priority upfront.')],
    [tr('Выбор главного','Choosing what matters'),tr('Длинный список не подсказывает следующее действие. Отдельный Focus выделяет одну текущую задачу.','A long list does not reveal the next action. Focus emphasizes one current task.')],
    [tr('Реалистичный план','Realistic planning'),tr('Время и энергия ограничены. Планировщик предлагает выбор задач с учётом условий, а пользователь подтверждает его.','Time and energy are limited. The planner proposes tasks based on constraints, and the user confirms the selection.')],
    [tr('Задачи и привычки','Tasks and routines'),tr('Регулярные действия легко забыть. Календарь объединяет расписание задач и привычек, Review показывает историю.','Recurring actions are easy to overlook. Calendar brings tasks and habits together; Review makes their history visible.')]
  ];
  const timeline = [
    ['06–07 Nov',tr('Сохранность Capture','Capture reliability'),tr('Сохранение черновиков, восстановление checklist и тесты идемпотентного создания.','Draft persistence, checklist recovery and idempotent creation tests.')],
    ['26 Nov',tr('Планирование дня','Daily planning'),tr('Добавлен Plan My Day с предложением плана и подтверждением.','Introduced Plan My Day with a proposal and confirmation flow.')],
    ['28 Nov',tr('Выпуск беты','Beta release'),tr('Подготовка production beta и мобильные улучшения.','Production beta preparation and mobile refinements.')],
    ['29–30 Nov',tr('Развитие системы','System iteration'),tr('Новая боковая панель, компактный Capture, сохранение плана и явного выбора задач.','Collapsible sidebar, compact Capture, persisted plans and explicit task selections.')]
  ];
  const iterations = [
    [tr('Потеря черновика при переключении приложения','Draft loss when switching apps'),tr('Незавершённая задача и checklist могли потеряться.','An unfinished task and checklist could be lost.'),tr('Сохранение черновика и идемпотентное создание задачи. История разработки содержит тесты повторной отправки и отдельную проверку TiDB.','Persisted drafts and idempotent task creation. The commit history records repeated-submission tests and a dedicated TiDB check.'),'9d205607','c49e809a'],
    [tr('План не сохранял все решения пользователя','Daily plans did not preserve all user decisions'),tr('Выбранный состав плана должен оставаться предсказуемым после подтверждения и перезагрузки.','The confirmed task selection should remain predictable after reloading.'),tr('Доработаны сохранение дневного плана и явный выбор задач. Контроль пользователя имеет приоритет перед автоматическим заполнением Focus.','Refined daily-plan persistence and explicit task selection. User control takes precedence over automatically filling Focus.'),'5efe3c3c','4608bdba'],
    [tr('Рост функций усложнял интерфейс','Product growth added interface complexity'),tr('Навигация и параметры задачи конкурировали с основным действием.','Navigation and task metadata competed with the primary action.'),tr('Сворачиваемый sidebar на desktop, компактные параметры Capture и скрытие незавершённых разделов.','Collapsible desktop sidebar, compact Capture metadata and unfinished sections removed from primary navigation.'),'3d0790fd','a36c64e0']
  ];
  return <>
    <Chapter number="01" label={tr('О проекте','Overview')} title={tr('Список дел — ещё не план действий.','A task list is not an action plan.')}>
      <p className={body}>{content.problem}</p>
      <dl className="my-9 grid grid-cols-2 gap-6 lg:grid-cols-4">{facts.map(([label,value])=><div key={label} className="border-t-2 border-[#2563eb] pt-4"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-2 text-base font-semibold">{value}</dd></div>)}</dl>
      <p className={body}>{content.role}</p>
    </Chapter>
    <Chapter number="02" label={tr('Продуктовая стратегия','Product strategy')} title={tr('Меньше решений. Больше действий.','Fewer decisions. More action.')}>
      <p className={body}>{tr('Эти проблемы — исходные наблюдения и продуктовые гипотезы, а не результаты внешнего исследования. Принцип Re:My — отделить момент появления задачи от момента выбора следующего действия.','These are starting observations and product hypotheses, not findings from external research. Re:My separates the moment a task appears from the moment the next action is chosen.')}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">{problems.map(([title,description],i)=><article key={title} className="rounded-xl border border-border bg-card p-6"><p className="mb-3 font-mono text-sm text-primary">{String(i+1).padStart(2,'0')}</p><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p></article>)}</div>
      <ol className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" aria-label={tr('Продуктовый цикл','Product loop')}>{[tr('Сбор','Capture'),tr('Организация','Organize'),tr('Планирование','Plan'),tr('Фокус','Focus'),tr('Выполнение','Complete'),tr('Итоги','Review')].map((step,i)=><li key={step} className={'rounded-lg border border-border px-3 py-4 text-center text-sm font-semibold '+(i===3?'bg-[#2563eb] text-white':'bg-muted/50')}><span className="mb-1 block text-xs opacity-70">{String(i+1).padStart(2,'0')}</span>{step}</li>)}</ol>
    </Chapter>
    <Chapter number="03" label={tr('Сбор и организация','Capture & organize')} title={tr('Записать сейчас. Уточнить при необходимости.','Capture now. Organize when it matters.')}>
      <CaseMotion lang={lang} src={remyMotion} poster={remyPoster} duration="0:17" title={tr('Интерфейс в движении','The product in motion')} description={tr('Запись задачи, папка и приоритет, выбор следующего действия в Focus. Полный интерфейс с тестовыми данными.','Capture a task, assign its folder and priority, and send it to Focus. Full application interface with test data.')}/>
      <p className={body}>{tr('В Inbox достаточно названия задачи. Детали, дата, папка, приоритет и checklist раскрываются по необходимости. Progressive disclosure сохраняет расширенные возможности, не мешая быстрому действию. Голосовой интерфейс предлагает сценарий диктовки с редактируемым черновиком; доступность распознавания зависит от конфигурации.','Inbox starts with a task title. Details, dates, folders, priority and checklists appear when needed. Progressive disclosure keeps complexity available without blocking quick entry. The voice interface presents a dictation flow with an editable draft; recognition availability depends on configuration.')}</p>
      {duo(2,3)}<p className={caption}>{tr('Inbox на desktop и mobile: заполненное и пустое состояния.','Inbox on desktop and mobile: populated and empty states.')}</p>
      {phones([3,4,5])}
    </Chapter>
    <Chapter number="04" label={tr('Планирование и фокус','Planning & focus')} title={tr('От списка задач к следующему действию.','From a backlog to the next action.')}>
      <p className={body}>{tr('Plan My Day предлагает план с учётом энергии, приоритетов и, при включённом режиме, времени. Пользователь проверяет и подтверждает выбор. В Today одна текущая задача получает главный визуальный акцент; второстепенные действия не конкурируют с началом работы. Планировщик использует алгоритм, а не обязательно генеративный AI.','Plan My Day proposes a plan using energy, priorities and, when enabled, time constraints. The user reviews and confirms the selection. Today emphasizes one current task so secondary actions do not compete with starting work. The planner uses an algorithm, not necessarily generative AI.')}</p>
      {duo(0,1)}<p className={caption}>{tr('Один сценарий Focus в двух адаптивных интерфейсах.','The same Focus scenario across two responsive interfaces.')}</p>
      <div className={stage+' mt-7'}>{shot(6)}</div><p className={caption}>{content.galleryCaptions?.[6]}</p>
    </Chapter>
    <Chapter number="05" label={tr('Календарь, привычки и итоги','Calendar, habits & review')} title={tr('Связать намерения со временем. Сделать прогресс видимым.','Connect intentions with time. Make progress visible.')}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div><h3 className="text-xl font-semibold">{tr('Calendar — задачи и привычки','Calendar — tasks and habits')}</h3><p className={body+' mt-3'}>{tr('В календаре можно планировать задачи, создавать привычки и отмечать их выполнение за выбранный день. Для привычек доступно ежедневное расписание или выбранные дни недели. Пользователю не нужно переходить в отдельный инструмент для регулярных действий.','In Calendar, users can schedule tasks, create a habit, configure its schedule and mark it complete for a selected day. Habits can recur daily or on selected weekdays, without requiring a separate tool.')}</p></div>
        <div><h3 className="text-xl font-semibold">{tr('Review — итоги и история','Review — progress and history')}</h3><p className={body+' mt-3'}>{tr('В Review собраны завершённые дела и привычки. Для задач доступны история и график выполнения, а для каждой привычки видно количество выполненных и запланированных дней, процент при наличии данных и календарную детализацию по дням. Это обратная связь, а не оценка пользователя.','Review brings together completed tasks and habits. Tasks have a completion history and chart; each habit shows completed and scheduled days, a percentage when available, and a day-by-day calendar history. This is feedback, not a score of the user.')}</p></div>
      </div>
      {duo(7,8)}<p className={caption}>{tr('Review на web и Calendar на mobile. На снимках привычки не заведены; история привычек подтверждена реализацией, но заполненный экран пока не представлен. Числа относятся к демонстрируемому аккаунту.','Web Review and mobile Calendar. No habits have been set up in the captured account; habit history is supported by the implementation, but a populated screenshot is not shown. Counts refer to the captured account.')}</p>
    </Chapter>
    <Chapter number="06" label={tr('Дизайн-система','Design system')} title={tr('Единый визуальный язык вместо отдельных экранов.','A shared visual language, not isolated screens.')}>
      <p className={body}>{content.uiDetails}</p>
      <div className="mt-8 overflow-hidden rounded-[var(--radius-visual)] border border-border bg-card p-5 sm:p-9">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-semibold tracking-tight">Re:My · Foundations</h3><span className="text-xs text-muted-foreground">Ant Design · semantic tokens</span></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="overflow-hidden rounded-xl border border-border"><div className="flex h-32 items-end bg-[#2563eb] p-4 font-mono text-sm text-white">#2563EB</div><div className="p-4"><h4 className="font-semibold">Primary seed</h4><p className="mt-1 text-xs text-muted-foreground">colorPrimary</p></div></div>
          <div className="rounded-xl border border-border p-4"><div className="mb-4 text-6xl font-semibold tracking-tight">Aa</div><h4 className="font-semibold">System Sans Serif</h4><p className="mt-1 text-xs text-muted-foreground">14 px · base font size</p><p className="mt-2 text-xs text-muted-foreground">-apple-system / Segoe UI</p></div>
          <div className="rounded-xl border border-border p-4"><div className="my-5 flex h-[40px] items-center justify-center rounded-[8px] bg-[#2563eb] text-sm font-medium text-white">Primary action</div><h4 className="font-semibold">Control height</h4><p className="mt-1 text-xs text-muted-foreground">40 px · radius 8 px</p></div>
          <div className="rounded-xl border border-border p-4"><div className="mb-5 flex h-16 items-end gap-2">{[4,8,12,16,24,32].map(n=><div key={n} className="flex min-w-0 flex-col items-center gap-1"><span className="rounded-sm bg-[#2563eb]/30" style={{width:n,height:n}}/><span className="text-[10px]">{n}</span></div>)}</div><h4 className="font-semibold">Spacing</h4><p className="mt-1 text-xs text-muted-foreground">{tr('4 px — документированная шкала','4 px — documented scale')}</p></div>
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-border p-5"><h4 className="mb-4 text-lg font-semibold">{tr('Семантические роли','Semantic mappings')}</h4><dl className="divide-y divide-border text-sm">{[['Background','colorBgLayout'],['Surface','colorBgContainer'],['Text','colorText'],['Secondary text','colorTextSecondary'],['Border','colorBorderSecondary'],['Destructive','colorError']].map(([label,value])=><div key={label} className="flex flex-wrap justify-between gap-2 py-2"><dt>{label}</dt><dd className="font-mono text-xs text-muted-foreground">{value}</dd></div>)}</dl></div>
          <div className="rounded-xl border border-border p-5"><h4 className="mb-4 text-lg font-semibold">{tr('Светлая и тёмная темы','Light & dark themes')}</h4><div className="grid grid-cols-2 gap-3">{['Light','Dark'].map((theme,i)=><div key={theme} className={'rounded-lg border p-3 '+(i?'border-[#424242] bg-[#151515] text-[#f5f5f5]':'border-[#ddd] bg-white text-[#151515]')}><span className="text-xs font-medium">{theme}</span><div className={'my-3 rounded-lg border p-3 '+(i?'border-[#555]':'border-[#ddd]')}><span className="text-xs">Task title</span></div><div className="rounded-[8px] bg-[#2563eb] px-2 py-2 text-center text-xs text-white">Action</div></div>)}</div><p className="mt-4 text-xs text-muted-foreground">{tr('Схематическое объяснение ролей, не замер вычисляемой палитры.','Illustrative semantic roles, not a measured theme palette.')}</p></div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{tr('Источник: AntDesignProvider, ResponsiveLayout и документация дизайн-системы. Шкала отступов и рекомендации по touch targets — правила дизайна; полная палитра вычисляемых токенов не измерялась.','Source: AntDesignProvider, ResponsiveLayout and design-system documentation. Spacing and touch targets are design guidelines; derived theme values have not been measured.')}</p>
      </div>
      <p className={body+' mt-7'}>{tr('Компоненты в контексте: поля, кнопки, карточка текущей задачи, вторичные действия, навигация и нижняя панель голосового ввода. Одно основное действие, понятное состояние и адаптация без изменения смысла сценария.','Components in context: inputs, buttons, current-task card, secondary actions, navigation and the voice-capture sheet. One primary action, clear states and adaptation without changing the meaning of the flow.')}</p>
    </Chapter>
    <Chapter number="07" label={tr('Эволюция продукта','Product evolution')} title={tr('От первой версии к публичной бете.','From the first version to a public beta.')}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{timeline.map(([date,title,description])=><article key={date} className="border-t-2 border-[#2563eb] pt-4"><p className="font-mono text-xs text-muted-foreground">{date} 2026</p><h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div>
    </Chapter>
    <Chapter number="08" label={tr('Реализация и итерации','Implementation & iteration')} title={tr('Решения проверяются в работающем продукте.','Design decisions meet a working product.')}>
      <p className={body}>{tr('Собственное использование Re:My выявляет не только визуальные, но и функциональные проблемы. Сохранность данных, управление состояниями и доступность действий — часть UX, а не отдельная инженерная задача.','Using Re:My myself exposes visual and functional issues. Data preservation, state management and discoverability are part of UX, not separate engineering concerns.')}</p>
      <div className="mt-8 divide-y divide-border border-y border-border">{iterations.map(([title,problem,decision,first,last],i)=><article key={title} className="grid gap-4 py-7 sm:grid-cols-[3rem_minmax(0,1fr)]"><span className="text-sm font-semibold text-primary">{String(i+1).padStart(2,'0')}</span><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">{tr('Проблема:','Problem:')}</strong> {problem}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">{tr('Решение:','Decision:')}</strong> {decision}</p><p className="mt-3 flex flex-wrap gap-3 font-mono text-xs"><a className="underline underline-offset-4" href={'https://github.com/AntonyS88/remy-app/commit/'+first} target="_blank" rel="noopener noreferrer">{first}</a><a className="underline underline-offset-4" href={'https://github.com/AntonyS88/remy-app/commit/'+last} target="_blank" rel="noopener noreferrer">{last}</a></p></div></article>)}</div>
    </Chapter>
    <Chapter number="09" label={tr('Результат','Outcome')} title={tr('От личной потребности до работающего продукта.','From a personal need to a working product.')}>
      <div className="rounded-[var(--radius-visual)] bg-[#101c32] p-6 text-white sm:p-10"><p className="max-w-4xl text-lg leading-relaxed text-[#e4ecff] sm:text-xl">{content.outcome}</p><div className="mt-6 grid gap-6 sm:grid-cols-2">{content.outcomeDetails?.map(item=><article key={item.title}><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#c2d2f1]">{item.description}</p></article>)}</div><a className="mt-7 inline-flex rounded-full bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300" href="https://remy-focus-task-app.onrender.com/" target="_blank" rel="noopener noreferrer">{tr('Открыть Re:My','Open Re:My')} ↗</a></div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{tr('Материалы основаны на реальных экранах продукта. В снимках обрезаны внешние поля, личные и технические названия задач заменены нейтральными английскими примерами. Рамки устройств — презентационные мокапы web/PWA, а не свидетельство нативного iOS-приложения.','Visuals are based on real product screens. Outer borders were cropped and personal and technical task names were replaced with neutral English examples. Device frames are presentation mockups of the web/PWA experience, not evidence of a native iOS app.')}</p>
      <ul className="mt-6 flex flex-wrap gap-2">{content.tools.map(tool=><li key={tool} className="rounded-full border border-border px-3 py-2 text-xs font-medium">{tool}</li>)}</ul>
    </Chapter>
  </>;
}
