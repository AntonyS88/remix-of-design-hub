import type { ReactNode } from 'react';
import type { CaseContent } from '@/config/cases';
import { igamingSizes } from '@/config/igaming-case';
import motionVideo from '@/assets/igaming/game-search-ui-motion.mp4';
import motionPoster from '@/assets/igaming/cover.webp';

type Lang = 'ru' | 'en';
const body = 'max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg';
const stage = 'mt-7 flex flex-wrap items-start justify-center gap-5 overflow-hidden rounded-[var(--radius-visual)] border border-[#34304b] bg-[#141625] p-5 sm:gap-8 sm:p-9 lg:p-12 [background-image:radial-gradient(ellipse_at_50%_70%,#33245f_0%,#211b36_43%,#131622_80%)]';
function Chapter({number,label,title,children}:{number:string;label:string;title:string;children:ReactNode}) {
  return <section className="border-t border-border/70 py-12 sm:py-20"><div className="mb-8 max-w-4xl"><p className="eyebrow mb-4">{number} / {label}</p><h2 className="text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.045em]">{title}</h2></div>{children}</section>;
}
export function IgamingCaseSections({lang,content,onOpen}:{lang:Lang;content:CaseContent;onOpen:(index:number)=>void}) {
  const tr=(r:string,e:string)=>lang==='ru'?r:e;
  const shot=(i:number,phone=false) => {
    const [w,h]=igamingSizes[i];
    const caption=content.galleryCaptions?.[i] ?? '';
    return <figure key={i} className={phone?'w-[calc(50%-0.625rem)] max-w-[255px] min-w-0 sm:w-[calc(33.333%-1.5rem)]':'mt-7 min-w-0'}>
      <button type="button" data-igaming-image={i} aria-label={caption} onClick={()=>onOpen(i)} className={phone?'mx-auto block w-full overflow-hidden rounded-[1.3rem] border border-[#a3a3b1] bg-gradient-to-br from-[#888896] via-[#353643] to-[#666779] p-[4px] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:rounded-[1.8rem] sm:p-[6px]':'block w-full overflow-hidden rounded-[var(--radius-visual)] border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'}>
        <img src={content.gallery[i]} width={w} height={h} alt={caption} loading="lazy" decoding="async" className={phone?'block w-full h-auto rounded-[1rem] sm:rounded-[1.4rem]':'block w-full h-auto object-contain'}/>
      </button>
      <figcaption className={phone?'mt-3 text-center text-xs leading-relaxed text-[#c8c9d6] sm:text-sm':'mt-3 text-sm leading-relaxed text-muted-foreground'}>{caption}</figcaption>
    </figure>
  };
  const points=(items:Array<[string,string]>,compact=false)=><div className={compact?"mt-8 grid gap-6":"mt-8 grid gap-6 sm:grid-cols-3"}>{items.map(([title,description])=><article key={title} className="border-t border-border/70 pt-4"><h3 className="text-lg font-semibold tracking-tight">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p></article>)}</div>;
  const groups=[
    {title:tr('Вход в поиск и возврат к знакомому','Entry and returning to familiar content'),copy:tr('Видимое поле в лобби. До ввода запроса пользователь видит популярные разделы; при наличии истории — недавние запросы и игры.','A visible lobby field. Before typing, a new user sees popular sections; returning users see recent searches and games.'),indices:[0,1,2]},
    {title:tr('Поиск по намерению','Search by intent'),copy:tr('Частичный ввод, подсказки и точные совпадения — отдельные состояния. Поиск учитывает названия, провайдеров, категории и механики.','Partial input, autocomplete and exact matches are distinct states. Search accounts for titles, providers, categories and mechanics.'),indices:[3,4,5]},
    {title:tr('Фильтры под разные запросы','Filters for different queries'),copy:tr('Категория и провайдер доступны отдельными быстрыми маршрутами. Расширенные фильтры объединяют тип, провайдера и механику.','Category and provider have separate quick paths. Advanced filters combine type, provider and mechanic.'),indices:[6,7,8]},
    {title:tr('Управление выдачей','Managing search results'),copy:tr('Активные условия видны в выдаче. Сортировка меняет порядок без повторного ввода запроса.','Applied criteria remain visible. Sorting changes order without re-entering a query.'),indices:[9,10,11]},
    {title:tr('Восстановление после ошибки','Recovering from errors'),copy:tr('При вероятной опечатке предлагается исправление; при отсутствии совпадений доступен сброс запроса.','A likely typo gets a suggested correction; a no-match state provides a query reset.'),indices:[12,13]},
    {title:tr('Выбор действия с игрой','Choosing a game action'),copy:tr('Проработаны отдельная страница и компактный контекстный вариант. Play и Demo разделены; избранное явно обозначено.','A separate detail page and compact contextual variant are designed. Play and Demo are separate, and favorites are clearly labeled.'),indices:[14,15]},
  ];
  return <>
    <Chapter number="01" label={tr('Контекст','Context')} title={tr('Поиск в большом каталоге','Finding a game in a large catalog')}>
      <p className={body}>{content.problem}</p>
      <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-8">{[['5 000+',tr('игр в каталоге','games in the catalog')],['80+',tr('провайдеров','providers')],['40%',tr('сессий без запуска','sessions without a launch')]].map(([n,label])=><div key={n} className="border-t border-border pt-4"><p className="text-[clamp(1.6rem,4.2vw,3.8rem)] font-semibold tracking-tight text-primary">{n}</p><p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{label}</p></div>)}</div>
      <p className="mt-4 text-sm text-muted-foreground">{tr('Цифры из исходного задания, не результаты работы и не независимо проверенные производственные данные.','Figures from the supplied exercise, not outcomes of my work or independently verified production data.')}</p>
      <p className={body+' mt-8'}>{content.role}</p>
      <p className={body+' mt-5'}>{tr('Решение: один вход в поиск, уточнение по категории и провайдеру, подсказки и выход из пустой выдачи. Ниже — демонстрация готового дизайна, а не работающего сервиса.','The design replaces a basic search field with one entry point, category and provider refinement, suggestions, and recovery from empty results. The preview shows the finished design, not a live service.')}</p>
      <figure className="mt-8 sm:mt-12">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="eyebrow mb-2">{tr('Демонстрация','Motion preview')}</p>
            <h3 className="text-2xl font-semibold tracking-tight">{tr('Интерфейс в движении','The interface in motion')}</h3>
          </div>
          <span className="text-xs text-muted-foreground">0:24 · 1080p</span>
        </div>
        <video data-igaming-motion controls playsInline preload="none" poster={motionPoster} aria-label={tr('Анимация интерфейса поиска игр','Game search interface motion preview')} className="block aspect-video w-full rounded-[var(--radius-visual)] border border-[#34304b] bg-[#141625]">
          <source src={motionVideo} type="video/mp4"/>
          {tr('Ваш браузер не поддерживает видео.','Your browser does not support video playback.')}
        </video>
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-sm leading-relaxed text-muted-foreground">
          <span>{tr('Поиск, подсказки, фильтрация, сортировка и восстановление после ошибки. Анимация подготовлена из финальных экранов.','Search, suggestions, filtering, sorting and error recovery. Motion study based on the final design screens.')}</span>
          <a href={motionVideo} target="_blank" rel="noopener noreferrer" className="shrink-0 underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{tr('Открыть видео','Open video')}</a>
        </figcaption>
      </figure>
    </Chapter>
    <Chapter number="02" label={tr('Исследование','Research')} title={tr('Что показал анализ и как это повлияло на дизайн','How research informed the design')}>
      <p className={body}>{tr('Я разобрал условия задания, сравнил поисковые интерфейсы конкурентов (Jetton, Ace.game, Twin) и изучил опубликованный юзабилити-тест Paddy Power / Betfair. Отделил наблюдения, гипотезы и вопросы для проверки.','I broke down the brief, compared search interfaces (Jetton, Ace.game, Twin), and reviewed a published Paddy Power / Betfair usability study. I kept observations, hypotheses and questions for validation separate.')}</p>
      {shot(16)}
      {points([[tr('Заметный вход','Visible entry'),tr('Во внешнем тесте 5 из 5 участников выбрали верхнее поле. Поэтому оставил вход в поиск заметным в лобби. Эффект нового решения ещё нужно проверить.','In the external study, all five participants chose the top field. I kept the search entry visible in the lobby; the new design still needs validation.')],[tr('Разные намерения','Different intents'),tr('В брифе поиск по названию был лишь одним из сценариев. Поэтому добавил категории, провайдеров и уточняющие фильтры.','The brief described more than title search. I added categories, providers and filters to support those other intents.')],[tr('История и восстановление','History and recovery'),tr('Повторный запрос и открытие знакомой игры — разные задачи. Поэтому разделил историю запросов и недавно открытые игры.','Repeating a query and revisiting a known game are different tasks. I separated recent searches from recently opened games.')]])}
      {shot(17)}
      <p className="mt-4 text-sm text-muted-foreground">{tr('Вторичный анализ внешнего исследования 2019 года, не собственные интервью или пользовательские тесты. Наблюдения по конкурентам основаны на доступных скриншотах.','Secondary analysis of an external 2019 study, not my own interviews or user tests. Competitor observations are based on available screenshots.')}</p>
    </Chapter>
    <Chapter number="03" label={tr('Сценарии','User flow')} title={tr('Одна точка входа. Несколько способов поиска.','One entry point. Multiple ways to search.')}>
      <p className={body}>{tr('Единый путь: открыть поиск, выбрать сценарий с историей или без неё, ввести запрос либо уточнить условия. Если совпадений нет — предложить корректировку или возврат к фильтрам.','A single flow: open search, enter a new or returning-user state, type a query or narrow criteria. If no match exists, offer a correction or a return to filters.')}</p>
      <div className="mx-auto max-w-[920px]">{shot(18)}</div>{shot(19)}
    </Chapter>
    <Chapter number="04" label={tr('Финальный дизайн','Final design')} title={tr('Шесть ключевых сценариев поиска','Six key search scenarios')}>
      {groups.map((g,i)=><section key={g.indices[0]} className={i?'mt-12 sm:mt-16':''}><p className="eyebrow mb-2">{String.fromCharCode(65+i)} / {tr('Сценарий','Scenario')}</p><h3 className="mb-3 text-2xl font-semibold tracking-tight">{g.title}</h3><p className={body}>{g.copy}</p><div className={stage}>{g.indices.map(j=>shot(j,true))}</div></section>)}
    </Chapter>
    <Chapter number="05" label={tr('Система','Design system')} title={tr('Компоненты вместо разрозненных экранов','Components rather than disconnected screens')}>
      <p className={body}>{content.uiDetails}</p>{shot(20)}
      <div className="mt-8 grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,430px)] sm:items-start"><div>{points([[tr('Состояния','States'),tr('Default, focus, hover, selected, disabled, loading и error описывают поведение элементов.','Default, focus, hover, selected, disabled, loading and error specify component behavior.')],[tr('Единый визуальный язык','Consistent visual language'),tr('Тёмные поверхности, иерархия текста и единый акцент выбранных условий.','Dark surfaces, typographic hierarchy and a consistent accent for selected criteria.')],[tr('Повторное использование','Reusability'),tr('Семантические роли цветов и варианты компонентов поддерживают единообразие интерфейса.','Semantic color roles and variants support interface consistency.')]],true)}</div><div>{shot(21)}</div></div>
    </Chapter>
    <Chapter number="06" label={tr('Результат','Outcome')} title={tr('Что готово и как проверить эффект','What is complete and how to validate it')}>
      <p className={body}>{content.outcome}</p>
      <p className={body+' mt-4'}>{tr('Основная метрика из задачи для проверки после внедрения: доля поисковых сессий, завершившихся запуском игры. Это цель измерения, не достигнутый результат.','Primary metric to validate after implementation: the share of search sessions that end in a game launch. This is a proposed measurement, not an achieved result.')}</p>
      {points([[tr('Выполнение задачи','Task completion'),tr('Проверить в прототипе: находят ли участники нужный объект и понимают ли доступные действия?','Test the prototype: can participants find the intended item and understand the available actions?')],[tr('Качество поиска','Search quality'),tr('После внедрения измерить пустую выдачу, повторные попытки, время до релевантного результата и ошибки.','After implementation, measure no-result rate, repeated searches, time to a relevant result and errors.')],[tr('Следующие шаги','Next steps'),tr('Проверить сценарии на прототипе, согласовать алгоритм поиска с разработчиками.','Validate the scenarios in a prototype and agree on search logic with engineers.')]])}
    </Chapter>
  </>;
}
