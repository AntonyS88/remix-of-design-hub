export const workEnglishCopy = {
  "ru": {
    "title": "WorkEnglish — английский, который нужен в работе",
    "summary": "Собственный образовательный продукт для практики рабочего английского, запоминания фраз и работы над повторяющимися ошибками.",
    "problem": "Я начал WorkEnglish с собственной проблемы: можно понимать английский и знать грамматику, но теряться, когда нужно объяснить решение, ответить на вопрос на собеседовании или обсудить задачу с коллегой. Гипотеза продукта — сделать короткую практику релевантной реальным рабочим ситуациям и использовать ошибки как сигналы для следующих занятий.",
    "role": "Я отвечаю за продуктовую стратегию, учебную модель, приоритеты MVP, информационную архитектуру, UX/UI и дизайн-систему. С помощью AI coding agents реализую и проверяю решения, сохраняя контроль над логикой обучения и качеством обратной связи.",
    "process": [
      "Определение аудитории: специалисты, которым нужен английский для работы",
      "Diagnose → Learn → Practice → Analyze → Remember → Repeat",
      "Проектирование короткой ежедневной практики и последовательных заданий",
      "Сохранение состояния активного занятия",
      "Обратная связь с учётом надёжности оценки",
      "Развитие контента, адаптивного интерфейса и дизайн-системы"
    ],
    "solution": "Today помогает выбрать практику на сегодня. Sprint показывает одно задание за раз, объясняет результат и связывает ответ с рабочим контекстом. Explore предлагает чтение и аудирование, а библиотека фраз и повторение помогают возвращаться к изученному материалу. Персонализация строится на доступных сигналах, а не на обещании точно определить уровень языка.",
    "outcome": "Создан работающий web/PWA-продукт для ежедневной практики. В доступных материалах представлены задания, обратная связь, аудирование и Explore. Учебные данные в проверенной версии хранятся локально. Эффективность обучения и востребованность продукта предстоит подтвердить с внешними пользователями."
  },
  "en": {
    "title": "WorkEnglish — English you need at work",
    "summary": "An independent learning product for workplace English practice, phrase retrieval and recurring mistakes.",
    "problem": "WorkEnglish started with my own challenge: understanding English and knowing grammar does not always mean being able to explain a decision, answer an interview question or discuss a task with a colleague. The product hypothesis is to make short practice relevant to real work situations and use mistakes as signals for future sessions.",
    "role": "I own product strategy, the learning model, MVP priorities, information architecture, UX/UI and design system. I use AI coding agents to implement and verify decisions while retaining control of learning logic and feedback quality.",
    "process": [
      "Defined the audience: professionals who need English at work",
      "Diagnose → Learn → Practice → Analyze → Remember → Repeat",
      "Designed short daily practice and sequential exercises",
      "Preserved active session state",
      "Designed feedback around evaluation confidence",
      "Expanded content, responsive UI and design-system patterns"
    ],
    "solution": "Today helps learners choose what to practice. Sprint presents one task at a time, explains results and connects answers with work contexts. Explore offers reading and listening, while the phrase library and review help revisit material. Personalization uses available evidence rather than claiming to establish precise proficiency.",
    "outcome": "A working web/PWA learning product has been built. Available materials demonstrate exercises, feedback, listening and Explore. Learning data is device-local in the reviewed version. Learning effectiveness and market demand still need external validation."
  }
} as const;
