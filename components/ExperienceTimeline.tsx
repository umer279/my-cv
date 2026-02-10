import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar, MapPin, Briefcase } from 'lucide-react';
import { EXPERIENCE_DATA } from '../constants';

const ExperienceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCE_DATA[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textMain">Professional Journey</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative border-l-2 border-slate-700 ml-4 md:ml-6 space-y-8">
          {EXPERIENCE_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div 
                className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
                  expandedId === item.id ? 'bg-primary border-primary shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-background border-slate-500'
                }`} 
              />

              <div 
                className={`bg-surface border ${expandedId === item.id ? 'border-primary/40' : 'border-slate-700'} rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-primary/40`}
                onClick={() => toggleExpand(item.id)}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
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
                    className={`text-textMuted transition-transform duration-300 ${expandedId === item.id ? 'rotate-180 text-primary' : ''}`} 
                  />
                </div>

                <AnimatePresence>
                  {expandedId === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 border-t border-slate-700/50 mt-4">
                        <p className="text-slate-300 mb-4 leading-relaxed">{item.description}</p>
                        <ul className="space-y-3 mb-6">
                          {item.achievements.map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm md:text-base text-slate-400">
                              <span className="text-primary mt-1.5">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {item.techStack.map(tech => (
                            <span key={tech} className="text-xs font-mono px-2 py-1 rounded bg-background border border-slate-700 text-primary/80">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
