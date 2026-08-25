import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ChapterLore from './chapters/ChapterLore';
import ChapterBosses from './chapters/ChapterBosses';
import ChapterCovenants from './chapters/ChapterCovenants';
import ProgressEmber from './ui/ProgressEmber';

gsap.registerPlugin(ScrollTrigger);

// [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd] as fractions of the
// pinned scroll's total progress (0..1). Chapter III's last two values are
// equal, meaning it holds at full opacity through the end instead of
// fading out.
const WINDOWS = {
  ch1: [0, 0.06, 0.27, 0.34] as const,
  ch2: [0.3, 0.37, 0.61, 0.68] as const,
  ch3: [0.64, 0.71, 1, 1] as const,
};

// Progress thresholds for the looping finale video (clip 2) handover.
// ARM: clip 2 starts rolling invisibly so its decoder is warm before the
// dissolve — calling play() exactly when the fade begins stalls the first
// frames mid-crossfade. ON: dissolve begins. OFF: below this (with
// hysteresis so wiggling around the boundary doesn't flicker) clip 2 pauses
// and resets, revealing the live scrub again.
const VIDEO2_ARM = 0.54;
const VIDEO2_ON = 0.6;
const VIDEO2_OFF = 0.5;
const CROSSFADE_S = 1.4;

function trapezoid(p: number, [a, b, c, d]: readonly [number, number, number, number]) {
  if (c === d) {
    if (p <= a) return 0;
    if (p < b) return (p - a) / (b - a);
    return 1;
  }
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p <= c) return 1;
  return 1 - (p - c) / (d - c);
}

const romanByChapter = ['I', 'I', 'II', 'III'];

