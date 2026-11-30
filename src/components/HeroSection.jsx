import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SocialLinks from './SocialLinks';

export default function HeroSection() {
  const boardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const charX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const charY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const textX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (e) => {
    if (!boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.section
      ref={boardRef}
      id="top"
      aria-label="Hero portfolio cover"
      className="board-panel hero-board"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-spotlight" aria-hidden="true" />

      {/* Top Editorial Markings */}
      <div className="hero-top-meta">
        <span>{PROFILE.edition}</span>
        <span>B.E. CSE — AI &amp; Web</span>
      </div>

      {/* Main Cover Stage */}
      <div className="hero-stage">
        <motion.div className="hero-wordmark-wrap" style={{ x: textX, y: textY }}>
          <div className="hero-wordmark-row">
            <h1 className="hero-title-giant" aria-label="Karthika Raja">
              {PROFILE.firstName}
            </h1>
            <span className="hero-title-giant" aria-hidden="true">
              {PROFILE.lastName}
            </span>
          </div>
        </motion.div>

        {/* 3D Character positioned in front of and partially overlapping the typography */}
        <motion.div
          className="hero-character-wrap"
          style={{ x: charX, y: charY }}
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="/assets/hero-character.png"
            alt="3D stylized developer character representing Karthika Raja"
            className="hero-character-img"
            width={194}
            height={532}
          />
        </motion.div>

        {/* Bottom Subtitle & Intro Strip */}
        <div className="hero-subtitle-bar">
          <div>
            <div className="hero-role">{PROFILE.role}</div>
            <p className="hero-tagline" style={{ marginTop: 6 }}>
              {PROFILE.tagline}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <SocialLinks variant="compact" />
            <a href="#projects" className="btn-ghost-panel">
              Explore selected works
              <ArrowDownRight size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
