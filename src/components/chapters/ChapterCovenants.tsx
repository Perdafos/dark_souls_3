import { forwardRef } from 'react';
import { covenants } from '../../data/ds3Data';
import { ChaliceIcon } from '../ui/Icons';

const ChapterCovenants = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} className="absolute inset-0 flex items-center opacity-0">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div data-parallax="0.25" className="mb-6 flex items-center gap-3 md:mb-8">
          <ChaliceIcon className="h-5 w-5 text-ember-500" />
          <span className="eyebrow">Chapter III — Oaths Sworn In Ash</span>
        </div>

        <h2
          data-parallax="0.45"
          className="mb-8 font-display text-4xl font-bold uppercase tracking-wide text-bone-200 sm:text-5xl md:mb-10 md:text-6xl"
        >
          Covenants of the Unkindled
        </h2>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 md:gap-3">
          {covenants.map((c, i) => (
            <div
              key={c.name}
              data-parallax={i % 3 === 0 ? '0.3' : i % 3 === 1 ? '0.5' : '0.7'}
              className="flex items-start gap-3 rounded-sm border border-cinder-600/70 bg-ash-900/60 p-3"
            >
              <ChaliceIcon className="mt-0.5 h-4 w-4 shrink-0 text-ember-600" />
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="truncate font-display text-sm font-semibold uppercase text-bone-200">
                    {c.name}
                  </h3>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-ember-500">
                    {c.focus}
                  </span>
                </div>
                <p className="mt-1 hidden font-body text-[12px] leading-snug text-bone-300/75 lg:block">
                  {c.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

ChapterCovenants.displayName = 'ChapterCovenants';
export default ChapterCovenants;
