import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const personalInfo = [
  { label: 'Location', value: 'Kenya (Remote Worldwide)' },
  { label: 'Email', value: 'sternomolo@gmail.com' },
  { label: 'Phone', value: '+254 719 243 935' },
  { label: 'Availability', value: 'Open for Consulting' },
];

const skills = [
  { name: 'Web Architecture', percentage: 95 },
  { name: 'Backend & APIs', percentage: 90 },
  { name: 'Mobile Engineering', percentage: 85 },
  { name: 'UI/UX Systems', percentage: 80 },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const skillsEl = skillsRef.current;

    if (!section || !left || !right || !skillsEl) return;

    const progressBars = skillsEl.querySelectorAll('.progress-bar');

    if (prefersReducedMotion) {
      progressBars.forEach((bar, index) => {
        (bar as HTMLElement).style.width = `${skills[index]?.percentage || 0}%`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        left.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        right.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );

      progressBars.forEach((bar, index) => {
        const width = skills[index]?.percentage || 0;
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: width / 100,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: skillsEl,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC] dark:bg-[#070B12]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div ref={leftRef} className="lg:col-span-5">
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
              Background
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-5 text-balance">
              System design first, clean code always.
            </h2>

            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              I transform complex product requirements into structured, maintainable web and mobile architectures designed to scale cleanly under real-world demand.
            </p>

            {/* Primary Profile Action & Socials */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="https://github.com/stern-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 font-semibold text-sm transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                GitHub Profile
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 flex items-center justify-center rounded-xl glass-panel glass-panel-hover text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-11 h-11 flex items-center justify-center rounded-xl glass-panel glass-panel-hover text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="mailto:sternomolo@gmail.com"
                  aria-label="Email Stern Omolo"
                  className="w-11 h-11 flex items-center justify-center rounded-xl glass-panel glass-panel-hover text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Personal Info List (Clean Hairline Separators) */}
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-y border-slate-200/80 dark:border-slate-800/80">
              {personalInfo.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <span className="text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                  <span className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Philosophy & Core Competencies */}
          <div ref={rightRef} className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-7 sm:p-8 mb-6">
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-4">
                Engineering Philosophy
              </h3>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px]">
                <p>
                  With a foundation in Computer Science and hands-on delivery across full-stack web and mobile engineering, I architect production applications using TypeScript, React, Django, Flutter, and cloud-native infrastructure.
                </p>
                <p>
                  My portfolio spans AI-powered workflows, e-learning ecosystems, fintech interfaces, and automotive marketplaces. Driven by deep curiosity in cybersecurity, cloud engineering, and intelligent systems, I treat every build as deliberate systems design.
                </p>
              </div>
            </div>

            {/* Skills Grid */}
            <div ref={skillsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="glass-panel rounded-2xl p-6"
                >
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {skill.name}
                    </span>
                    <span className="font-mono text-lg font-semibold text-cyan-700 dark:text-cyan-400 tabular-nums">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="progress-bar h-full w-full origin-left bg-gradient-to-r from-cyan-600 to-sky-500 dark:from-cyan-400 dark:to-sky-400 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
