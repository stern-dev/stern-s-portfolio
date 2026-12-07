import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, X, Layers, CheckCircle2 } from 'lucide-react';

import kdriveImg from '../assets/images/kdrive_marketplace_1796620171269.jpg';
import nyumbaflowImg from '../assets/images/nyumbaflow_dashboard_1796620172454.jpg';
import mobileBankingImg from '../assets/images/mobile_banking_app_1796620171909.jpg';
import aiCloudImg from '../assets/images/ai_cloud_pipeline_1796620171596.jpg';

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = 'All' | 'Web Platforms' | 'Mobile Apps' | 'Systems & Cloud';

interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  description: string;
  architectureSummary: string;
  highlights: string[];
  tech: string[];
  image: string;
  github: string;
}

const categories: ProjectCategory[] = [
  'All',
  'Web Platforms',
  'Mobile Apps',
  'Systems & Cloud',
];

const projects: Project[] = [
  {
    id: 'kdrive',
    title: 'K-Drive Automotive Marketplace',
    category: 'Web Platforms',
    year: '2025',
    description:
      'Full-stack vehicle marketplace with real-time dealer inventory search, financing estimators, and integrated payment checkout.',
    architectureSummary:
      'Built with a React TypeScript frontend paired with a Django REST and PostgreSQL backend, featuring indexed multi-facet vehicle search and Stripe checkout webhooks.',
    highlights: [
      'Sub-150ms indexed vehicle search across make, trim, and mileage filters',
      'Idempotent Stripe checkout and reservation state machine',
      'Role-scoped dealer inventory management portal',
    ],
    tech: ['React', 'Django', 'PostgreSQL', 'Stripe'],
    image: kdriveImg,
    github: 'https://github.com/stern-dev',
  },
  {
    id: 'nyumbaflow',
    title: 'NyumbaFlow Property Dashboard',
    category: 'Web Platforms',
    year: '2025',
    description:
      'Property operations and revenue analytics platform enabling owners and agents to track leases, occupancy, and automated rent reconciliation.',
    architectureSummary:
      'Modular React + TypeScript analytics interface backed by real-time ledger syncing, custom data visualizations, and role-based tenant/agent views.',
    highlights: [
      'Real-time occupancy and rent collection telemetry across unit portfolios',
      'Automated invoice reminders and payment reconciliation logs',
      'Clean responsive layout built for both desktop managers and field agents',
    ],
    tech: ['React', 'TypeScript', 'D3.js', 'Firebase'],
    image: nyumbaflowImg,
    github: 'https://github.com/stern-dev',
  },
  {
    id: 'titan-banking',
    title: 'Cross-Platform Mobile Banking App',
    category: 'Mobile Apps',
    year: '2024',
    description:
      'Mobile-first financial application featuring instant peer transfers, biometric session locks, and real-time spending breakdowns.',
    architectureSummary:
      'Cross-platform mobile client powered by a Node.js transaction gateway with strict token rotation, encrypted storage, and optimistic balance updates.',
    highlights: [
      'Biometric authentication and short-lived signed session tokens',
      'Instant transaction ledger with category-level analytics',
      'Offline-resilient request queueing for low-bandwidth networks',
    ],
    tech: ['React Native', 'Node.js', 'MongoDB', 'TypeScript'],
    image: mobileBankingImg,
    github: 'https://github.com/stern-dev',
  },
  {
    id: 'ai-cloud-pipeline',
    title: 'Modular AI & Cloud Automation Engine',
    category: 'Systems & Cloud',
    year: '2026',
    description:
      'Distributed backend pipeline orchestrating document ingestion, AI classification workers, and containerized microservice scaling.',
    architectureSummary:
      'Dockerized Node.js and Python workers coordinated via Redis queues behind an authenticated API gateway with automated health telemetry.',
    highlights: [
      'Containerized service isolation with automated zero-downtime rollouts',
      'Structured LLM extraction pipeline with deterministic schema validation',
      'Centralized audit logging and rate-limited API gateway',
    ],
    tech: ['Docker', 'Node.js', 'Redis', 'AWS'],
    image: aiCloudImg,
    github: 'https://github.com/stern-dev',
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const handleStartSimilar = () => {
    setSelectedProject(null);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC] dark:bg-[#070B12]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Filter Controls */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
              Recent engineering projects
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Production builds across web marketplaces, operational dashboards, mobile fintech, and cloud automation. Select any card to inspect architecture notes.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl glass-panel self-start lg:self-auto"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-cyan-600 text-white dark:bg-cyan-400 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1"
            >
              {/* Media Preview */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800/70">
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-cyan-400 p-6">
                    <Layers className="w-8 h-8 mb-2" />
                    <span className="font-display text-base font-semibold text-white">
                      {project.title}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12]/65 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
                />

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-100">
                  <span>{project.category}</span>
                  <span className="font-mono tabular-nums text-cyan-300">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Card Body (Zero-Pill Metadata) */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2.5">
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.tech.join(' · ')}
                  </p>
                  <span className="text-xs font-medium text-cyan-700 dark:text-cyan-400 whitespace-nowrap">
                    Inspect details
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/stern-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-panel glass-panel-hover text-sm font-semibold text-slate-900 dark:text-white"
          >
            <Github className="w-4 h-4 text-cyan-700 dark:text-cyan-400" />
            Explore All Repositories on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700/60 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/75 text-white hover:bg-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-cyan-400">
                  <Layers className="w-10 h-10" />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span className="font-medium text-cyan-700 dark:text-cyan-400">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3"
              >
                {selectedProject.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {selectedProject.architectureSummary}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Key Engineering Outcomes
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  Technology Stack
                </p>
                <p className="font-mono text-sm text-slate-800 dark:text-slate-200">
                  {selectedProject.tech.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 text-sm font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Source
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleStartSimilar}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel glass-panel-hover text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Discuss a Similar Build
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
