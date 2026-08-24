import { forwardRef } from 'react';

/**
 * The signature element: a small kindled-flame ring fixed in the corner
 * that fills like a bonfire being lit as the reader moves through the
 * three chapters. Driven imperatively from ScrollHero via the ref
 * (stroke-dashoffset), not React state, so it stays perfectly in sync
 * with the scrub without re-rendering.
 */
const ProgressEmber = forwardRef<SVGCircleElement, { chapterRef: React.RefObject<HTMLSpanElement> }>(
  ({ chapterRef }, circleRef) => {
    const r = 15.5;
    const circumference = 2 * Math.PI * r;

    return (
      <div className="pointer-events-none fixed bottom-6 right-6 z-40 flex items-center gap-2 md:bottom-10 md:right-10">
        <span
          ref={chapterRef}
          className="eyebrow hidden text-bone-300/70 md:inline-block"
        >
          I
        </span>
        <svg width="40" height="40" viewBox="0 0 40 40" className="drop-shadow-[0_0_6px_rgba(230,140,60,0.35)]">
          <circle cx="20" cy="20" r={r} stroke="#292420" strokeWidth="2" fill="none" />
          <circle
            ref={circleRef}
            cx="20"
            cy="20"
            r={r}
            stroke="#e8b65a"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            transform="rotate(-90 20 20)"
          />
          <circle cx="20" cy="20" r="4" fill="#c6531e" opacity="0.9" />
        </svg>
      </div>
    );
  }
);

ProgressEmber.displayName = 'ProgressEmber';
export default ProgressEmber;
