import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QualityWorkflow from './components/QualityWorkflow';
import SkillsCloud from './components/SkillsCloud';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectsGallery from './components/ProjectsGallery';
import ResumeDetails from './components/ResumeDetails';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-textMain selection:bg-primary selection:text-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <QualityWorkflow />
        <SkillsCloud />
        <ExperienceTimeline />
        <ProjectsGallery />
        <ResumeDetails />
      </main>
      <ContactFooter />
    </div>
  );
};

export default App;