export default function ScrollHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2Ref = useRef<HTMLDivElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const chapterLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const video2 = video2Ref.current;
    if (!section || !video || !video2) return;

    const chapters = [
      { el: ch1Ref.current, win: WINDOWS.ch1 },
      { el: ch2Ref.current, win: WINDOWS.ch2 },
      { el: ch3Ref.current, win: WINDOWS.ch3 },
    ].map((c) => ({
      ...c,
      // ponytail: queried once here — re-querying per frame was a big jank source
      layers: c.el ? Array.from(c.el.querySelectorAll<HTMLElement>('[data-parallax]')) : [],
    }));

    // Hint the compositor which layers move, so transforms stay on the GPU.
    chapters.forEach(({ el, layers }) => {
      if (el) el.style.willChange = 'opacity';
      layers.forEach((l) => {
        l.style.willChange = 'transform';
      });
    });

    const circumference = 2 * Math.PI * 15.5;

    // Handover: clip 2 is armed early (playing invisibly so its decoder is
    // warm), then dissolves IN OVER clip 1 while clip 1 keeps moving
    // underneath (still scrubbed by the scroll). Nothing ever freezes or
    // cuts — the two blend as one continuous shot. Scrolling back below
    // VIDEO2_OFF pauses and resets clip 2, revealing the live scrub.
    let video2State: 'idle' | 'armed' | 'active' = 'idle';
    const updateVideoSwap = (progress: number) => {
      if (video2State === 'idle' && progress >= VIDEO2_ARM && video2.readyState >= 2) {
        // Arm: roll invisibly ahead of the dissolve so playback is already
        // smooth when the fade starts. Waits for enough decoded data
        // (readyState) so the fade never stalls on a cold decoder.
        video2State = 'armed';
        video2.currentTime = 0;
        video2.play().catch(() => {});
      } else if (video2State === 'armed' && progress >= VIDEO2_ON) {
        video2State = 'active';
        gsap.to(video2, {
          opacity: 1,
          duration: CROSSFADE_S,
          ease: 'power2.inOut',
          overwrite: true,
        });
      } else if (video2State !== 'idle' && progress <= VIDEO2_OFF) {
        video2State = 'idle';
        video2.pause();
        gsap.to(video2, {
          opacity: 0,
          duration: CROSSFADE_S * 0.6,
          ease: 'power2.inOut',
          overwrite: true,
        });
      }
    };

    // Video scrub: never stack seeks. While the decoder is busy seeking we
    // only remember the latest target and jump there once 'seeked' fires —
    // queued currentTime writes are what makes scrubbing stutter. Runs even
    // while clip 2 is on top, so reversing the scroll reveals a live frame.
    let pendingTime: number | null = null;
    const seekVideo = (progress: number) => {
      const duration = video.duration;
      if (!duration || !Number.isFinite(duration)) return;
      const t = progress * duration;
      if (video.seeking) {
        pendingTime = t;
        return;
      }
      video.currentTime = t;
    };
    const onSeeked = () => {
      if (pendingTime !== null) {
        video.currentTime = pendingTime;
        pendingTime = null;
      }
    };
    video.addEventListener('seeked', onSeeked);

    const applyProgress = (progress: number) => {
      // 1. Dissolve between the story video and the looping finale.
      updateVideoSwap(progress);

      // 2. Scrub the hero video across chapters I–III.
      seekVideo(progress);

      // 3. Cross-fade + parallax each chapter based on where we are.
      let activeIndex = 0;
      chapters.forEach(({ el, layers, win }, i) => {
        if (!el) return;
        const opacity = trapezoid(progress, win);
        if (opacity > 0.01) activeIndex = i + 1;

        const [a, , , d] = win;
        const local = gsap.utils.clamp(0, 1, (progress - a) / (d - a || 1));
        const enterOffset = (1 - opacity) * 24;

        gsap.set(el, {
          opacity,
          y: opacity < 1 ? enterOffset : 0,
        });

        if (opacity > 0.01) {
          layers.forEach((layer) => {
            const speed = parseFloat(layer.dataset.parallax || '0.3');
            gsap.set(layer, { y: (local - 0.5) * speed * 160 });
          });
        }
      });

      // 4. Update the bonfire progress ring + roman-numeral chapter label.
      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = String(
          circumference * (1 - progress)
        );
      }
      if (chapterLabelRef.current) {
        chapterLabelRef.current.textContent = romanByChapter[activeIndex];
      }
    };

    let st: ScrollTrigger;

    const setup = () => {
      st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=300%',
        pin: true,
        // Higher = smoother/laggier follow of the raw scroll position.
        scrub: 1.2,
        anticipatePin: 1,
        onUpdate: (self) => applyProgress(self.progress),
      });
      // Paint the first frame immediately (progress 0) so nothing pops in.
      applyProgress(0);
    };

    if (video.readyState >= 1) {
      setup();
    } else {
      video.addEventListener('loadedmetadata', setup, { once: true });
    }

    return () => {
      st?.kill();
      video.removeEventListener('loadedmetadata', setup);
      video.removeEventListener('seeked', onSeeked);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-ash-950">
      {/* Scroll-scrubbed story video (Chapters I–III) */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/1.mp4"
        muted
        playsInline
        preload="auto"
      />
      {/* Finale video: dissolves over clip 1 at Chapter III and loops */}
      <video
        ref={video2Ref}
        className="absolute inset-0 h-full w-full object-cover opacity-0"
        src="/videos/2.mp4"
        muted
        loop
        playsInline
        preload="auto"
      />
      {/* Darken the video slightly so bone-white infographic text stays legible */}
      <div className="absolute inset-0 bg-ash-950/35" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(11,10,8,0.55) 0%, rgba(11,10,8,0.15) 22%, rgba(11,10,8,0.15) 78%, rgba(11,10,8,0.7) 100%)' }}
      />

      <ChapterLore ref={ch1Ref} />
      <ChapterBosses ref={ch2Ref} />
      <ChapterCovenants ref={ch3Ref} />

      <ProgressEmber ref={progressCircleRef} chapterRef={chapterLabelRef} />
    </section>
  );
}
