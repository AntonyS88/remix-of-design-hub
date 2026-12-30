import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '@/hooks/useLanguage';
import { Portfolio } from '@/components/Portfolio';
import CasePage from '@/pages/CasePage';
import ResumePage from '@/pages/ResumePage';
import { BackToTop } from '@/components/BackToTop';
import { cases } from '@/config/cases';
import { caseBriefs } from '@/config/case-briefs';

class Observer { observe() {} unobserve() {} disconnect() {} }
beforeEach(() => {
  localStorage.setItem('portfolio-lang', 'en');
  vi.stubGlobal('IntersectionObserver', Observer);
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

function renderCase(slug: string, lang: 'en' | 'ru') {
  localStorage.setItem('portfolio-lang', lang);
  return render(<LanguageProvider><MemoryRouter initialEntries={[`/case/${slug}`]}><Routes><Route path="/case/:slug" element={<CasePage />} /></Routes></MemoryRouter></LanguageProvider>);
}

describe('portfolio case journeys', () => {
  it('shows all six selected projects and independent product links', () => {
    render(<LanguageProvider><MemoryRouter><Portfolio /></MemoryRouter></LanguageProvider>);
    for (const slug of ['remy', 'workenglish', 'nvc', 'mobile-app-concept', 'forex-trading-simulator', 'igaming-game-search']) {
      const item = cases.find((value) => value.slug === slug)!;
      expect(screen.getByRole('heading', { name: item.title.en })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: /Open Re:My/i })).toHaveAttribute('href', 'https://remy-focus-task-app.onrender.com/');
    expect(screen.getByRole('link', { name: /Open We:En/i })).toHaveAttribute('href', 'https://workenglish.workenglish.workers.dev/');
    expect(screen.getAllByRole('heading', { level: 3 }).at(-1)).toHaveTextContent(cases.find(item => item.slug === 'forex-trading-simulator')!.title.en);
    expect(screen.getAllByRole('heading', { level: 3 }).at(-2)).toHaveTextContent(cases.find(item => item.slug === 'nvc')!.title.en);
    const card = screen.getByRole('img', { name: /We:En/i });
    expect(card.getAttribute('src')).toContain('cover');
  });
  for (const slug of ['remy', 'workenglish', 'nvc', 'mobile-app-concept', 'forex-trading-simulator', 'igaming-game-search']) {
    for (const lang of ['en', 'ru'] as const) {
      it(`renders ${slug} case in ${lang}`, () => {
        renderCase(slug, lang);
        const content = cases.find((item) => item.slug === slug)!.content[lang];
        expect(screen.getByRole('heading', { level: 1, name: content.hero.title })).toBeInTheDocument();
        const brief = document.querySelector('[data-case-summary]')!;
        expect(brief).toBeInTheDocument();
        expect([...brief.querySelectorAll('dd')].map(item => item.textContent)).toEqual(caseBriefs[slug][lang]);
        expect(brief.compareDocumentPosition(document.querySelector('main figure')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByRole('navigation', { name: lang === 'ru' ? 'Следующий проект' : 'Next project' })).toBeInTheDocument();
        expect(screen.getAllByRole('button', { name: /.+/ }).length).toBeGreaterThan(1);
      });
    }
  }
  it('keeps focus in the lightbox when navigating and restores the initiating control on close', () => {
    renderCase('workenglish', 'en');
    const caption = cases.find(item=>item.slug==='workenglish')!.content.en.galleryCaptions![4];
    const trigger = screen.getByRole('button', { name: caption });
    trigger.focus(); fireEvent.click(trigger);
    const next = screen.getByRole('button', { name: 'Next image' });
    next.focus(); fireEvent.click(next);
    expect(next).toHaveFocus();
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(next).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
  it('describes Calendar habit management and Review habit history in both locales', () => {
    const { unmount } = renderCase('remy', 'en');
    expect(screen.getByText(/create a habit, configure its schedule/i)).toBeInTheDocument();
    expect(screen.getByText(/completed and scheduled days/i)).toBeInTheDocument();
    unmount();
    renderCase('remy', 'ru');
    expect(screen.getByText(/создавать привычки и отмечать/i)).toBeInTheDocument();
    expect(screen.getByText(/выполненных и запланированных дней/i)).toBeInTheDocument();
  });
  it('includes all six newly supplied WorkEnglish mobile screens in both locales', () => {
    for (const lang of ['en','ru'] as const) {
      const { unmount } = renderCase('workenglish',lang);
      const content = cases.find(item=>item.slug==='workenglish')!.content[lang];
      expect(content.gallery).toHaveLength(16);
      for (const caption of content.galleryCaptions!.slice(6)) {
        expect(screen.getByRole('button',{name:caption})).toBeInTheDocument();
      }
      unmount();
    }
  });
  it('reserves the mobile WorkEnglish cover dimensions', () => {
    renderCase('workenglish', 'en');
    const source = document.querySelector('picture source');
    expect(source).toHaveAttribute('width', '750');
    expect(source).toHaveAttribute('height', '950');
  });
  it('renders all six original AI video editor images and opens the gallery', () => {
    for (const lang of ['en', 'ru'] as const) {
      const { unmount } = renderCase('mobile-app-concept', lang);
      const content = cases.find(item => item.slug === 'mobile-app-concept')!.content[lang];
      expect(content.gallery).toHaveLength(6);
      expect(new Set(content.gallery).size).toBe(6);
      const captions = content.galleryCaptions!;
      captions.forEach(caption => expect(screen.getByRole('button', { name: caption })).toBeInTheDocument());
      fireEvent.click(screen.getByRole('button', { name: captions[3] }));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByRole('dialog').querySelector('img')).toHaveAttribute('src', content.gallery[3]);
      expect(content.gallery.every(src => src.endsWith('.webp'))).toBe(true);
      fireEvent.keyDown(document, { key: 'Escape' });
      unmount();
    }
  });
  it('renders all NVC research and design materials in both locales', () => {
    for (const lang of ['en', 'ru'] as const) {
      const { unmount } = renderCase('nvc', lang);
      const data = cases.find(c => c.slug === 'nvc')!.content[lang];
      const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-nvc-image]'));
      expect(buttons).toHaveLength(21);
      const indices = buttons.map(button => Number(button.getAttribute('data-nvc-image')));
      expect([...indices].sort((a, b) => a - b)).toEqual(Array.from({ length: 21 }, (_, i) => i));
      expect(indices.slice(0, 2)).toEqual([7, 8]);
      for (const [position, button] of buttons.entries()) {
        const i = indices[position];
        expect(button).toHaveAttribute('aria-label', data.galleryCaptions![i]);
        expect(button.querySelector('img')).toHaveAttribute('src', data.gallery[i]);
      }
      for (const i of [7, 8, 0, 12, 20]) {
        const button = document.querySelector<HTMLButtonElement>(`[data-nvc-image="${i}"]`)!;
        fireEvent.click(button);
        const dialog = screen.getByRole('dialog');
        expect(dialog.querySelector('img')).toHaveAttribute('src', data.gallery[i]);
        fireEvent.keyDown(document, { key: 'Escape' });
      }
      unmount();
    }
  });
  it('shows iGaming as a separate section with its case link', () => {
    render(<LanguageProvider><MemoryRouter><Portfolio /></MemoryRouter></LanguageProvider>);
    const section = screen.getByRole('region', {name:'iGaming'});
    expect(section.querySelector('a')).toHaveAttribute('href','/case/igaming-game-search');
  });
  it('renders 16 original iGaming screen mockups and 6 research assets, all with lightbox access', () => {
    for (const lang of ['en','ru'] as const) {
      const {unmount}=renderCase('igaming-game-search',lang);
      const data=cases.find(item=>item.slug==='igaming-game-search')!.content[lang];
      expect(data.gallery).toHaveLength(22);
      expect(new Set(data.gallery).size).toBe(22);
      const tiles=document.querySelectorAll<HTMLButtonElement>('[data-igaming-image]');
      expect(tiles).toHaveLength(22);
      for(const n of [0,12,15,21]){
        const b=document.querySelector<HTMLButtonElement>(`[data-igaming-image="${n}"]`)!;
        fireEvent.click(b);
        expect(screen.getByRole('dialog').querySelector('img')).toHaveAttribute('src',data.gallery[n]);
        fireEvent.keyDown(document,{key:'Escape'});
      }
      unmount();
    }
  });
  it('retains every Forex gallery image and caption', () => {
    renderCase('forex-trading-simulator', 'en');
    const captions = cases.find((item) => item.slug === 'forex-trading-simulator')!.content.en.galleryCaptions!;
    expect(captions).toHaveLength(11);
    captions.forEach((caption) => expect(screen.getByRole('button', { name: caption })).toBeInTheDocument());
  });
  for (const lang of ['en', 'ru'] as const) {
    it(`offers the ${lang} Google Docs resume`, () => {
      localStorage.setItem('portfolio-lang', lang);
      render(<LanguageProvider><MemoryRouter initialEntries={[`/resume/${lang}`]}><Routes><Route path="/resume/:lang" element={<ResumePage />} /></Routes></MemoryRouter></LanguageProvider>);
      const link = screen.getByRole('link', { name: /Google Doc/i });
      expect(link.getAttribute('href')).toMatch(/^https:\/\/docs\.google\.com\/document\//);
    });
  }
  it('avoids smooth scrolling for reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 });
    render(<BackToTop />);
    fireEvent.scroll(window);
    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });
});
