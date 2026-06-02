import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="noise-layer pointer-events-none fixed inset-0 -z-10" />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <footer className="border-t border-white/10 bg-ink px-6 py-8 text-center text-sm text-soft">
        <p>ASRORI.DEV - AI Agent Builder & Web3 Developer</p>
      </footer>
    </main>
  );
}
