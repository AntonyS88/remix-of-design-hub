import type { CaseContent, CaseStudy } from './cases';
import cover from '@/assets/igaming/cover.webp';
import lobby from '@/assets/igaming/lobby.webp';
import noHistory from '@/assets/igaming/no-history.webp';
import history from '@/assets/igaming/history.webp';
import partial from '@/assets/igaming/partial.webp';
import autocomplete from '@/assets/igaming/autocomplete.webp';
import exact from '@/assets/igaming/exact.webp';
import category from '@/assets/igaming/category.webp';
import provider from '@/assets/igaming/provider.webp';
import filters from '@/assets/igaming/filters.webp';
import filtered from '@/assets/igaming/filtered.webp';
import sort from '@/assets/igaming/sort.webp';
import sorted from '@/assets/igaming/sorted.webp';
import typo from '@/assets/igaming/typo.webp';
import noResults from '@/assets/igaming/no-results.webp';
import actions from '@/assets/igaming/actions.webp';
import overlay from '@/assets/igaming/overlay.webp';
import moodboard from '@/assets/igaming/moodboard.webp';
import research from '@/assets/igaming/research.webp';
import flow from '@/assets/igaming/flow.webp';
import wireframe from '@/assets/igaming/wireframe.webp';
import foundations from '@/assets/igaming/foundations.webp';
import components from '@/assets/igaming/components.webp';

export const igamingGallery = [lobby, noHistory, history, partial, autocomplete, exact, category, provider, filters, filtered, sort, sorted, typo, noResults, actions, overlay, moodboard, research, flow, wireframe, foundations, components];
export const igamingSizes: readonly (readonly [number,number])[] = [...Array.from({length:16},()=>[390,844] as const),[2048,1068],[1460,1154],[1920,1810],[2048,817],[2048,716],[597,2048]];

const captions = {
  ru: ['Вход из лобби','Поиск без истории','Поиск с историей','Частичное совпадение','Подсказки при вводе','Точное совпадение','Выбор категории','Выбор провайдера','Расширенные фильтры','Активные условия','Выбор сортировки','Отсортированная выдача','Исправление опечатки','Пустая выдача','Карточка игры','Контекстное окно действий','Конкурентные референсы — оригинальный мудборд','Внешнее исследование 2019 года — наблюдения и выводы','Карта сценариев — оригинальный User Flow','Вайрфреймы и варианты структуры','Типографика, базовые шкалы и семантические роли','Библиотека использованных компонентов'],
  en: ['Lobby entry','Search without history','Search with history','Partial match','Autocomplete','Exact match','Category picker','Provider picker','Advanced filters','Applied filters','Sort options','Sorted results','Typo correction','No results','Game details','Contextual action sheet','Competitive references — original mood board','External 2019 study — observations and implications','Scenario map — original user flow','Wireframes and layout alternatives','Typography, primitive palettes and semantic roles','Used component library'],
};
const ru: CaseContent = {
  hero: {title:'Поиск игр в большом каталоге',role:'Product Designer',period:'2026 · Дизайн-концепция',outcome:'Мобильный поисковый опыт: от узнавания и уточнения запроса до понятного результата и осознанного выбора действия.'},
  problem:'Задача тестового — спроектировать мобильный поиск, который помогает находить нужную игру независимо от того, помнит ли пользователь точное название, провайдера, категорию или механику. Прежний интерфейс состоял из простого поля и списка без фильтров.',
  role:'Разобрал бриф, провёл вторичный анализ конкурентов и опубликованного юзабилити-исследования, спроектировал пользовательские сценарии, вайрфреймы, финальные экраны и компоненты в Figma.',
  process:['Разобрать условия и отделить факты от гипотез.','Сравнить поисковые интерфейсы и опубликованные исследования.','Сформировать пользовательские сценарии и альтернативные состояния.','Проверить структуру в вайрфреймах.','Собрать финальный дизайн и UI-kit.'],
  solution:'Единый вход в поиск, варианты с историей и без неё, уточнение намерения, фильтры и восстановление после ошибок.',
  uiDetails:'Типографика, базовые палитры и семантические цветовые роли; семейства компонентов поля поиска, подсказок, фильтров, истории, кнопок и состояний обратной связи.',
  outcome:'Мобильная концепция поиска, карта сценариев, вайрфреймы и связанный UI-kit в Figma. Дизайн закрывает основные ситуации из тестового задания, от входа в поиск до выбора игры и восстановления после ошибки.',
  tools:['Figma','Product Research','UX/UI','Design System'], gallery:igamingGallery, galleryCaptions:captions.ru
};
const en: CaseContent = {
  hero: {title:'Game search in a large catalog',role:'Product Designer',period:'2026 · Design concept',outcome:'A mobile search experience: from recognition and refinement to a clear result and informed action.'},
  problem:'The design exercise called for mobile search that helps a user find a game whether they remember its exact title, provider, category or mechanic. The existing experience was a basic field and an unfiltered list.',
  role:'Analyzed the brief, reviewed competitors and a published usability study, designed user flows, wireframes, final screens and reusable components in Figma.',
  process:['Separate supplied facts from hypotheses.','Review search interfaces and published research.','Define user flows and alternative states.','Explore structure in wireframes.','Build the final designs and UI kit.'],
  solution:'A single search entry, first-time and returning-user states, query refinement, filters and error recovery.',
  uiDetails:'Typography, primitive palettes and semantic color roles; component families for search fields, suggestions, filters, history, buttons and feedback states.',
  outcome:'A mobile search concept, scenario map, wireframes and a related Figma UI kit. The design addresses the core situations in the brief, from entering search to game selection and error recovery.',
  tools:['Figma','Product Research','UX/UI','Design System'], gallery:igamingGallery, galleryCaptions:captions.en
};
export const igamingCase: CaseStudy = {
  slug:'igaming-game-search',coverImage:cover,coverAspect:'aspect-[16/9]',tags:['iGaming','Mobile UX','Design System'],
  title:{ru:'Поиск игр в большом каталоге',en:'Game search in a large catalog'},
  summary:{ru:'Продуктовый дизайн мобильного поиска: исследование, сценарии, фильтры, обработка ошибок и система компонентов.',en:'Mobile search product design: research, user flows, filters, error recovery and a reusable component system.'},
  content:{ru,en}
};
