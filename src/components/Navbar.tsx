import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm border-gray-200' 
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 border-2 flex items-center justify-center transition-colors ${isScrolled ? 'border-primary' : 'border-white'}`}>
              <span className={`font-serif font-bold text-xl leading-none ${isScrolled ? 'text-primary' : 'text-white'}`}>
                VM
              </span>
            </div>
            <div className={`flex flex-col ${isScrolled ? 'text-primary' : 'text-white'}`}>
              <span className="font-serif font-bold text-lg md:text-xl leading-none tracking-wide">
                VM ENGINEERS
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-80">
                & Contractors
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-semibold tracking-wider uppercase transition-colors hover:text-accent ${
                  isScrolled ? 'text-text' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button className={`px-6 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all border ${
              isScrolled 
                ? 'bg-primary text-white border-primary hover:bg-white hover:text-primary' 
                : 'bg-white text-primary border-white hover:bg-transparent hover:text-white'
            }`}>
              Get in Touch
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden p-2 ${isScrolled ? 'text-primary' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 items-center mt-12">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-primary hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="mt-8 px-8 py-4 bg-primary text-white text-sm font-semibold tracking-wider uppercase w-full max-w-xs border border-primary hover:bg-white hover:text-primary transition-colors">
                Get in Touch
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
