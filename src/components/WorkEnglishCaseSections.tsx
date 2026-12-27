import { CaseMotion } from '@/components/CaseMotion';
import weenMotion from '@/assets/workenglish-v2/ween-mobile.mp4';
import weenPoster from '@/assets/workenglish-v2/ween-motion-poster.jpg';
import type { ReactNode } from 'react';
import type { CaseContent } from '@/config/cases';

const body = 'max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg';
const stage = 'mt-7 overflow-hidden rounded-[var(--radius-visual)] bg-[#10111d] p-5 sm:p-9 lg:p-12 [background-image:radial-gradient(ellipse_at_76%_55%,#43386f_0%,#232138_48%,#10111d_85%)]';
function Chapter({ number, label, title, children }: { number: string; label: string; title: string; children: ReactNode }) {
  return <section className="border-t border-border/70 py-12 sm:py-20"><div className="mb-8 max-w-4xl"><p className="eyebrow mb-4">{number} / {label}</p><h2 className="text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.045em]">{title}</h2></div>{children}</section>;
}
export function WorkEnglishCaseSections({lang,content,onOpen}:{lang:'ru'|'en';content:CaseContent;onOpen:(index:number)=>void}) {
  const tr=(r:string,e:string)=>lang==='ru'?r:e;
  const shot=(i:number,phone=false)=><figure className="min-w-0"><button type="button" data-we-image={i} onClick={()=>onOpen(i)} aria-label={content.galleryCaptions?.[i]} className={phone?'mx-auto block w-full max-w-[290px] overflow-hidden rounded-[2rem] border border-[#77758c] bg-gradient-to-br from-[#555568] via-[#222430] to-[#454559] p-[5px] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f46e5]':'block w-full overflow-hidden rounded-xl border border-[#65637a] bg-[#20232f] p-1 shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f46e5]'}>{!phone&&<span aria-hidden="true" className="flex h-6 items-center gap-1 px-2 text-[#b9b7ce]"><span className="h-1.5 w-1.5 rounded-full bg-current"/><span className="h-1.5 w-1.5 rounded-full bg-current opacity-60"/><span className="h-1.5 w-1.5 rounded-full bg-current opacity-40"/><span className="mx-auto text-[10px]">We:En</span></span>}<img src={content.gallery[i]} alt={content.galleryCaptions?.[i]??''} loading="lazy" decoding="async" width={phone?390:1440} height={phone?844:900} className={phone?'block h-auto w-full rounded-[1.65rem]':'block h-auto w-full rounded-md'}/></button><figcaption className="mt-4 text-sm leading-relaxed text-[#c5c4d6]">{content.galleryCaptions?.[i]}</figcaption></figure>;
  const pair=(desktop:number,mobile:number)=><div className={stage+' grid items-center gap-7 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]'}>{shot(desktop)}{shot(mobile,true)}</div>;
  const phones=(left:number,right:number)=><div className={stage+' grid items-start gap-8 sm:grid-cols-2'}>{shot(left,true)}{shot(right,true)}</div>;
  const iterations=[
    [tr('Путь обучения по уровню','Level-based learning paths'),tr('Разделил старт с нуля и диагностику для продолжающих. Добавил программы для жизни и работы, выбор отрасли и готовность к следующему уровню.','Separated absolute beginners from placement checks for returning learners. Added everyday and workplace routes, profession selection and level readiness checks.')],
    [tr('Обратная связь вместо одного балла','Explanations instead of a single score'),tr('Добавил объяснения конкретных ошибок, допустимые варианты ответов и самостоятельные задания с образцом после попытки.','Added error-specific explanations, accepted answer variants and independent tasks with a sample after the attempt.')],
    [tr('Фокус на следующем действии','Focus on the next action'),tr('Вынес статистику из главного блока на экран прогресса. На экране «Сегодня» оставил программу, короткую практику и повторение.','Moved statistics out of the main learning area into Progress. Today focuses on the learning route, short practice and review.')]
  ];
  return <>
    <Chapter number="01" label={tr('О проекте','Overview')} title={tr('От знания правил к реальному общению.','From knowing rules to real communication.')}>
      <p className={body}>{content.problem}</p>
      <dl className="my-9 grid grid-cols-2 gap-6 lg:grid-cols-4">{[[tr('Моя роль','My role'),'Product Designer · AI Product Builder'],[tr('Аудитория','Audience'),tr('Взрослые · с нуля до B2','Adults · beginner to B2')],[tr('Платформа','Platform'),'Web / PWA'],[tr('Формат','Type'),tr('Собственный продукт','Independent product')]].map(([k,v])=><div key={k} className="border-t-2 border-[#4f46e5] pt-4"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="mt-2 font-semibold">{v}</dd></div>)}</dl>
      <p className={body}>{content.role}</p>
    </Chapter>
    <Chapter number="02" label={tr('Первый вход','First entry')} title={tr('Своя программа для каждого уровня.','A learning route for every level.')}>
      <p className={body}>{tr('На лендинге пользователь видит пользу и доступные программы. После входа выбирает язык, уровень, время и профессию. Начинающие с нуля переходят к первым урокам без теста; остальные могут пройти короткую диагностику.','The landing page explains the benefits and available programs. After entering, learners choose a support language, level, time and profession. Absolute beginners start without a placement test; other learners can take a short check.')}</p>
      {phones(12,13)}
      <ol aria-label={tr('Учебный цикл','Learning loop')} className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">{[tr('Диагностика','Diagnose'),tr('Обучение','Learn'),tr('Практика','Practice'),tr('Анализ','Analyze'),tr('Запоминание','Remember'),tr('Повторение','Repeat')].map((v,i)=><li key={v} className={'rounded-lg border border-border px-3 py-4 text-center text-sm font-semibold '+(i===2?'bg-[#4f46e5] text-white':'bg-muted/50')}><span className="mb-1 block text-xs opacity-70">0{i+1}</span>{v}</li>)}</ol>
      <p className={body+' mt-5'}>{tr('Диагностика помогает выбрать стартовый маршрут, а не выдаёт сертификат уровня.','The check helps choose a starting route; it is not a proficiency certificate.')}</p>
    </Chapter>
    <Chapter number="03" label={tr('Ежедневная практика','Daily practice')} title={tr('Понятное следующее действие.','A clear next action.')}>
      <p className={body}>{tr('Экран «Сегодня» предлагает продолжить свою программу или провести короткий спринт. Повторение фраз и ошибок находится рядом, а подробные результаты вынесены в «Прогресс».','Today offers the next step in the learner’s program or a short Sprint. Phrase and error review are nearby; detailed results live in Progress.')}</p>
      {pair(1,11)}
      {pair(3,4)}
    </Chapter>
    <Chapter number="04" label={tr('Профессиональные сценарии','Workplace scenarios')} title={tr('Английский в ситуациях, с которыми сталкиваешься на работе.','English for situations you encounter at work.')}>
      <p className={body}>{tr('Помимо 60 уроков с нуля и бытовых тем, есть рабочая программа A2–B2 и отраслевые задания: гостиницы, рестораны, логистика, торговля, ремонт, IT и digital. Уроки включают аудирование, объяснения ошибок и самостоятельные ответы.','Alongside 60 beginner lessons and everyday topics, there is an A2–B2 workplace course and industry-specific practice: hospitality, restaurants, logistics, retail, trades, IT and digital. Lessons include listening, explanations and independent responses.')}</p>
      {phones(14,15)}
      <CaseMotion lang={lang} src={weenMotion} poster={weenPoster} duration="0:20" vertical title={tr('Учебный сценарий в движении','Learning in motion')} description={tr('Один рабочий урок: аудирование, ответ, объяснение ошибки и самостоятельная реплика. Затем фразы, материалы и прогресс.','One workplace lesson: listening, answering, feedback and an independent response. Then phrases, materials and progress.')}/>
      <p className={body+' mt-5'}>{tr('Устные задания дают возможность сформулировать реплику и сравнить её с образцом. Автоматическую оценку произношения не заявляю.','Speaking tasks let learners formulate a response and compare it with a sample. Automatic pronunciation scoring is not claimed.')}</p>
    </Chapter>
    <Chapter number="05" label={tr('Закрепление','Reinforcement')} title={tr('Не просто пройти урок, а вернуться к изученному.','Revisit what you learned, beyond a single lesson.')}>
      <p className={body}>{tr('Личный словарь помогает сохранять и повторять выражения, а тематические материалы дают дополнительные ситуации для чтения, аудирования и самостоятельного ответа.','The personal phrase library supports saving and reviewing expressions. Thematic materials provide additional contexts for reading, listening and independent responses.')}</p>
      {pair(5,6)}{pair(7,8)}
      <p className={body+' mt-6'}>{tr('Прогресс показывает пройденные уроки, цели и результаты заданий. Следующий уровень предлагается через проверку готовности, а не автоматически по баллам.','Progress shows completed lessons, goals and exercise results. A readiness check, rather than points alone, guides progression to the next level.')}</p>
      {pair(9,10)}
    </Chapter>
    <Chapter number="06" label={tr('Дизайн-система','Design system')} title={tr('Один продукт для телефона и веба.','One product for mobile and web.')}>
      <p className={body}>{content.uiDetails} {tr('Поддерживаются русский, английский, сербский и черногорский языки интерфейса; учебные ответы остаются на английском.','The interface supports Russian, English, Serbian and Montenegrin; learning responses remain in English.')}</p>
      {pair(0,2)}
      <div className="mt-8 divide-y divide-border border-y border-border">{iterations.map(([t,d],i)=><article key={t} className="grid gap-4 py-7 sm:grid-cols-[3rem_minmax(0,1fr)]"><span className="text-sm font-semibold text-[#4f46e5]">0{i+1}</span><div><h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p></div></article>)}</div>
    </Chapter>
    <Chapter number="07" label={tr('Результат','Outcome')} title={tr('От личной задачи до работающего продукта.','From a personal challenge to a working product.')}>
      <div className="rounded-[var(--radius-visual)] bg-[#eef0f9] p-6 text-[#0f172a] sm:p-10"><p className="max-w-4xl text-lg leading-relaxed sm:text-xl">{content.outcome}</p><p className="mt-5 text-sm leading-relaxed text-[#475569]">{tr('Дальше: проверить, как учащиеся справляются с новыми ситуациями без подсказок, расширить профессиональные уроки и улучшить разговорную обратную связь.','Next: validate independent transfer to new situations, expand profession-specific lessons and improve conversation feedback.')}</p><a className="mt-7 inline-flex rounded-full bg-[#4f46e5] px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4338ca]" href="https://workenglish.workenglish.workers.dev/" target="_blank" rel="noopener noreferrer">{tr('Открыть We:En','Open We:En')} ↗</a></div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{tr('Экраны действующей версии от 27 декабря 2026 года в отдельном гостевом профиле. Показатели на экранах демонстрируют интерфейс, а не измеренный эффект обучения.','Screens from the live version on 27 December 2026, captured in a separate guest profile. On-screen figures demonstrate the interface, not measured learning impact.')}</p>
      <ul className="mt-6 flex flex-wrap gap-2">{content.tools.map(t=><li key={t} className="rounded-full border border-border px-3 py-2 text-xs font-medium">{t}</li>)}</ul>
    </Chapter>
  </>;
}
