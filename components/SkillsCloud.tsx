import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Boxes, CloudCog, TestTube2 } from 'lucide-react';
import { SKILLS_DATA } from '../constants';

const categories = [
  { id: 'ai-qa', label: 'AI-Augmented QA', description: 'Agentic planning, diagnosis, and SDLC automation.', icon: Bot },
  { id: 'testing', label: 'Test Engineering', description: 'Cross-layer confidence from UI to resilience.', icon: TestTube2 },
  { id: 'backend', label: 'Backend Engineering', description: 'Testable services, APIs, and data access.', icon: Boxes },
  { id: 'delivery', label: 'Delivery & Signals', description: 'Continuous testing and production feedback.', icon: CloudCog },
];

const SkillsCloud: React.FC = () => {
  return (
    <section id="skills" className="border-y border-slate-800/80 bg-surface/35 px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-3xl"
        >
          <span className="eyebrow">Capability matrix</span>
          <h2 className="section-title">Deep quality expertise. Broad engineering range.</h2>
          <p className="section-copy mt-5">A hands-on stack for designing tests, building systems, shipping continuously, and turning failures into useful engineering signals.</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {categories.map((cat, catIndex) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              className="qa-panel rounded-xl p-6 transition hover:-translate-y-1 hover:border-primary/35 md:p-7"
            >
              <div className="mb-6 flex items-start gap-4">
                <div className="rounded-lg border border-primary/25 bg-primary/10 p-3 text-primary"><cat.icon size={20} /></div>
                <div>
                  <h3 className="text-xl font-bold text-textMain">{cat.label}</h3>
                  <p className="mt-1 text-sm text-textMuted">{cat.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS_DATA.filter(skill => skill.category === cat.id).map((skill) => (
                  <span
                    key={skill.name}
                    className="cursor-default rounded-md border border-slate-700/80 bg-background/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-primary/40 hover:text-primary"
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
