import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import ScrollHero from './components/ScrollHero';
import Intro from './components/Intro';
import ChapterSlider from './components/ChapterSlider';
import Philosophy from './components/Philosophy';
import Projects from './components/Projects';

export default function Home() {
  return (
    <div className="min-w-0 bg-background-50">
      <Navbar />
      <main>
        <ScrollHero />
        <Intro />
        <ChapterSlider />
        <Philosophy />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}