import type { CaseStudy } from './cases';
import cover from '@/assets/remy-v2/cover-approved.webp';
import shot0 from '@/assets/remy-v2/focus-web.webp';
import shot1 from '@/assets/remy-v2/focus-mobile.webp';
import shot2 from '@/assets/remy-v2/inbox-web.webp';
import shot3 from '@/assets/remy-v2/inbox-mobile.webp';
import shot4 from '@/assets/remy-v2/capture-mobile.webp';
import shot5 from '@/assets/remy-v2/voice-mobile.webp';
import shot6 from '@/assets/remy-v2/plan-web.webp';
import shot7 from '@/assets/remy-v2/review-web.webp';
import shot8 from '@/assets/remy-v2/calendar-mobile.webp';
const gallery = [shot0, shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8];
export const remyCase: CaseStudy = {
  slug: 'remy', coverImage: cover, coverAspect: 'aspect-[16/9]',
  tags: ['Product Design', 'Productivity', 'Web / PWA'],
  projectUrl: 'https://remy-focus-task-app.onrender.com/',
  projectCta: { ru: 'Открыть Re:My', en: 'Open Re:My' },
  bento: { colSpan: 4, rowSpan: 2, aspect: 'aspect-[16/9]' },
  title: { ru: 'Re:My — менеджер задач и фокуса', en: 'Re:My — Task & Focus Manager' },
  summary: { ru: 'Собственный продукт для сбора задач, планирования дня, управления фокусом и привычками.', en: 'An independent product for capturing tasks, planning the day, managing focus and building routines.' },
  content: { ru: { 
  "hero": {
    "title": "Re:My — меньше хаоса, больше фокуса",
    "role": "Product Designer",
    "period": "2026 · публичная бета",
    "outcome": "Собственный менеджер задач для организации, управления фокусом и планирования рабочих и повседневных дел"
  },
  "problem": "Re:My вырос из моей потребности совмещать рабочие и повседневные задачи. Записать дело легко; труднее решить, что сделать сейчас, не превращая планирование в отдельную работу. Моя гипотеза — разделить сбор, организацию, планирование и выполнение, чтобы уменьшить количество решений в каждый момент.",
  "role": "Я определяю продуктовую концепцию, приоритеты, информационную архитектуру, UX/UI и правила дизайн-системы. Использую AI coding agents для реализации и проверки решений, затем уточняю их через собственное использование продукта.",
  "process": [
    "Формулирование проблемы и гипотез",
    "Capture → Organize → Plan → Focus → Complete → Review",
    "Постепенное раскрытие параметров задачи",
    "Планирование с учётом времени, энергии и приоритетов",
    "Адаптивный интерфейс и компоненты",
    "Проверка сценариев и выпуск бета-версии"
  ],
  "solution": "Inbox позволяет записать задачу без обязательных параметров; Plan My Day предлагает план, который пользователь проверяет и подтверждает. Focus выделяет текущую задачу. Календарь объединяет задачи и привычки: привычку можно создать, настроить расписание и отметить выполнение за выбранную дату. Review показывает завершённые задачи и историю привычек, включая количество дней выполнения.",
  "uiDetails": "Единая интерфейсная система на основе Ant Design, адаптированная к продуктовой логике Re:My: семантические токены, светлая и тёмная темы, иерархия действий, адаптивная навигация и повторяемые компоненты. Миграция постепенная: часть Radix/shadcn-компонентов сохраняется до проверки их контрактов и состояний.",
  "outcome": "Re:My — работающая публичная бета, а не концепт интерфейса. Основные сценарии реализованы; развитие продолжается через собственное использование и технические проверки. Следующий шаг — проверить гипотезы на внешних пользователях.",
  "outcomeDetails": [
    {
      "title": "Работает сейчас",
      "description": "Сбор и организация задач, планирование дня, Focus, календарь с созданием и отметкой привычек, Review с историей выполнения."
    },
    {
      "title": "Дальнейшее развитие",
      "description": "Надёжность, доступность, мобильный UX и проверка ценности на внешних пользователях. Метрики коммерческого успеха и эффективности пока не подтверждены."
    }
  ],
  "galleryCaptions": [
    "Web Today: одна текущая задача и действия выполнения.",
    "Mobile Today: та же логика Focus и адаптивная навигация.",
    "Inbox на web: быстрый ввод и список задач.",
    "Inbox на mobile: пустое состояние и быстрый ввод.",
    "Раскрытые параметры Capture: детали и checklist.",
    "Голосовой ввод: интерфейс диктовки с последующим подтверждением черновика.",
    "Plan My Day: учёт времени, энергия и текущий Focus.",
    "Review на web: завершённые задачи, динамика за неделю и раздел привычек.",
    "Calendar на mobile: планирование задач и управление привычками."
  ],
  "tools": [
    "Product strategy",
    "UX/UI",
    "Design systems",
    "Ant Design",
    "React / TypeScript",
    "AI coding agents"
  ],
  "galleryLayout": "screens"
, gallery }, en: { 
  "hero": {
    "title": "Re:My — less noise, more focus",
    "role": "Product Designer",
    "period": "2026 · public beta",
    "outcome": "An independent task manager for organizing tasks, managing focus, and planning work and everyday responsibilities"
  },
  "problem": "Re:My grew from my own need to manage work and everyday responsibilities. Recording a task is easy; deciding what to do now is harder, especially when planning becomes work in itself. My hypothesis is to separate capture, organization, planning and execution to reduce the number of decisions at each step.",
  "role": "I own the product concept, priorities, information architecture, UX/UI and design-system rules. I use AI coding agents for implementation and verification, then refine decisions through my own use of the product.",
  "process": [
    "Framed the problem and product hypotheses",
    "Capture → Organize → Plan → Focus → Complete → Review",
    "Progressive disclosure of task metadata",
    "Planning around time, energy and priorities",
    "Responsive interface and components",
    "Flow verification and beta release"
  ],
  "solution": "Inbox lets users capture a task without required metadata; Plan My Day proposes a plan for the user to review and confirm. Focus emphasizes the current task. Calendar combines tasks and habits: users can create a habit, configure its schedule and mark it complete for a selected date. Review shows completed tasks and habit history, including the number of days completed.",
  "uiDetails": "A shared interface system built on Ant Design and adapted to Re:My's product logic: semantic tokens, light and dark themes, action hierarchy, adaptive navigation and reusable components. The migration is incremental: some Radix/shadcn components remain while their contracts and states are verified.",
  "outcome": "Re:My is a working public beta, not an interface concept. Core journeys are implemented and the product continues to evolve through personal use and technical verification. The next step is to validate the hypotheses with external users.",
  "outcomeDetails": [
    {
      "title": "Available today",
      "description": "Task capture and organization, daily planning, Focus, Calendar with habit creation and completion, and Review with completion history."
    },
    {
      "title": "Next iterations",
      "description": "Reliability, accessibility, mobile UX and validation with external users. Commercial outcomes and effectiveness metrics have not yet been established."
    }
  ],
  "galleryCaptions": [
    "Web Today: one current task and execution actions.",
    "Mobile Today: the same Focus logic and adaptive navigation.",
    "Web Inbox: quick entry and task list.",
    "Mobile Inbox: empty state and quick entry.",
    "Expanded Capture options: details and checklist.",
    "Voice capture: dictation interface followed by draft confirmation.",
    "Plan My Day: time mode, energy and current Focus.",
    "Web Review: completed tasks, weekly activity and habits section.",
    "Mobile Calendar: task scheduling and habit management."
  ],
  "tools": [
    "Product strategy",
    "UX/UI",
    "Design systems",
    "Ant Design",
    "React / TypeScript",
    "AI coding agents"
  ],
  "galleryLayout": "screens"
, gallery } }
};
