import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Fixed Navigation Bar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="flex items-center justify-between px-6 lg:px-16">
          {/* Logo */}
          <a 
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-purple-700' : 'text-white'
            }`}
          >
            STERN
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`text-sm font-medium transition-colors duration-300 hover:text-purple-500 ${
                  isScrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Download CV Button */}
            <a 
              href="https://github.com/stern-dev"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                isScrolled 
                  ? 'bg-purple-600 text-white hover:bg-purple-700' 
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              <Download className="w-4 h-4" />
              GitHub
            </a>

            {/* Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
                isScrolled 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'bg-white/20 text-white'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[200] bg-purple-900 transition-all duration-500 ${
          isOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="relative w-full h-full flex flex-col items-center justify-center px-6">
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-5 right-6 flex items-center justify-center w-10 h-10 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors duration-300"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo */}
          <div className="absolute top-5 left-6">
            <span className="text-xl font-bold text-white tracking-tight">
              STERN
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-2xl font-semibold text-white transition-all duration-300 hover:text-purple-300"
                style={{
                  transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact Info */}
          <div 
            className="absolute bottom-10 left-6 right-6 flex flex-col items-center gap-2"
            style={{
              transitionDelay: isOpen ? '250ms' : '0ms',
              opacity: isOpen ? 1 : 0,
            }}
          >
            <a 
              href="mailto:sternomolo@gmail.com"
              className="text-sm text-purple-300 hover:text-white transition-colors duration-300"
            >
              sternomolo@gmail.com
            </a>
            <a 
              href="tel:+254719243935"
              className="text-sm text-purple-300 hover:text-white transition-colors duration-300"
            >
              +254 719 243 935
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
