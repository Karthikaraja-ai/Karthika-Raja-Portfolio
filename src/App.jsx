import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IntroductionPanel from './components/IntroductionPanel';
import ContentsPanel from './components/ContentsPanel';
import ProjectGallery from './components/ProjectGallery';
import SkillsSection from './components/SkillsSection';
import ServicesSection from './components/ServicesSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain" aria-hidden="true" />
      <CustomCursor />
      <Navbar />

      <main className="editorial-container">
        {/* Top Presentation Spread: Hero + Intro + Contents */}
        <div className="top-spread">
          <HeroSection />
          <div className="top-right-stack">
            <IntroductionPanel />
            <ContentsPanel />
          </div>
        </div>

        {/* Selected Projects Asymmetrical 3-Column Grid */}
        <ProjectGallery />

        {/* Skills Presentation Board */}
        <SkillsSection />

        {/* Freelance Services */}
        <ServicesSection />

        {/* Experience, Achievements & Learning Journey */}
        <ExperienceSection />

        {/* Contact Board */}
        <ContactSection />

        {/* Editorial Footer */}
        <Footer />
      </main>
    </MotionConfig>
  );
}
