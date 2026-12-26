import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, FileText, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import StoryWorldScene from './illustrations/StoryWorldScene';

interface HeroWorldProps {
  ready: boolean;
  onExplore: () => void;
  onOpenResume: () => void;
}

const STORY_STEPS = [
  {
    id: 'who-i-am',
    label: 'Who I Am',
    copy: 'An aspiring AI/ML Engineer passionate about Artificial Intelligence, Machine Learning, and building practical, intelligent solutions.',
  },
  {
    id: 'how-i-build',
    label: 'How I Build',
    copy: 'Combining my technical knowledge and problem-solving with effective AI-assisted coding to transform ideas into working applications.',
  },
  {
    id: 'what-i-explore',
    label: 'What I Explore',
    copy: 'Strengthening my Machine Learning foundations while actively learning AI Agents, Generative AI, API integrations, and emerging AI tools.',
  },
  {
    id: 'what-i-create',
    label: 'What I Create',
    copy: 'Practical AI-powered applications, responsive websites, and intelligent automation solutions built step by step.',
  },
  {
    id: 'freelance-work',
    label: 'My Freelance Work',
    copy: 'Providing Web Development and AI Automation services—helping individuals, startups, and businesses turn ideas into useful digital tools.',
  },
] as const;

export default function HeroWorld({ ready, onExplore, onOpenResume }: HeroWorldProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const reduce = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const currentStep = STORY_STEPS[activeStep];

  return (
    <section id="world" className="hero-world" aria-label="Introduction">
      <StoryWorldScene onHouseClick={onExplore} />

      <div className="container hero-world__content">
        <motion.div className="hero-story-card" {...reveal(0.1)}>
          <motion.div className="hero-story-card__eyebrow" {...reveal(0.2)}>
            <Sparkles size={14} aria-hidden="true" />
            <span>Interactive AI/ML Engineer Story</span>
          </motion.div>

          <motion.h1
            className="hero-story-card__name hero-story-card__name--kinetic"
            aria-label={PROFILE.name}
            initial="hidden"
            animate={ready ? 'visible' : 'hidden'}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.28 } },
            }}
          >
            {PROFILE.name.split(' ').map((word, index) => (
              <span className="hero-name-mask" key={`${word}-${index}`}>
                <motion.span
                  className="hero-name-word"
                  variants={{
                    hidden: { y: '110%', opacity: 0, rotate: 3 },
                    visible: {
                      y: '0%',
                      opacity: 1,
                      rotate: 0,
                      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p className="hero-story-card__title" {...reveal(0.36)}>
            {PROFILE.title}
          </motion.p>

          <motion.div className="hero-story-tabs" role="tablist" aria-label="Interactive AI/ML Engineer Story" {...reveal(0.42)}>
            {STORY_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(idx)}
                  className={`hero-story-tab ${isActive ? 'is-active' : ''}`}
                >
                  {step.label}
                </button>
              );
            })}
          </motion.div>

          <div className="hero-story-stage">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentStep.id}
                className="hero-story-card__intro"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {currentStep.copy}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.div className="hero-story-card__actions" {...reveal(0.52)}>
            <motion.button
              type="button"
              className="btn-story btn-story--primary"
              onClick={onExplore}
              whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <span>{PROFILE.ctaLabel}</span>
              <ArrowDown size={17} aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              onClick={onOpenResume}
              className="btn-story btn-story--ghost"
              whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
            >
              <FileText size={17} aria-hidden="true" />
              <span>View Resume</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
