import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Globe, 
  Server, 
  Smartphone, 
  Palette, 
  Cpu,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'React, Next.js, and performant frontends built with modern best practices.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Server,
    title: 'Backend Systems',
    description: 'APIs, databases, and reliable infrastructure designed for scale.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Cross-platform builds with React Native that feel native.',
    color: 'from-pink-500 to-pink-600'
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Clean interfaces with accessible patterns that users love.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Cpu,
    title: 'AI & Automation',
    description: 'Smart features integrated responsibly to enhance productivity.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Server,
    title: 'Cloud Services',
    description: 'AWS, Docker, and scalable cloud infrastructure solutions.',
    color: 'from-cyan-500 to-cyan-600'
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !header || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(header,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards animation
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="relative w-full py-20 px-6 lg:px-16 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <p className="text-sm font-medium text-purple-600 uppercase tracking-wider mb-2">
            WHAT I DO
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={el => { cardsRef.current[index] = el; }}
                className="group relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
              >
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <a 
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 transition-all duration-300 group-hover:gap-3"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </a>

                {/* Hover Decoration */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
