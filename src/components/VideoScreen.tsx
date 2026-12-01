import design from '@/assets/ai-video-design.webp';
import output from '@/assets/ai-video-output.webp';

// Coordinates refer to the original 2000px-wide presentation exports.
// Native WebP assets are rendered directly, with CSS clipping only.
const crops = [
  { x: 555, y: 585, w: 380, h: 730, source: design },
  { x: 1065, y: 697, w: 380, h: 730, source: design },
  { x: 555, y: 380, w: 380, h: 730, source: output },
  { x: 1067, y: 475, w: 380, h: 730, source: output },
  { x: 810, y: 1775, w: 380, h: 730, source: output },
] as const;

export function VideoScreen({ index, src, alt, eager = false }: { index: number; src?: string; alt: string; eager?: boolean }) {
  const crop = crops[index] ?? crops[0];
  return <span className="relative block w-full overflow-hidden bg-[#151520]" style={{ aspectRatio: crop.w + '/' + crop.h }}>
    <img src={src ?? crop.source} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className="absolute block h-auto max-w-none" draggable={false} style={{ width: (2000 / crop.w * 100) + '%', left: (-crop.x / crop.w * 100) + '%', top: (-crop.y / crop.h * 100) + '%', maxWidth: 'none', height: 'auto', position: 'absolute' }} />
  </span>;
}

export function VideoCaseCover({ title, compact = false }: { title: string; compact?: boolean }) {
  return <div role="img" aria-label={title} className={'flex h-full w-full items-center justify-center overflow-hidden bg-[#151520] text-white [background-image:radial-gradient(ellipse_at_70%_45%,#302155_0%,#1b182e_50%,#11111d_100%)] '+(compact ? 'flex-col gap-2 p-3 sm:gap-3 sm:p-5' : 'flex-col gap-3 p-5 sm:flex-row sm:gap-6 sm:p-6 lg:p-10')}>
    <div aria-hidden="true" className={compact ? 'shrink-0 text-center text-[clamp(1rem,2.5vw,2rem)] font-semibold tracking-tight' : 'w-full shrink text-center font-semibold tracking-tight sm:w-[40%] sm:text-left'}>
      {compact ? <span>AI Video <span className="text-[#a78bfa]">Editor</span></span> : <><span className="block text-[clamp(1.6rem,4.8vw,4.5rem)] leading-none">AI Video <span className="text-[#a78bfa] sm:block">Editor</span></span><span className="mt-3 block text-xs font-medium text-[#d4c6ff] sm:text-base">Agentic UX · Mobile concept</span></>}
    </div>
    <div aria-hidden="true" className={compact ? 'grid w-[66%] shrink-0 grid-cols-2 items-center gap-3' : 'grid w-[50%] shrink-0 grid-cols-1 items-center gap-4 sm:w-[52%] sm:grid-cols-2'}>
      <div className={compact ? 'min-w-0' : 'hidden min-w-0 sm:block'}><VideoScreen index={0} alt="" eager /></div>
      <div className="min-w-0"><VideoScreen index={3} alt="" eager /></div>
    </div>
  </div>;
}
