import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, PenTool, Code, TestTube, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { 
    icon: Search, 
    label: 'Discovery', 
    description: 'Understanding your goals and requirements',
    color: 'bg-blue-500'
  },
  { 
    icon: PenTool, 
    label: 'Design', 
    description: 'Crafting the user experience',
    color: 'bg-purple-500'
  },
  { 
    icon: Code, 
    label: 'Build', 
    description: 'Writing clean, scalable code',
    color: 'bg-pink-500'
  },
  { 
    icon: TestTube, 
    label: 'Test', 
    description: 'Ensuring quality and performance',
    color: 'bg-orange-500'
  },
  { 
    icon: Rocket, 
    label: 'Ship', 
    description: 'Launching to production',
    color: 'bg-green-500'
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const stepsEl = stepsRef.current;

    if (!section || !header || !stepsEl) return;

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

      const stepItems = stepsEl.querySelectorAll('.step-item');
      stepItems.forEach((item, index) => {
        gsap.fromTo(item,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stepsEl,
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
      id="process"
      className="relative w-full py-20 px-6 lg:px-16 bg-gradient-to-b from-purple-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <p className="text-sm font-medium text-purple-600 uppercase tracking-wider mb-2">
            HOW I WORK
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            My Process
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A proven approach that ensures every project delivers maximum value 
            with minimal friction.
          </p>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 rounded-full" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div 
                  key={step.label}
                  className="step-item relative flex flex-col items-center text-center"
                >
                  {/* Icon */}
                  <div className={`relative w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg z-10`}>
                    <Icon className="w-10 h-10 text-white" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-bold text-gray-900 shadow-md">
                      {index + 1}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.label}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
