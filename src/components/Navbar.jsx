import React, { useState, useEffect } from 'react';
import { Menu, X, Map, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Collection', href: '#collection' },
    { name: 'Transformations', href: '#transformations' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Visit', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 100;
      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1));
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.slice(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'py-3 bg-glass border-b border-luxury-200/30 shadow-sm' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo & Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 transition-transform duration-500 group-hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <path d="M50 82C50 82 20 62 20 40C20 25 32 15 45 22C50 25 50 25 50 25C50 25 50 25 55 22C68 15 80 25 80 40C80 62 50 82 50 82Z" stroke="#c97d5b" strokeWidth="4" strokeLinejoin="round" />
                <circle cx="34" cy="40" r="5" fill="#c97d5b" />
                <circle cx="45" cy="30" r="5.5" fill="#c97d5b" />
                <circle cx="55" cy="30" r="5.5" fill="#c97d5b" />
                <circle cx="66" cy="40" r="5" fill="#c97d5b" />
                <path d="M50 48C45 48 40 52 40 58C40 64 45 68 50 68C55 68 60 64 60 58C60 52 55 48 50 48Z" fill="#c97d5b" opacity="0.85" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.12em] font-semibold text-primary-900 group-hover:text-luxury-600 transition-colors uppercase leading-none">
                Paws & Whiskers
              </span>
              <span className="text-[8px] tracking-[0.25em] text-luxury-500 uppercase leading-none mt-1">
                Luxury Pet Boutique
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 text-xs tracking-widest uppercase transition-colors duration-300 font-medium ${
                  activeSection === link.href.slice(1)
                    ? 'text-luxury-600'
                    : 'text-primary-900/75 hover:text-primary-900'
                }`}
              >
                {link.name}
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-luxury-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:+919876543211" 
              className="flex items-center gap-2 text-xs tracking-widest text-primary-800 hover:text-luxury-600 transition-colors font-medium uppercase"
            >
              <Phone size={14} className="text-luxury-500" />
              <span>Call Shop</span>
            </a>
            <a
              href="#contact"
              className="relative overflow-hidden group flex items-center gap-2 px-5 py-2.5 rounded-full border border-luxury-500 text-xs tracking-widest uppercase font-semibold text-luxury-500 hover:text-white transition-colors duration-300"
            >
              <span className="absolute inset-0 bg-luxury-600 transform scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500 ease-out z-0"></span>
              <Map size={13} className="z-10 group-hover:text-white" />
              <span className="z-10">Directions</span>
            </a>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-primary-900 hover:text-luxury-500 transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-30 bg-glass shadow-lg border-b border-luxury-200/50 p-6 lg:hidden flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm tracking-wider uppercase font-semibold pb-2 border-b border-luxury-100/50 ${
                    activeSection === link.href.slice(1)
                      ? 'text-luxury-600'
                      : 'text-primary-900/80'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            {/* Mobile Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="tel:+919876543211"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3 border border-primary-900/20 rounded-full text-xs font-semibold uppercase tracking-wider text-primary-900"
              >
                <Phone size={14} className="text-luxury-500" />
                <span>Call +91 98765 43211</span>
              </a>
              <a 
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3 bg-luxury-600 rounded-full text-xs font-semibold uppercase tracking-wider text-white hover:bg-luxury-700 transition-colors"
              >
                <Map size={14} />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
