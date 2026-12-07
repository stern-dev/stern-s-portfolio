import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Moon } from 'lucide-react';

import { ThemeProvider } from './context/ThemeContext';
import { useTheme } from './hooks/useTheme';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Work from './sections/Work';
import Process from './sections/Process';
import TechStack from './sections/TechStack';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

gsap.registerPlugin(ScrollTrigger);

function FloatingThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-11 h-11 rounded-xl glass-panel glass-panel-hover text-slate-700 dark:text-cyan-300 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

function PortfolioContent() {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#070B12] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navigation />

      <main className="relative">
        <Hero />
        <About />
        <Services />
        <Work />
        <Process />
        <TechStack />
        <Testimonials />
        <Contact />
      </main>

      <FloatingThemeToggle />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}

export default App;
