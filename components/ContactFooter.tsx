import React from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';

const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="border-t border-slate-800 bg-surface/60 px-4 pb-10 pt-20">
      <div className="qa-panel mx-auto grid max-w-7xl gap-10 rounded-2xl p-7 md:grid-cols-[1.15fr_0.85fr] md:p-12">
        <div>
          <span className="eyebrow">Next quality challenge</span>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-[-0.04em] text-textMain md:text-5xl">
            Need a hands-on engineer to raise the quality signal?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">{PERSONAL_INFO.availability}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-background transition hover:bg-primaryHover">
              Start a conversation <ArrowUpRight size={17} />
            </a>
            <a href="/CV_UMER_SHAHZAD_DAR_8.0.pdf" download="Umer_Shahzad_Dar_Technical_CV.pdf" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-bold text-textMain transition hover:border-primary hover:text-primary">
              <Download size={17} /> Technical CV
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-slate-700/70 bg-background/60 p-6">
          <div className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">Contact channels</div>
          <div className="space-y-5">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="group flex items-center gap-3 text-slate-300 transition hover:text-primary">
              <Mail size={18} className="text-primary" /><span className="break-all">{PERSONAL_INFO.email}</span>
            </a>
            <a href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`} className="group flex items-center gap-3 text-slate-300 transition hover:text-primary">
              <Phone size={18} className="text-primary" /><span>{PERSONAL_INFO.phone}</span>
            </a>
            <div className="flex items-center gap-3 text-slate-300">
              <MapPin size={18} className="text-primary" /><span>{PERSONAL_INFO.location}</span>
            </div>
          </div>
          <div className="mt-7 flex gap-3 border-t border-slate-700/60 pt-5">
            <a aria-label="LinkedIn profile" target="_blank" rel="noreferrer" href={SOCIAL_LINKS.find(l => l.name === 'LinkedIn')?.url || '#'} className="rounded-lg border border-slate-700 p-3 text-textMuted transition hover:border-primary hover:text-primary">
              <Linkedin size={19} />
            </a>
            <a aria-label="GitHub profile" target="_blank" rel="noreferrer" href={SOCIAL_LINKS.find(l => l.name === 'GitHub')?.url || '#'} className="rounded-lg border border-slate-700 p-3 text-textMuted transition hover:border-primary hover:text-primary">
              <Github size={19} />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-2 border-t border-slate-800 pt-7 text-xs text-slate-600 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}</p>
        <p className="font-mono">Designed as a quality system · Milan, Italy</p>
      </div>
    </footer>
  );
};

export default ContactFooter;
