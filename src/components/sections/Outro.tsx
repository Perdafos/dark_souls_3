import { factStats } from '../../data/ds3Data';
import DiagonalMarqueeCarousel from '../ui/great-ui-diagonal-marquee-carousel';
import { EmberRingIcon } from '../ui/Icons';

// DS3 screenshots served locally from /public/img.
const ds3Cards = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  url: `/img/ds3-${String(i + 1).padStart(2, '0')}.jpg`,
  title: `Dark Souls III — ${i + 1}`,
}));

export default function Outro() {
  return (
    <>
      {/* Finale marquee carousel section */}
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-neutral-950 py-24 text-center">
        <div className="eyebrow mb-4">Gallery</div>
        <h2 className="mb-12 max-w-2xl px-6 font-display text-3xl font-bold uppercase tracking-wide text-bone-200 sm:text-4xl md:text-5xl">
          Scenes from Lothric
        </h2>
        <DiagonalMarqueeCarousel
          cards={ds3Cards}
          angle={-25}
          baseSpeed={1200}
          className="h-[60vh]"
          cardClassName="h-[220px] w-[320px] border border-cinder-600 rounded-sm shadow-none"
          fadeClassName="from-neutral-950"
        />
      </section>

      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-ash-950 px-6 py-24 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(198,83,30,0.12), transparent 65%)',
        }}
      />

      <EmberRingIcon className="mb-6 h-8 w-8 text-ember-500" />

      <h2 className="max-w-2xl font-display text-3xl font-bold uppercase tracking-wide text-bone-200 sm:text-4xl md:text-5xl">
        The flame links again.
        <br />
        <span className="text-ember-600">Praise the sun.</span>
      </h2>

      <div className="mt-14 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-cinder-600 bg-cinder-600 sm:grid-cols-4">
        {factStats.map((s) => (
          <div key={s.label} className="bg-ash-900 px-3 py-5">
            <div className="font-display text-lg font-semibold text-bone-200 sm:text-xl">
              {s.value}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-bone-500">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-16 max-w-md font-body text-sm italic text-bone-500">
        An unofficial fan-made infographic. Dark Souls III is a trademark of
        FromSoftware, Inc. and Bandai Namco Entertainment.
      </p>
      </section>
    </>
  );
}
