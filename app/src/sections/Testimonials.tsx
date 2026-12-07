import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      'Stern turned complex product requirements into a calm, coherent platform. His architectural discipline and attention to detail are unmatched.',
    author: 'Product Lead',
    company: 'Fintech Startup',
    initials: 'PL',
    rating: 5,
  },
  {
    quote:
      'Working with Stern was a turning point for our release timeline. He delivered the full platform ahead of schedule and exceeded quality targets.',
    author: 'Chief Executive',
    company: 'E-Commerce Platform',
    initials: 'CE',
    rating: 5,
  },
  {
    quote:
      'Rare combination of strong backend systems thinking and clean frontend craft. Communication stayed transparent from kickoff through launch.',
    author: 'Chief Technology Officer',
    company: 'SaaS Company',
    initials: 'CT',
    rating: 5,
  },
];

export default function Testimonials() {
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
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: index * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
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
      id="testimonials"
      className="relative w-full py-20 lg:py-28 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#0A101B]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
            Client Feedback
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 text-balance">
            Trusted by product teams
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Perspectives from engineering leaders and founders I have partnered with.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="glass-panel rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
                    <Quote className="w-4 h-4" />
                  </div>

                  <div
                    className="flex gap-1"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-cyan-600 text-cyan-600 dark:fill-cyan-400 dark:text-cyan-400"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-[15px] mb-6">
                  “{testimonial.quote}”
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-mono text-xs font-semibold text-slate-800 dark:text-cyan-300">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
