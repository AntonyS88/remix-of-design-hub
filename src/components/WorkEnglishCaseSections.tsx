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
    [tr("Персональная программа по профессии","Personalized professional learning"),tr("Подбор программы по уровню и профессии, проверка готовности и работа над сложными ситуациями.","Learning routes by level and profession, readiness checks and practice of challenging situations.")],
    [tr('Обратная связь вместо одного балла','Explanations instead of a single score'),tr('Добавил объяснения конкретных ошибок и допустимые варианты. Самостоятельный ответ сравнивается с образцом только после попытки: правильный выбор ещё не означает умение сказать самому.','Added error-specific explanations and accepted alternatives. Learners compare independent responses with a sample only after trying: a correct choice does not necessarily mean they can say it themselves.')],
    [tr('Фокус на следующем действии','Focus on the next action'),tr('Вынес подробную статистику в «Прогресс», чтобы она не конкурировала с продолжением программы. Короткая практика и повторение остаются вторичными действиями.','Moved detailed statistics into Progress to avoid competing with the learning route. Short practice and review remain available as secondary actions.')]
  ];
  return <>
    <Chapter number="01" label={tr('Главный сценарий','Core experience')} title={tr('Один урок — одна рабочая ситуация','One lesson, one workplace situation')}>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16">
        <div>
          <p className={body}>{tr('Не только узнать правильный ответ, но и научиться самостоятельно реагировать в рабочем диалоге.','Go beyond recognizing the right answer and learn to respond independently in a workplace conversation.')}</p>
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {[
              [tr('Понять ситуацию','Understand the situation'),tr('Услышать реплику и определить, что от тебя хотят.','Listen to a statement and identify what is being asked.')],
              [tr('Ответить и разобраться','Respond and understand'),tr('Выбрать или сформулировать ответ, получить объяснение ошибки.','Choose or formulate a response and get an explanation of the error.')],
              [tr('Перенести навык','Transfer the skill'),tr('Сформулировать собственную реплику и сравнить её с образцом; вернуться к полезным фразам позже.','Formulate a response and compare it with a sample; revisit useful phrases later.')]
            ].map(([title,description],i)=><li key={title} className="grid grid-cols-[2rem_1fr] gap-3 py-4"><span className="text-sm font-semibold text-primary">{String(i+1).padStart(2,'0')}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p></div></li>)}
          </ol>
        </div>
        <div>
      <CaseMotion lang={lang} src={weenMotion} poster={weenPoster} duration="0:20" vertical title={tr('Учебный сценарий в движении','Learning in motion')} description={tr('Один рабочий урок: аудирование, ответ, объяснение ошибки и самостоятельная реплика. Затем фразы, материалы и прогресс.','One workplace lesson: listening, answering, feedback and an independent response. Then phrases, materials and progress.')}/>
        </div>
      </div>
    </Chapter>
    <Chapter number="02" label={tr('Первый вход','First entry')} title={tr("Рабочий английский под задачи профессии.","Workplace English tailored to the profession.")}>
      <p className={body}>{tr("При первом входе пользователь указывает уровень, время и профессию. Диагностика помогает подобрать рабочую программу, а базовые задания при необходимости закрывают пробелы.","On first entry, learners select their level, available time and profession. A placement check helps select the workplace route, with foundational exercises available when needed.")}</p>
      {phones(13,12)}
      <ol aria-label={tr('Учебный цикл','Learning loop')} className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">{[tr('Диагностика','Diagnose'),tr('Обучение','Learn'),tr('Практика','Practice'),tr('Анализ','Analyze'),tr('Запоминание','Remember'),tr('Повторение','Repeat')].map((v,i)=><li key={v} className={'rounded-lg border border-border px-3 py-4 text-center text-sm font-semibold '+(i===2?'bg-[#4f46e5] text-white':'bg-muted/50')}><span className="mb-1 block text-xs opacity-70">0{i+1}</span>{v}</li>)}</ol>
      <p className={body+' mt-5'}>{tr('Диагностика помогает выбрать стартовый маршрут, а не выдаёт сертификат уровня.','The check helps choose a starting route; it is not a proficiency certificate.')}</p>
    </Chapter>
    <Chapter number="03" label={tr('Ежедневная практика','Daily practice')} title={tr('Понятное следующее действие.','A clear next action.')}>
      <p className={body}>{tr('На экране «Сегодня» приоритет — продолжить программу. Короткий спринт и повторение доступны рядом, а подробные результаты вынесены в «Прогресс». Задача такого решения — сократить путь до следующего урока.','Today prioritizes continuing the learning route. A short Sprint and review remain nearby; detailed results live in Progress. The aim is to shorten the path to the next lesson.')}</p>
      {pair(1,11)}
      {pair(3,4)}
    </Chapter>
    <Chapter number="04" label={tr('Профессиональные сценарии','Workplace scenarios')} title={tr('Английский в ситуациях, с которыми сталкиваешься на работе.','English for situations you encounter at work.')}>
      <p className={body}>{tr("Основная ценность — практика английского в реальных рабочих ситуациях: собеседования, звонки, письма, уточнение задач и обслуживание клиентов. Отрасли: от логистики, гостиниц и торговли до IT и digital. В уроках — аудирование, объяснения ошибок и самостоятельные ответы.","The core value is practicing realistic workplace situations: interviews, calls, messages, task clarification and customer service. Industries range from logistics, hospitality and retail to IT and digital. Lessons include listening, error explanations and independent responses.")}</p>
      {phones(14,15)}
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
      <div className="rounded-[var(--radius-visual)] bg-[#eef0f9] p-6 text-[#0f172a] sm:p-10"><p className="max-w-4xl text-lg leading-relaxed sm:text-xl">{content.outcome}</p><p className="mt-5 text-sm leading-relaxed text-[#475569]">{tr('Следующий этап — проверить учебный эффект. Функциональность реализована, но рост уровня английского на внешней выборке ещё не измерен.','Next: validate learning outcomes. The functionality is implemented, but improvement in English proficiency has not yet been measured with external learners.')}</p><a className="mt-7 inline-flex rounded-full bg-[#4f46e5] px-5 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4338ca]" href="https://workenglish.workenglish.workers.dev/" target="_blank" rel="noopener noreferrer">{tr('Открыть We:En','Open We:En')} ↗</a></div>
      <section className="mt-8 border-t border-border/70 pt-6">
        <h3 className="text-lg font-semibold">{tr('Как измерить учебный эффект','How to measure learning outcomes')}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">{tr('Пилот с пятью внешними учениками: короткая рабочая ситуация до урока, затем новая аналогичная ситуация на следующий день без подсказок. Оценить понимание запроса, уместность самостоятельного ответа и сохранение полезных фраз. Это план исследования, а не результат проведённого эксперимента.','A pilot with five external learners: a short workplace situation before the lesson, then a new comparable scenario the next day without hints. Assess comprehension, appropriateness of independent responses and retention of useful phrases. This is a study plan, not results from a completed experiment.')}</p>
      </section>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{tr('Экраны действующей версии от 27 декабря 2026 года в отдельном гостевом профиле. Показатели на экранах демонстрируют интерфейс, а не измеренный эффект обучения.','Screens from the live version on 27 December 2026, captured in a separate guest profile. On-screen figures demonstrate the interface, not measured learning impact.')}</p>
      <ul className="mt-6 flex flex-wrap gap-2">{content.tools.map(t=><li key={t} className="rounded-full border border-border px-3 py-2 text-xs font-medium">{t}</li>)}</ul>
    </Chapter>
  </>;
}
