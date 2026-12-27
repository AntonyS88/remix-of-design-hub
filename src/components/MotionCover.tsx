import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface MotionCoverProps {
  className: string;
  preview?: string;
  children: ReactNode;
}

/** The cover remains the accessible link image. Media starts only after intentional mouse hover. */
export function MotionCover({ className, preview, children }: MotionCoverProps) {
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const video = useRef<HTMLVideoElement>(null);

  const stop = useCallback(() => {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    video.current?.pause();
    setActive(false);
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => { if (!hover.matches || motion.matches || document.hidden) stop(); };
    hover.addEventListener('change', onChange);
    motion.addEventListener('change', onChange);
    document.addEventListener('visibilitychange', onChange);
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
      hover.removeEventListener('change', onChange);
      motion.removeEventListener('change', onChange);
      document.removeEventListener('visibilitychange', onChange);
    };
  }, [stop]);

  const start = (pointerType: string) => {
    if (!preview || pointerType !== 'mouse' || active || timer.current !== null ||
        typeof window.matchMedia !== 'function' ||
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.hidden) return;
    timer.current = setTimeout(() => {
      timer.current = null;
      setActive(true);
    }, 150);
  };

  return (
    <div
      className={className + ' relative'}
      data-motion-cover={preview ? '' : undefined}
      onPointerEnter={(event) => start(event.pointerType)}
      onPointerLeave={stop}
      onPointerCancel={stop}
    >
      {children}
      {preview && active && (
        <video
          ref={video}
          data-motion-preview
          src={preview}
          muted
          autoPlay
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={stop}
          className={'pointer-events-none absolute inset-0 h-full w-full bg-[#101722] object-contain transition-opacity duration-200 motion-reduce:hidden motion-reduce:transition-none ' + (playing ? 'opacity-100' : 'opacity-0')}
        />
      )}
    </div>
  );
}