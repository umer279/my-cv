import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS_DATA } from '../constants';

const categories = [
  { id: 'automation', label: 'Testing Excellence' },
  { id: 'backend', label: 'Backend Development' },
  { id: 'languages', label: 'Languages' },
  { id: 'tools', label: 'AI, Infra & Tools' },
];

const SkillsCloud: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textMain">Knowledge Domains</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              className="bg-background border border-slate-700 rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS_DATA.filter(skill => skill.category === cat.id).map((skill, i) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1.5 text-sm bg-slate-800 text-slate-300 rounded-md border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsCloud;
