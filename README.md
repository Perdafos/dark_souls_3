# Dark Souls III — Scroll Infographic

Infografis interaktif React + TypeScript + Tailwind + GSAP + Lenis. Video
fullscreen di-*scrub* (currentTime-nya diatur manual) mengikuti progress
scroll, dipin selama 3 layar penuh (300vh), dan selama itu 3 chapter
infografis (Lore → Bosses → Covenants) muncul bergantian dengan parallax.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

## Struktur

```
src/
  lib/smoothScroll.ts        # setup Lenis + sinkron ke GSAP ScrollTrigger
  components/
    ScrollHero.tsx            # section yang di-pin, scrub video, atur 3 chapter
    ui/
      ProgressEmber.tsx       # indikator progress (ring bara api) fixed di pojok
      EmberField.tsx          # partikel bara ambient (CSS-only, parallax lambat)
      Icons.tsx                # ikon svg orisinal (bukan aset dari game)
    chapters/
      ChapterLore.tsx          # Chapter I
      ChapterBosses.tsx        # Chapter II
      ChapterCovenants.tsx     # Chapter III
    sections/
      Intro.tsx                 # layar judul sebelum hero
      Outro.tsx                 # penutup + fact bar
  data/ds3Data.ts               # konten boss & covenant (teks orisinal)
public/videos/hero.mp4          # video referensi yang kamu upload, dipakai
                                 # sebagai video scrub (zoom-out eclipse → knight)
```

## Cara kerja mekanisme scroll-scrub

1. `ScrollHero` punya satu `<section class="h-screen">` sebagai *trigger*.
2. `ScrollTrigger.create({ trigger, start: 'top top', end: '+=300%', pin: true, scrub: 0.6 })`
   — ini yang bikin section itu "nempel" (pin) selama 3x tinggi layar scroll,
   sesuai requirement "video harus jalan selama 3 section".
3. Di `onUpdate`, `self.progress` (0 → 1 selama masa pin) dipakai untuk:
   - set `video.currentTime = progress * video.duration` → video jalan
     sesuai arah & kecepatan scroll (bisa maju-mundur kalau di-scroll ke atas).
   - hitung opacity tiap chapter lewat fungsi trapezoid (fade-in → hold →
     fade-out) sesuai jatah sepertiga masing-masing.
   - update posisi Y elemen `[data-parallax]` di dalam chapter yang lagi
     aktif → efek parallax multi-layar (judul, teks, kartu bergerak beda
     kecepatan).
   - update ring progress + angka romawi chapter di pojok kanan bawah.
4. `useSmoothScroll()` (di `App.tsx`) menghubungkan Lenis ke `gsap.ticker`
   dan memanggil `ScrollTrigger.update()` tiap kali Lenis scroll, supaya
   pin & scrub tetap presisi walau scroll-nya sudah "smooth"/inersia dari
   Lenis, bukan native scroll browser.

## Mengganti video

Ganti file `public/videos/hero.mp4` dengan video lain yang punya durasi
lebih panjang kalau mau gerakan lebih halus (video saat ini durasinya
pendek, jadi kalau scroll cepat, gerakan zoom-out-nya juga terasa cepat —
itu wajar karena currentTime memang mengikuti posisi scroll, bukan waktu
asli). Tidak perlu ubah kode apa pun, path-nya sudah fixed ke
`/videos/hero.mp4`.

## Catatan

Semua teks lore/boss/covenant di `ds3Data.ts` ditulis ulang dengan kata-kata
sendiri (bukan kutipan dari game), dan ikon-ikon di `Icons.tsx` dibuat dari
SVG orisinal — supaya tidak memakai aset berhak cipta dari Dark Souls III.
