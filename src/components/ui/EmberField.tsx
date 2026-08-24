import { useMemo } from 'react';

type EmberFieldProps = {
  count?: number;
  className?: string;
};

/**
 * A field of small drifting embers, purely CSS-animated so it costs
 * nothing on the scroll-driven GSAP timeline. Used as a slow background
 * parallax layer inside each chapter.
 */
export default function EmberField({ count = 22, className = '' }: EmberFieldProps) {
  const embers = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 7,
        size: 1.5 + Math.random() * 2.5,
        drift: (Math.random() - 0.5) * 60,
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {embers.map((e) => {
        const style: React.CSSProperties & { '--drift'?: string } = {
          left: `${e.left}%`,
          width: `${e.size}px`,
          height: `${e.size}px`,
          animation: `ember-rise ${e.duration}s ease-in ${e.delay}s infinite`,
          // custom property consumed by the @keyframes below for horizontal drift
          '--drift': `${e.drift}px`,
        };
        return (
          <span
            key={e.id}
            className="absolute bottom-0 rounded-full bg-ember-500/80 shadow-[0_0_6px_2px_rgba(217,122,46,0.55)]"
            style={style}
          />
        );
      })}
      <style>{`
        @keyframes ember-rise {
          0% {
            transform: translate3d(0, 0, 0);
            opacity: 0;
          }
          8% {
            opacity: 0.9;
          }
          100% {
            transform: translate3d(var(--drift), -110vh, 0);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
