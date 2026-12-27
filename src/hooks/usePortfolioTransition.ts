import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';
const subscribe = (onChange: () => void) => {
  if (typeof window.matchMedia !== 'function') return () => {};
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const snapshot = () => typeof document.startViewTransition === 'function' &&
  typeof window.matchMedia === 'function' && !window.matchMedia(query).matches;

export function usePortfolioTransition() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

export const caseTransitionName = (slug: string) => 'portfolio-cover-' + slug;
