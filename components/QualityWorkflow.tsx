import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Bug, Gauge, PlayCircle } from 'lucide-react';
import { QA_WORKFLOW } from '../constants';

const icons = [Bot, PlayCircle, Bug, Gauge];

const QualityWorkflow: React.FC = () => {
  return (
    <section id="workflow" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <span className="eyebrow">Agentic quality loop</span>
            <h2 className="section-title">From product risk to actionable signal.</h2>
          </div>
          <p className="section-copy md:justify-self-end">
            I connect AI agents, automation frameworks, delivery tools, and observability into one feedback loop — reducing repetitive work while keeping engineering judgment in control.
          </p>
        </div>

        <div className="relative grid gap-4 lg:grid-cols-4">
          <div className="scan-line absolute left-[8%] right-[8%] top-9 hidden h-px lg:block" />
          {QA_WORKFLOW.map((stage, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1 }}
                className="qa-panel group rounded-xl p-6"
              >
                <div className="relative z-10 mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-background text-primary shadow-[0_0_22px_rgba(34,211,238,0.12)]">
                    <Icon size={21} />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-textMuted">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-textMain">{stage.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-textMuted">{stage.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {stage.tools.map((tool) => (
                    <span key={tool} className="rounded border border-slate-700 bg-background/70 px-2 py-1 font-mono text-[10px] text-slate-300">
                      {tool}
                    </span>
                  ))}
                </div>
                {index < QA_WORKFLOW.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-7 z-20 hidden text-primary lg:block" size={20} aria-hidden="true" />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QualityWorkflow;
