import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Code2, Cpu, Activity, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';

const categoryIcons: Record<string, React.ReactNode> = {
  'Framework Design': <Cpu size={20} />,
  'Backend Dev': <Code2 size={20} />,
  'Tooling': <Activity size={20} />,
  'AI QA Ops': <Bot size={20} />,
};

const ProjectsGallery: React.FC = () => {
  return (
    <section id="projects" className="border-y border-slate-800/80 bg-surface/30 px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 grid gap-5 md:grid-cols-2 md:items-end"
        >
          <div>
            <span className="eyebrow">Selected systems</span>
            <h2 className="section-title">Engineering work with a quality outcome.</h2>
          </div>
          <p className="section-copy md:justify-self-end">Production initiatives spanning agentic QA operations, cross-platform automation, backend modernization, and enterprise test tooling.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="qa-panel group rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="rounded-lg border border-primary/25 bg-primary/10 p-3 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-background">
                    {categoryIcons[project.category] || <Code2 size={20} />}
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-textMuted">{project.category}</span>
                    <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-[10px] font-bold uppercase text-success">
                      <CheckCircle2 size={12} /> {project.status}
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-textMain mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="mb-6 flex-grow leading-relaxed text-textMuted">
                  {project.description}
                </p>

                <div className="mb-5 rounded-lg border border-success/15 bg-success/5 px-3 py-2.5 text-sm font-semibold text-slate-200">
                  <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-success">Outcome</span>
                  {project.outcome}
                </div>
                <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-700/50 pt-5">
                  {project.tags.map(tag => (
                    <span key={tag} className="rounded bg-background/80 px-2 py-1 font-mono text-[11px] text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGallery;
