import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useRouter } from '../router/Router';
import WorkspaceScene from './illustrations/WorkspaceScene';

interface WorkspaceAboutProps {
  onOpenResume: () => void;
}

export default function WorkspaceAbout({ onOpenResume }: WorkspaceAboutProps) {
  const { navigate } = useRouter();
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section-band section-band--cream" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Chapter 01 · The Workspace</span>
          <h2 id="about-heading" className="section-title">About Me</h2>
        </motion.div>

        <div className="workspace-layout">
          <motion.div
            className="workspace-visual-card"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <WorkspaceScene />
          </motion.div>

          <motion.div
            className="storybook-window"
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="storybook-window__bar" aria-hidden="true">
              <span className="dot dot--brown" />
              <span className="dot dot--green" />
              <span className="dot dot--navy" />
              <span className="storybook-window__filename">about-karthika.md</span>
            </div>

            <div className="storybook-window__body">
              <h3 className="storybook-window__heading">About Me</h3>

              <p className="storybook-window__text">
                I&apos;m Karthika Raja, a Computer Science and Engineering student passionate about
                technology, creative problem-solving, and building meaningful digital experiences. I
                enjoy turning ideas into practical solutions through{' '}
                <strong className="about-highlight">Web Development</strong> and{' '}
                <strong className="about-highlight">Artificial Intelligence</strong>.
              </p>

              <p className="storybook-window__text">
                I have a strong interest in developing modern, responsive websites and exploring how
                AI can make applications more useful and efficient. Currently, I&apos;m
                strengthening my <strong className="about-highlight">Machine Learning</strong>{' '}
                foundations and exploring AI Agents, AI integrations, and intelligent automation.
              </p>

              <p className="storybook-window__text">
                Alongside my technical learning, I provide freelance services in{' '}
                <strong className="about-highlight">Web Development</strong> and{' '}
                <strong className="about-highlight">AI Automation</strong>, helping individuals,
                startups, and businesses create professional websites, AI-powered chatbots, and
                customized automation solutions—with the goal of building technology that solves
                real-world problems.
              </p>

              <div className="education-plaque">
                <div className="education-plaque__icon" aria-hidden="true">
                  <GraduationCap size={22} />
                </div>
                <div className="education-plaque__info">
                  <span className="education-plaque__label">Education</span>
                  <strong className="education-plaque__degree">{PROFILE.education.degree}</strong>
                  <span className="education-plaque__college">
                    <MapPin size={14} aria-hidden="true" />
                    {PROFILE.education.college}
                  </span>
                  <span className="education-plaque__year">
                    CGPA: {PROFILE.education.cgpa}
                  </span>
                </div>
              </div>

              <div className="about-actions">
                <motion.a
                  href="/freelancing"
                  className="btn-story btn-story--primary btn-story--small"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/freelancing');
                  }}
                  whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                >
                  <span>Explore My Services</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </motion.a>

                <motion.button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-story btn-story--ghost btn-story--small"
                  whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>View Resume</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
