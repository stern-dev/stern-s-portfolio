import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Database,
  Server,
  Cloud,
  Box,
  GitBranch,
  Smartphone,
  LayoutGrid,
  Layers,
  Cpu,
  Terminal,
  type LucideIcon,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type StackFilter = 'All' | 'Frontend' | 'Backend' | 'Cloud & DevOps';

interface TechItem {
  name: string;
  layer: Exclude<StackFilter, 'All'>;
  role: string;
  icon: LucideIcon;
}

const filterTabs: StackFilter[] = ['All', 'Frontend', 'Backend', 'Cloud & DevOps'];

const stackItems: TechItem[] = [
  { name: 'React', layer: 'Frontend', role: 'Component UI', icon: Code2 },
  { name: 'Next.js', layer: 'Frontend', role: 'SSR & Routing', icon: LayoutGrid },
  { name: 'TypeScript', layer: 'Frontend', role: 'Type Safety', icon: Terminal },
  { name: 'Tailwind CSS', layer: 'Frontend', role: 'Design Systems', icon: Layers },
  { name: 'Flutter', layer: 'Frontend', role: 'Cross-Platform', icon: Smartphone },
  { name: 'Node.js', layer: 'Backend', role: 'API Runtime', icon: Server },
  { name: 'Django', layer: 'Backend', role: 'Web Framework', icon: Cpu },
  { name: 'PostgreSQL', layer: 'Backend', role: 'Relational DB', icon: Database },
  { name: 'MongoDB', layer: 'Backend', role: 'Document Store', icon: Database },
  { name: 'Redis', layer: 'Backend', role: 'Cache & Queues', icon: Server },
  { name: 'Docker', layer: 'Cloud & DevOps', role: 'Containers', icon: Box },
  { name: 'AWS', layer: 'Cloud & DevOps', role: 'Cloud Infra', icon: Cloud },
  { name: 'Git', layer: 'Cloud & DevOps', role: 'Version Control', icon: GitBranch },
  { name: 'Figma', layer: 'Cloud & DevOps', role: 'UI Prototyping', icon: LayoutGrid },
];

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<StackFilter>('All');

  const visibleItems =
    activeTab === 'All'
      ? stackItems
      : stackItems.filter((item) => item.layer === activeTab);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;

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
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tech"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC] dark:bg-[#070B12]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header & Filter Switcher */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
              Toolkit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
              Technologies &amp; engineering stack
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Proven languages, frameworks, and cloud infrastructure tools selected for stability and speed.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technologies by layer"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl glass-panel self-start lg:self-auto"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-cyan-600 text-white dark:bg-cyan-400 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Architectural Stack Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {visibleItems.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {tech.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {tech.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
