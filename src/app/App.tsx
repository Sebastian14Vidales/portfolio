import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GalaxyBackground } from './components/GalaxyBackground';
import { RocketScrollTop } from './components/RocketScrollTop';

export default function App() {
  return (
    <div className="min-h-screen text-slate-200 selection:bg-indigo-500/30">
      <GalaxyBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <RocketScrollTop />
    </div>
  );
}
