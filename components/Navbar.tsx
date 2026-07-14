import React, { useState, useEffect } from 'react';
import { Download, Menu, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Quality Loop', href: '#workflow' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Credentials', href: '#credentials' },
  { name: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-slate-800 bg-background/90 py-3 backdrop-blur-xl' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <a href="#" className="text-xl font-bold text-textMain flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded border border-primary/30 bg-primary/10 font-mono text-primary">
            <ShieldCheck size={17} />
          </span>
          <span className="hidden sm:inline-block tracking-tight">
            {PERSONAL_INFO.name.split(' ')[0]} <span className="text-primary">/qa</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a 
            href="/CV_UMER_SHAHZAD_DAR_8.0.pdf"
            download="Umer_Shahzad_Dar_Technical_CV.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-primary/40 px-4 py-2 text-sm font-bold text-primary transition-all hover:bg-primary hover:text-background"
          >
            <Download size={14} /> CV
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="text-textMain lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-slate-700 bg-surface lg:hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  className="text-slate-300 hover:text-primary transition-colors py-2 block"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
                <a 
                  href="/CV_UMER_SHAHZAD_DAR_8.0.pdf"
                  download="Umer_Shahzad_Dar_Technical_CV.pdf"
                  className="flex items-center gap-2 py-2 font-bold text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  <Download size={15} /> Download technical CV
                </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
