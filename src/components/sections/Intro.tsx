import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import EmberField from '../ui/EmberField';
import { EmberRingIcon } from '../ui/Icons';

export default function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power3.out' } });
      // fromTo (bukan from): nilai akhir dieksplisitkan agar tidak bergantung
      // pada kapan GSAP merekam nilai elemen — .from() dalam timeline bisa
      // merekam opacity 0 (state awalnya sendiri) dan menganimasikan 0 → 0,
      // sehingga seluruh teks intro tak pernah muncul.
      tl.fromTo('.intro-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo('.intro-title span', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.9 }, '-=0.3')
        .fromTo('.intro-sub', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
        .fromTo('.intro-scroll', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.3');
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-ash-950 text-center"
    >
      <EmberField count={26} />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 50% 55%, rgba(198,83,30,0.16), transparent 60%)',
        }}
      />

      <h1 className="intro-title px-6 font-display text-6xl font-black uppercase leading-[0.95] tracking-wide text-bone-200 sm:text-7xl md:text-8xl">
        <span className="block">Dark Souls</span>
        <span className="block text-ember-600">III</span>
      </h1>

      <p className="intro-sub mt-6 max-w-md px-6 font-body text-base italic text-bone-500 md:text-lg">
        The fire fades, and the lords go to ash. Scroll to link it, one last
        time.
      </p>

      <div className="intro-scroll absolute bottom-10 flex flex-col items-center gap-2 text-bone-500">
        <span className="font-mono text-[10px] uppercase tracking-widest2">Scroll</span>
        <span className="h-9 w-px animate-pulse bg-gradient-to-b from-ember-600 to-transparent" />
      </div>
    </section>
  );
}
