import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Cpu, Activity, ArrowRight } from 'lucide-react';
import { PROJECTS_DATA } from '../constants';

const categoryIcons: Record<string, React.ReactNode> = {
  'Framework Design': <Cpu size={20} />,
  'Backend Dev': <Code2 size={20} />,
  'Tooling': <Activity size={20} />,
  'DevOps': <ExternalLink size={20} />,
};

const ProjectsGallery: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textMain">Impact Highlights</h2>
          <p className="text-textMuted max-w-2xl mx-auto">Selected initiatives spanning AI-augmented QA operations, automation architecture, and backend modernization.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-surface border border-slate-700 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-800 rounded-lg text-primary group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                    {categoryIcons[project.category] || <Code2 size={20} />}
                  </div>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">{project.category}</span>
                </div>

                <h3 className="text-2xl font-bold text-textMain mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-700/50 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium text-slate-300 bg-slate-800 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Decorative gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGallery;
