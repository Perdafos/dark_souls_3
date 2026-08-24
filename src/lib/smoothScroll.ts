import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wires Lenis (smooth scroll) to GSAP's ScrollTrigger so the two stay in
 * lockstep: Lenis owns the actual scroll physics, ScrollTrigger just gets
 * told to re-measure/re-render every time Lenis moves, and GSAP's own
 * ticker drives Lenis's rAF loop instead of running two separate loops.
 */
export function useSmoothScroll() {
  useEffect(() => {
    // Hard cap on how far a single wheel notch/flick may jump the scroll
    // target. Fast flicks get truncated to this step, so violent scrolling
    // feels the same as calm scrolling — Lenis then eases toward it.
    const MAX_WHEEL_STEP = 90;

    let lenis: Lenis | null = null;

    // Runs in the capture phase on window, so it sees every wheel event
    // before Lenis's own listener. Oversized deltas are swallowed and
    // re-fed to Lenis as a capped step.
    const clampWheel = (e: WheelEvent) => {
      if (!lenis) return;
      let dy = e.deltaY;
      // Firefox reports lines, browsers report pixels
      if (e.deltaMode === 1) dy *= 16;
      else if (e.deltaMode === 2) dy *= window.innerHeight;
      if (Math.abs(dy) <= MAX_WHEEL_STEP) return;

      e.stopImmediatePropagation();
      e.preventDefault();
      lenis.scrollTo(lenis.targetScroll + Math.sign(dy) * MAX_WHEEL_STEP);
    };
    window.addEventListener('wheel', clampWheel, { capture: true, passive: false });

    const lenisInstance = new Lenis({
      // lerp mode = exponential chase each frame; this is the classic
      // "dragged through honey" Lenis feel. Lower = heavier drag.
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenis = lenisInstance;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('wheel', clampWheel, { capture: true });
      gsap.ticker.remove(tickerCallback);
      lenisInstance.destroy();
    };
  }, []);
}
