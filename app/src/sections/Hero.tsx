import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ArrowDown, Sun, Moon, Terminal } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const heroMetrics = [
  { value: '15+', label: 'Production Systems Shipped' },
  { value: '5+ Yrs', label: 'Full-Stack & Cloud Craft' },
  { value: '99.9%', label: 'Target Uptime Architecture' },
  { value: '< 48h', label: 'Project Inquiry Response' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const metrics = metricsRef.current;

    if (!section || !content || !image || !metrics) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        image,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          delay: 0.2,
        }
      );

      gsap.fromTo(
        metrics.children,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.35,
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full pt-28 pb-16 lg:pt-36 lg:pb-24 px-6 lg:px-12 overflow-hidden bg-[#F8FAFC] dark:bg-[#070B12] obsidian-grid"
    >
      {/* Ambient Atmospheric Cyan Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[420px] h-[420px] rounded-full bg-sky-500/10 dark:bg-cyan-600/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Split Hero */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content */}
          <div
            ref={contentRef}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-4 tracking-wide">
              Full-Stack Engineer · Systems Architect · UI/UX Designer
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-slate-900 dark:text-white leading-[1.08] text-balance mb-6">
              Engineering clean, resilient digital systems.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-8">
              I’m <span className="font-semibold text-slate-900 dark:text-white">Stern Omolo</span> — a Computer Science graduate and software engineer crafting scalable web platforms, mobile applications, and cloud-ready backends built for clarity and speed.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel glass-panel-hover text-sm font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                Selected Work
                <ArrowDown className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl glass-panel glass-panel-hover text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                {isDark ? (
                  <>
                    <Sun className="w-4 h-4 text-cyan-400" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-cyan-700" />
                    Dark Mode
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Content - Frosted Architectural Portrait Frame */}
          <div ref={imageRef} className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[360px] lg:min-h-[440px] rounded-2xl glass-panel p-3 flex flex-col">
              <div className="relative flex-1 w-full rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-900">
                {!imgError ? (
                  <img
                    src="/hero-portrait.png"
                    alt="Stern Omolo — Full-Stack Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-cyan-400 p-6 text-center">
                    <Terminal className="w-10 h-10 mb-3" />
                    <span className="font-display text-lg font-semibold text-white">
                      Stern Omolo
                    </span>
                    <span className="text-sm text-slate-400">
                      Full-Stack Engineer
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12]/70 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                  <span className="font-medium">Nairobi, Kenya · Remote Worldwide</span>
                  <span className="font-mono text-cyan-300">Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Metrics Strip */}
        <div
          ref={metricsRef}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="glass-panel rounded-2xl px-6 py-5"
            >
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-cyan-700 dark:text-cyan-400 tabular-nums mb-1">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
