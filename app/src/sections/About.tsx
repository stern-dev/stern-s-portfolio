import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Github, Linkedin, Twitter, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const personalInfo = [
  { label: 'Location:', value: 'Kenya' },
  { label: 'Email:', value: 'sternomolo@gmail.com' },
  { label: 'Phone:', value: '+254 719 243 935' },
  { label: 'Freelance:', value: 'Available' },
];

const skills = [
  { name: 'Web Development', percentage: 95 },
  { name: 'Backend Systems', percentage: 90 },
  { name: 'Mobile Apps', percentage: 85 },
  { name: 'UI/UX Design', percentage: 80 },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const skillsEl = skillsRef.current;

    if (!section || !left || !right || !skillsEl) return;

    const ctx = gsap.context(() => {
      // Left content animation
      gsap.fromTo(left.children,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Right content animation
      gsap.fromTo(right.children,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Skills animation
      const progressBars = skillsEl.querySelectorAll('.progress-bar');
      progressBars.forEach((bar, index) => {
        const width = skills[index]?.percentage || 0;
        gsap.fromTo(bar,
          { width: '0%' },
          {
            width: `${width}%`,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: skillsEl,
              start: 'top 80%',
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
      id="about"
      className="relative w-full py-20 px-6 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left Column */}
          <div ref={leftRef}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About Me
            </h2>

            <p className="text-gray-600 mb-8 leading-relaxed">
              I like creating impactful digital experiences that solve real problems.
              With expertise across the full stack, I transform complex requirements
              into elegant, maintainable solutions.
            </p>

            {/* Download CV & Social */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="https://github.com/stern-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full font-medium text-sm transition-all duration-300 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-600/30"
              >
                <Download className="w-4 h-4" />
                View GitHub
              </a>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/stern-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 hover:scale-110"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white transition-transform duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 text-white transition-transform duration-300 hover:scale-110"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="mailto:sternomolo@gmail.com"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white transition-transform duration-300 hover:scale-110"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Personal Info */}
            <div className="space-y-4">
              {personalInfo.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="w-24 text-sm font-medium text-gray-500">{item.label}</span>
                  <span className="text-sm text-gray-800 font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Skills */}
          <div ref={rightRef}>
            <p className="text-gray-600 mb-8 leading-relaxed">
              I build digital systems that solve real-world problems.

              With a background in Computer Science and experience in full-stack web and mobile development, I design and develop scalable applications using JavaScript, Django, Flutter, and modern cloud-ready architectures. My work includes AI-powered tools, e-learning systems, and automotive platforms built using structured, production-oriented approaches.

              I’m driven by curiosity in cybersecurity, cloud engineering, and intelligent systems — and I approach development not just as coding, but as system design
            </p>

            {/* Signature */}
            <div className="mb-8">
              <p className="text-2xl font-script text-purple-600 italic" style={{ fontFamily: 'cursive' }}>
                Stern Omolo
              </p>
            </div>

            {/* Skills Grid */}
            <div ref={skillsRef} className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-purple-50 rounded-2xl p-5 border border-purple-100"
                >
                  <p className="text-2xl font-bold text-purple-600 mb-1">
                    {skill.percentage}%
                  </p>
                  <p className="text-xs text-gray-600 mb-3">{skill.name}</p>
                  <div className="h-2 bg-purple-200 rounded-full overflow-hidden">
                    <div
                      className="progress-bar h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      style={{ width: '0%' }}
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
