import React from 'react';
import { motion } from 'framer-motion';
import { Award, Languages } from 'lucide-react';
import { CERTIFICATIONS, LANGUAGES } from '../constants';

const ResumeDetails: React.FC = () => {
  return (
    <section id="credentials" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textMain">Certifications & Languages</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="bg-surface border border-slate-700 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-primary mb-5 flex items-center gap-2">
              <Award size={18} />
              Certifications
            </h3>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-slate-300">
                  <span className="text-primary mt-1.5">•</span>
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
            className="bg-surface border border-slate-700 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-primary mb-5 flex items-center gap-2">
              <Languages size={18} />
              Spoken Languages
            </h3>
            <ul className="space-y-3">
              {LANGUAGES.map((item) => (
                <li key={item} className="flex items-start gap-2 text-slate-300">
                  <span className="text-primary mt-1.5">•</span>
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
