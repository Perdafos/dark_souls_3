import { forwardRef } from 'react';
import EmberField from '../ui/EmberField';
import { EmberRingIcon } from '../ui/Icons';

const ChapterLore = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} className="absolute inset-0 flex items-center opacity-0">
      <div data-parallax="0.15" className="absolute inset-0">
        <EmberField count={16} />
      </div>
      <div className="mx-auto w-full max-w-3xl px-6 md:px-0">
        <div data-parallax="0.3" className="mb-5 flex items-center gap-3">
          <EmberRingIcon className="h-5 w-5 text-ember-500" />
          <span className="eyebrow">Chapter I — The First Flame</span>
        </div>

        <h2
          data-parallax="0.55"
          className="font-display text-5xl font-bold uppercase tracking-wide text-bone-200 sm:text-6xl md:text-7xl"
        >
          Ash seeks
          <br />
          <span className="text-ember-500">embers.</span>
        </h2>

        <div data-parallax="0.75" className="mt-8 max-w-xl">
          <p className="rule mb-6" />
          <p className="font-body text-lg leading-relaxed text-bone-300/90 md:text-xl">
            The First Flame gutters, and the Lords who once fed it have long
            since abandoned their thrones. Somewhere between life and death,
            the Unkindled Ash stirs — neither living nor dead, called back
            only to drag the old Lords of Cinder home to the bonfire, one
            last time.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest2 text-bone-500">
            Scroll to walk the ashen road
          </p>
        </div>
      </div>
    </div>
  );
});

ChapterLore.displayName = 'ChapterLore';
export default ChapterLore;
