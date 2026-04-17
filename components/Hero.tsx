import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const roles = [
  "Senior Tester Automation",
  "AI-Augmented QA Engineer",
  "Agentic Testing Architect",
  "Backend Collaborator (Node.js)"
];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleType = () => {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        setDisplayedRole(prev => prev.substring(0, prev.length - 1));
      } else {
        setDisplayedRole(prev => currentRole.substring(0, prev.length + 1));
      }

      if (!isDeleting && displayedRole === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedRole === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const speed = isDeleting ? 50 : 100;
    const timer = setTimeout(handleType, speed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-slate-700 text-primary text-sm font-mono">
            <Terminal size={14} />
            <span>{PERSONAL_INFO.title}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-textMain">
            {PERSONAL_INFO.name}
          </h1>

          <div className="h-12 md:h-16 mb-8 flex items-center justify-center">
            <span className="text-2xl md:text-4xl text-textMuted font-light">I am a </span>
            <span className="text-2xl md:text-4xl text-primary font-bold ml-3 font-mono">
              {displayedRole}
              <span className="animate-pulse">|</span>
            </span>
          </div>

          <p className="text-lg md:text-xl text-textMuted max-w-2xl mx-auto leading-relaxed mb-10">
            {PERSONAL_INFO.summary}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#projects" className="px-8 py-3 bg-primary text-background font-bold rounded-lg hover:bg-primaryHover transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              View Work
            </a>
            <a href="#contact" className="px-8 py-3 bg-transparent border border-slate-600 text-textMain rounded-lg hover:border-primary hover:text-primary transition-colors">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-textMuted"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
