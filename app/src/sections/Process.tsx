import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Layers, Code2, ShieldCheck, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    index: '01',
    icon: Compass,
    label: 'Discovery',
    description: 'Clarify system goals, constraints, and technical scope.',
  },
  {
    index: '02',
    icon: Layers,
    label: 'Architecture',
    description: 'Define data models, interface hierarchy, and API contracts.',
  },
  {
    index: '03',
    icon: Code2,
    label: 'Build',
    description: 'Implement modular, strongly typed frontend and backend code.',
  },
  {
    index: '04',
    icon: ShieldCheck,
    label: 'Verify',
    description: 'Audit edge cases, performance budgets, and security controls.',
  },
  {
    index: '05',
    icon: Rocket,
    label: 'Ship',
    description: 'Deploy cleanly to production with monitoring and documentation.',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const header = headerRef.current;
    const stepsEl = stepsRef.current;

    if (!section || !header || !stepsEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 82%',
            once: true,
          },
        }
      );

      const stepItems = stepsEl.querySelectorAll('.step-item');
      gsap.fromTo(
        stepItems,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepsEl,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#0A101B]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
            Methodology
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 text-balance">
            How projects move from idea to production
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            A structured five-stage engineering workflow built to keep scope clear, code maintainable, and launches predictable.
          </p>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.label}
                  className="step-item glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-cyan-700 dark:text-cyan-400 tabular-nums">
                        {step.index}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      {step.label}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
