import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Circle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const stats = statsRef.current;

    if (!section || !content || !image || !stats) return;

    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.fromTo(content.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.3
        }
      );

      gsap.fromTo(image,
        { x: 60, opacity: 0, scale: 0.9 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          delay: 0.5
        }
      );

      gsap.fromTo(stats,
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          delay: 0.8
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-screen gradient-purple overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full floating-shape opacity-60" />
      <div className="absolute top-40 left-[15%] w-6 h-6 border-2 border-white/30 rounded-full floating-shape-delayed" />
      <div className="absolute bottom-40 left-[8%] w-3 h-3 bg-pink-400 rounded-full floating-shape" />
      <div className="absolute top-32 right-[20%] w-8 h-8 border-2 border-yellow-400 rounded-full floating-shape-delayed" />

      {/* Curved Lines Decoration */}
      <svg className="absolute bottom-0 left-0 w-full h-40 opacity-20" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          d="M0,60 Q360,120 720,60 T1440,60"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        <path
          d="M0,80 Q360,140 720,80 T1440,80"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
        />
        <path
          d="M0,100 Q360,160 720,100 T1440,100"
          fill="none"
          stroke="white"
          strokeWidth="1"
        />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 w-full min-h-screen flex items-center px-6 lg:px-16 pt-24 pb-32">
        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div ref={contentRef} className="text-white">
            <p className="text-lg md:text-xl font-medium text-white/80 mb-2 tracking-wide">
              HELLO I AM
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Stern Omolo
            </h1>

            <p className="text-base md:text-lg text-white/70 mb-8 max-w-md">
              Full-Stack Developer, UI/UX Designer, and Problem Solver. Building modern, scalable, clean digital solutions.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                onClick={scrollToContact}
                className="group flex items-center gap-2 px-6 py-3 bg-white text-purple-700 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-white/20 hover:-translate-y-1"
              >
                <Play className="w-4 h-4" />
                Start Consulting
              </button>

              <div className="flex items-center gap-2 text-white/80">
                <Circle className="w-3 h-3 fill-green-400 text-green-400" />
                <span className="text-sm">Available for Freelance</span>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div ref={imageRef} className="relative">
              {/* Decorative Ring */}
              <div className="absolute -inset-4 border-4 border-yellow-400 rounded-full spin-slow opacity-80"
                style={{ borderStyle: 'dashed' }}
              />

              {/* Profile Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img
                  src="/hero-portrait.png"
                  alt="Stern Omolo"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Decorative Shapes */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-purple-900 font-bold text-lg">★</span>
              </div>

              <div className="absolute top-1/4 -left-8 w-6 h-6 border-2 border-white/50 rounded-full" />

              <div className="absolute bottom-8 -right-6 w-8 h-8 bg-pink-400 rounded-full opacity-80" />

              {/* Stats Card */}
              <div
                ref={statsRef}
                className="absolute -bottom-4 -left-8 bg-white rounded-2xl p-4 shadow-xl"
              >
                <p className="text-3xl font-bold text-purple-600">Numerous</p>
                <p className="text-xs text-gray-500">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
          <path
            d="M0,0 Q720,120 1440,0 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
