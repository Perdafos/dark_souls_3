import { forwardRef } from 'react';
import { bosses } from '../../data/ds3Data';
import { FlameIcon, SwordIcon } from '../ui/Icons';

const ChapterBosses = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} className="absolute inset-0 flex items-center opacity-0">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div data-parallax="0.25" className="mb-6 flex items-center gap-3 md:mb-8">
          <SwordIcon className="h-5 w-5 text-ember-500" />
          <span className="eyebrow">Chapter II — Those Who Stand In Ash</span>
        </div>

        <h2
          data-parallax="0.45"
          className="mb-8 font-display text-4xl font-bold uppercase tracking-wide text-bone-200 sm:text-5xl md:mb-10 md:text-6xl"
        >
          Lords &amp; Guardians
        </h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {bosses.map((boss, i) => (
            <div
              key={boss.name}
              data-parallax={i % 2 === 0 ? '0.35' : '0.6'}
              className="group rounded-sm border border-cinder-600 bg-ash-900/85 p-3 transition-colors hover:border-ember-600 md:p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-ember-500">
                  {boss.role}
                </span>
                <span className="flex gap-0.5" aria-label={`Threat rating ${boss.threat} of 5`}>
                  {Array.from({ length: 5 }, (_, idx) => (
                    <FlameIcon
                      key={idx}
                      className={`h-2.5 w-2.5 ${
                        idx < boss.threat ? 'text-ember-600' : 'text-cinder-600'
                      }`}
                    />
                  ))}
                </span>
              </div>
              <h3 className="font-display text-base font-semibold uppercase leading-tight text-bone-200 md:text-lg">
                {boss.name}
              </h3>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-bone-500">
                {boss.location}
              </p>
              <p className="mt-2 hidden font-body text-[13px] leading-snug text-bone-300/80 md:block">
                {boss.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

ChapterBosses.displayName = 'ChapterBosses';
export default ChapterBosses;
