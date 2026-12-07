import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const technologies = {
  frontend: [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'TypeScript', icon: 'TS' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'Flutter', icon: 'F' },
  ],
  backend: [
    { name: 'Node.js', icon: '🟢' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Redis', icon: '🔴' },
    { name: 'Django', icon: '🌐' },
  ],
  tools: [
    { name: 'Docker', icon: '🐳' },
    { name: 'AWS', icon: '☁️' },
    { name: 'Git', icon: '📦' },
    { name: 'Figma', icon: '🎭' },
  ],
};

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const categories = categoriesRef.current.filter(Boolean);

    if (!section || !header || categories.length === 0) return;

    const ctx = gsap.context(() => {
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

      categories.forEach((cat, index) => {
        gsap.fromTo(cat,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cat,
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
      id="tech"
      className="relative w-full py-20 px-6 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <p className="text-sm font-medium text-purple-600 uppercase tracking-wider mb-2">
            MY TOOLKIT
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tech Stack
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Technologies I use to bring ideas to life. Always learning, always evolving.
          </p>
        </div>

        {/* Tech Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Frontend */}
          <div
            ref={el => { categoriesRef.current[0] = el; }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-3 h-3 bg-purple-500 rounded-full" />
              Frontend
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.frontend.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div
            ref={el => { categoriesRef.current[1] = el; }}
            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full" />
              Backend
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.backend.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div
            ref={el => { categoriesRef.current[2] = el; }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full" />
              Tools & DevOps
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.tools.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
