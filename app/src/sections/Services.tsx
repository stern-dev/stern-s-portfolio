import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Globe,
  Server,
  Smartphone,
  Layers,
  Cpu,
  Cloud,
  ArrowRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    index: '01',
    icon: Globe,
    title: 'Web Development',
    description:
      'High-performance React, Next.js, and TypeScript frontends engineered for speed, responsiveness, and accessibility.',
  },
  {
    index: '02',
    icon: Server,
    title: 'Backend Systems',
    description:
      'Resilient REST and GraphQL APIs, relational databases, and fault-tolerant architectures designed to scale.',
  },
  {
    index: '03',
    icon: Smartphone,
    title: 'Mobile Applications',
    description:
      'Cross-platform iOS and Android builds with Flutter and React Native delivering crisp native ergonomics.',
  },
  {
    index: '04',
    icon: Layers,
    title: 'UI/UX Engineering',
    description:
      'Cohesive design systems, clear visual hierarchy, and accessible interaction patterns built for real users.',
  },
  {
    index: '05',
    icon: Cpu,
    title: 'AI & Automation',
    description:
      'Practical LLM integrations, intelligent document pipelines, and workflow automation embedded securely.',
  },
  {
    index: '06',
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description:
      'Containerized deployments, CI/CD pipelines, and AWS/Docker environments optimized for reliability.',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !header || cards.length === 0) return;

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

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: index * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#0A101B]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
            Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 text-balance">
            End-to-end engineering services
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Focused technical execution from interface architecture to production cloud deployment.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="group glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors w-fit"
                >
                  Discuss this service
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
