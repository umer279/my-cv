import React from 'react';
import { Mail, Github, Linkedin, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';

const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="bg-surface border-t border-slate-800 pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl font-bold text-textMain mb-6">Let's Connect</h2>
          <p className="text-textMuted mb-8 text-lg">
            Open to opportunities focused on AI-augmented QA architecture, test automation leadership, and backend engineering collaboration.
          </p>

          <div className="space-y-6">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 text-slate-300 hover:text-primary transition-colors group">
              <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-primary/20">
                <Mail className="text-primary" size={24} />
              </div>
              <span className="text-lg">{PERSONAL_INFO.email}</span>
            </a>
            
            <div className="flex items-center gap-4 text-slate-300 group">
              <div className="p-3 bg-slate-800 rounded-lg">
                <Phone className="text-primary" size={24} />
              </div>
              <span className="text-lg">{PERSONAL_INFO.phone}</span>
            </div>

            <div className="flex items-center gap-4 text-slate-300 group">
              <div className="p-3 bg-slate-800 rounded-lg">
                <MapPin className="text-primary" size={24} />
              </div>
              <span className="text-lg">{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <a href={SOCIAL_LINKS.find(l => l.name === 'LinkedIn')?.url || '#'} className="p-3 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all hover:-translate-y-1">
              <Linkedin size={20} />
            </a>
            <a href={SOCIAL_LINKS.find(l => l.name === 'GitHub')?.url || '#'} className="p-3 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all hover:-translate-y-1">
              <Github size={20} />
            </a>
          </div>
        </div>

        {/* Contact Form (Visual Only) */}
        {/* <form className="bg-background/50 p-8 rounded-2xl border border-slate-700" onSubmit={(e) => e.preventDefault()}>
          <h3 className="text-xl font-bold text-textMain mb-6">Send a Message</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
              <input type="text" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
              <input type="email" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="john@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Message</label>
              <textarea rows={4} className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="Tell me about your project..." />
            </div>

            <button className="w-full bg-primary text-background font-bold py-3 rounded-lg hover:bg-primaryHover transition-colors mt-2">
              Send Message
            </button>
          </div>
        </form> */}
      </div>

      <div className="text-center text-slate-600 text-sm mt-20 border-t border-slate-800 pt-8">
        <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default ContactFooter;
