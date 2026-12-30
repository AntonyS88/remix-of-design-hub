// A short reading layer for recruiters. Status and evidence are explicit;
// these statements describe deliverables, not unmeasured business impact.
type Brief = [problem: string, contribution: string, result: string];
export const caseBriefs: Record<string, { ru: Brief; en: Brief }> = {
  remy: {
    ru: ['Записать задачу проще, чем решить, что делать дальше.', 'Разделил сбор, планирование и фокус; отвечаю за концепцию, UX/UI, дизайн-систему и выпуск.', 'Работающий продукт: Inbox → Plan → Focus → Review. Первые пользователи отмечают удобство.'],
    en: ['Capturing a task is easier than deciding what to do next.', 'Separated capture, planning and focus; own the concept, UX/UI, design system and release.', 'Live product: Inbox → Plan → Focus → Review. Early users report that it is easy to use.'],
  },
  workenglish: {
    ru: ['Специалист знает правила, но не всегда готов к разговору на работе.', 'От концепции и UX/UI до выпуска: учебный цикл по профессии, объяснение ошибок и повторение.', 'Работающий продукт с уроками по профессиям. Первые пользователи проходят уроки и отмечают удобство.'],
    en: ['Professionals may know the rules but struggle in workplace conversations.', 'From concept and UX/UI to release: profession-specific learning, error feedback and review.', 'Live product with profession-specific lessons. Early learners complete lessons and report that it is easy to use.'],
  },
  'igaming-game-search': {
    ru: ['5 000+ игр, 80+ провайдеров и 40% сессий без запуска — данные исходного задания.', 'Разобрал конкурентов и опубликованное UX-исследование; спроектировал поиск, фильтры и восстановление после ошибки.', 'Спроектирован сквозной путь от поиска до выбора игры, включая фильтры и отсутствие результатов.'],
    en: ['5,000+ games, 80+ providers and 40% of sessions without a launch — figures from the brief.', 'Reviewed competitors and a published UX study; designed search, filters and error recovery.', 'Designed an end-to-end journey from search to game selection, including filters and no-result states.'],
  },
  nvc: {
    ru: ['Как объяснить бизнесу ценность корпоративных AI-решений, а не только технологию?', 'Сравнил 6 конкурентов по 10 критериям и 10 областей применения; сформировал структуру и дизайн.', 'Готова структура B2B-предложения: две итерации, три адаптивных макета и библиотека компонентов.'],
    en: ['How can enterprise AI communicate business value rather than technology alone?', 'Compared 6 competitors across 10 criteria and mapped 10 application areas; designed the structure and interface.', 'A complete B2B offering design: two iterations, three responsive layouts and a component library.'],
  },
  'mobile-app-concept': {
    ru: ['Создание короткого ролика требует множества ручных решений.', 'Спроектировал агентный сценарий: готовый вариант → уточнение → подтверждение.', 'Цельный мобильный сценарий: AI готовит ролик, пользователь уточняет и подтверждает результат.'],
    en: ['Creating a short video requires many manual decisions.', 'Designed an agentic flow: suggested draft → refinement → confirmation.', 'A complete mobile flow: AI prepares the draft, and users refine and approve the result.'],
  },
  'forex-trading-simulator': {
    ru: ['Перегруженный интерфейс затруднял учебный сценарий симулятора.', 'Провёл UX-аудит, сформулировал JTBD и пересобрал навигацию и основные сценарии.', 'Интерактивный прототип с единым сценарием учебной торговли и переиспользуемая UI-система.'],
    en: ['A crowded interface made the simulator’s learning journey difficult.', 'Audited the UX, defined JTBD and redesigned navigation and core journeys.', 'An interactive prototype for a coherent simulated trading journey and a reusable UI system.'],
  },
};
