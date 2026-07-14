import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Languages } from 'lucide-react';
import { CERTIFICATIONS, LANGUAGES } from '../constants';

const ResumeDetails: React.FC = () => {
  return (
    <section id="credentials" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="eyebrow">Verified foundations</span>
          <h2 className="section-title">Credentials & communication.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="qa-panel rounded-xl p-7"
          >
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-textMain">
              <Award size={18} />
              Certifications
            </h3>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="qa-panel rounded-xl p-7"
          >
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-textMain">
              <Languages size={18} />
              Spoken Languages
            </h3>
            <ul className="space-y-3">
              {LANGUAGES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResumeDetails;
