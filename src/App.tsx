import { useSmoothScroll } from './lib/smoothScroll';
import Intro from './components/sections/Intro';
import ScrollHero from './components/ScrollHero';
import Outro from './components/sections/Outro';

export default function App() {
  useSmoothScroll();

  return (
    <main className="relative">
      <Intro />
      <ScrollHero />
      <Outro />
    </main>
  );
}
