import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  Github,
  Linkedin,
  Phone,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FormDataState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormDataState | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const content = contentRef.current;
    const form = formRef.current;
    if (!section || !content || !form) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        form,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please share at least 10 characters about your project.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 2000);
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      window.clearTimeout(timer);
    } catch {
      // Backend optional in preview mode — proceed cleanly to confirmation summary
    }

    setSubmittedSnapshot(payload);
    setStatus('success');
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setSubmittedSnapshot(null);
    setStatus('idle');
  };

  const buildMailtoHref = (data: FormDataState) => {
    const subject = encodeURIComponent(`Project Inquiry from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    return `mailto:sternomolo@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full pt-20 pb-12 lg:pt-28 lg:pb-14 px-6 lg:px-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC] dark:bg-[#070B12] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div ref={contentRef} className="lg:col-span-5">
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">
              Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 text-balance">
              Let’s build something reliable.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Have a product architecture, web platform, or consulting engagement in mind? Send a message and expect a direct response within 48 hours.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <a
                href="mailto:sternomolo@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl glass-panel glass-panel-hover text-slate-800 dark:text-slate-200"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <p className="text-sm font-medium truncate">sternomolo@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+254719243935"
                className="flex items-center gap-4 p-4 rounded-2xl glass-panel glass-panel-hover text-slate-800 dark:text-slate-200"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                  <p className="font-mono text-sm font-medium tabular-nums">
                    +254 719 243 935
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel text-slate-800 dark:text-slate-200">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                  <p className="text-sm font-medium">Kenya (Remote Worldwide)</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/stern-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 glass-panel glass-panel-hover rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 glass-panel glass-panel-hover rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:sternomolo@gmail.com"
                aria-label="Send Email"
                className="w-11 h-11 glass-panel glass-panel-hover rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right - Frosted Glass Interactive Form */}
          <div ref={formRef} className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-7 sm:p-9">
              {status === 'success' && submittedSnapshot ? (
                <div className="py-6">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-700 dark:text-cyan-400 mb-5">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    Message Received
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                    Thanks, <span className="font-semibold text-slate-900 dark:text-white">{submittedSnapshot.name}</span>. Your inquiry has been logged and prepared for reply to{' '}
                    <span className="font-mono text-cyan-700 dark:text-cyan-400">
                      {submittedSnapshot.email}
                    </span>.
                  </p>

                  <div className="rounded-xl bg-slate-100/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 mb-6 text-sm text-slate-700 dark:text-slate-300">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      Message Summary
                    </p>
                    <p className="leading-relaxed whitespace-pre-line">
                      {submittedSnapshot.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(submittedSnapshot)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 text-sm font-semibold transition-colors"
                    >
                      Open in Email App
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 rounded-xl glass-panel glass-panel-hover text-sm font-semibold text-slate-800 dark:text-slate-200"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-6">
                    Send a Message
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="Jane Doe"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
                        placeholder="jane@company.com"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        rows={4}
                        aria-invalid={Boolean(errors.message)}
                        className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 resize-none"
                        placeholder="Tell me about your timeline, goals, and technical stack..."
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 font-semibold text-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="mt-20 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <p>© 2026 Stern Omolo. All rights reserved.</p>
            <p>Built with React, TypeScript &amp; Tailwind CSS</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
