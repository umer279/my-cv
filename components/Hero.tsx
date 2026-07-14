import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Download, ShieldCheck, Terminal } from 'lucide-react';
import { PERSONAL_INFO, PROOF_METRICS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-success/25 bg-success/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-success">
            <span className="status-dot" />
            Quality systems online
          </div>

          <p className="mb-4 font-mono text-sm font-bold uppercase tracking-[0.18em] text-primary">
            {PERSONAL_INFO.name} · {PERSONAL_INFO.title}
          </p>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] text-textMain sm:text-6xl lg:text-7xl">
            I build quality systems that{' '}
            <span className="bg-gradient-to-r from-primary via-teal-300 to-success bg-clip-text text-transparent">
              think, test, and act.
            </span>
          </h1>

          <p className="mb-9 mt-7 max-w-2xl text-lg leading-8 text-textMuted">
            {PERSONAL_INFO.summary}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-background shadow-[0_0_30px_rgba(34,211,238,0.18)] transition hover:bg-primaryHover">
              Explore engineering work <ArrowUpRight size={17} />
            </a>
            <a href="/CV_UMER_SHAHZAD_DAR_8.0.pdf" download="Umer_Shahzad_Dar_Technical_CV.pdf" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-surface/60 px-6 py-3 font-bold text-textMain transition hover:border-primary hover:text-primary">
              <Download size={17} /> Download technical CV
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-700/60 bg-slate-700/60 sm:grid-cols-4">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="bg-background/90 px-4 py-5">
                <div className="font-mono text-lg font-bold text-textMain">{metric.value}</div>
                <div className="mt-1 text-xs leading-5 text-textMuted">{metric.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="qa-panel rounded-2xl p-5 sm:p-7"
          aria-label="Quality pipeline status"
        >
          <div className="flex items-center justify-between border-b border-slate-700/70 pb-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-primary/25 bg-primary/10 p-2 text-primary"><Terminal size={18} /></div>
              <div>
                <div className="font-mono text-xs text-textMuted">qa-agent / release-gate</div>
                <div className="text-sm font-bold text-textMain">Autonomous quality run</div>
              </div>
            </div>
            <span className="rounded-full border border-success/25 bg-success/10 px-2.5 py-1 font-mono text-[10px] font-bold text-success">PASS</span>
          </div>

          <div className="space-y-3 py-6">
            {[
              ['Risk-based scenarios generated', '128'],
              ['Web · mobile · API checks', 'PASS'],
              ['Failure evidence correlated', 'READY'],
              ['Jira context package', 'SYNCED'],
            ].map(([label, value], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + index * 0.1 }}
                className="flex items-center justify-between rounded-lg border border-slate-700/60 bg-background/65 px-4 py-3"
              >
                <span className="flex items-center gap-3 text-sm text-slate-300"><CheckCircle2 size={15} className="text-success" />{label}</span>
                <span className="font-mono text-[11px] font-bold text-primary">{value}</span>
              </motion.div>
            ))}
          </div>

          <div className="rounded-xl border border-warning/20 bg-warning/5 p-4">
            <div className="flex gap-3">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-warning" />
              <div>
                <div className="text-sm font-bold text-textMain">Quality is an engineering system.</div>
                <p className="mt-1 text-xs leading-5 text-textMuted">Built into architecture, delivery pipelines, diagnostics, and production feedback — not added at the end.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
