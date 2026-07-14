import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar, MapPin, Briefcase, CircleCheck } from 'lucide-react';
import { EXPERIENCE_DATA } from '../constants';

const ExperienceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCE_DATA[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="eyebrow">Engineering record</span>
          <h2 className="section-title">Systems built. Quality moved forward.</h2>
          <p className="section-copy mt-5">A progression from test execution to framework architecture, AI-enabled quality infrastructure, and hands-on backend engineering.</p>
        </motion.div>

        <div className="relative ml-3 space-y-5 border-l border-slate-700 md:ml-5">
          {EXPERIENCE_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-7 md:pl-11"
            >
              <div 
                className={`absolute left-[-6px] top-8 h-3 w-3 rounded-full border transition-colors duration-300 ${
                  expandedId === item.id ? 'border-primary bg-primary shadow-[0_0_14px_rgba(34,211,238,0.55)]' : 'border-slate-500 bg-background'
                }`} 
              />

              <article className={`qa-panel rounded-xl transition-all duration-300 ${expandedId === item.id ? 'border-primary/35' : ''}`}>
                <button
                  type="button"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={expandedId === item.id}
                  className="flex w-full flex-col gap-4 p-6 text-left md:flex-row md:items-start md:justify-between md:p-7"
                >
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-textMain">{item.role}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-sm text-textMuted">
                      <span className="flex items-center gap-1 font-semibold text-primary">
                        <Briefcase size={14} /> {item.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {item.location}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`shrink-0 text-textMuted transition-transform duration-300 ${expandedId === item.id ? 'rotate-180 text-primary' : ''}`} 
                  />
                </button>

                <AnimatePresence>
                  {expandedId === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden px-6 md:px-7"
                    >
                      <div className="border-t border-slate-700/60 pb-7 pt-6">
                        <p className="mb-5 leading-relaxed text-slate-300">{item.description}</p>
                        <ul className="space-y-3 mb-6">
                          {item.achievements.map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm md:text-base text-slate-400">
                              <CircleCheck size={15} className="mt-1 shrink-0 text-success" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {item.techStack.map(tech => (
                            <span key={tech} className="rounded border border-slate-700 bg-background px-2 py-1 font-mono text-xs text-primary/90">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
