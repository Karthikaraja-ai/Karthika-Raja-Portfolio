import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function IntroductionPanel() {
  return (
    <motion.section
      id="introduction"
      aria-labelledby="intro-heading"
      className="board-panel intro-board"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: 10,
          }}
        >
          <h2
            id="intro-heading"
            className="font-display"
            style={{ fontSize: '2rem', margin: 0, letterSpacing: '0.03em' }}
          >
            INTRODUCTION
          </h2>
          <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            PROFILE // 01
          </span>
        </div>

        <div className="intro-grid">
          <div className="intro-portrait-frame">
            <img
              src="/assets/profile-portrait.jpg"
              alt="Portrait of Karthika Raja"
              width={424}
              height={532}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-warm)' }}>
                {PROFILE.name}
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.78rem',
                  color: 'var(--accent-cyan)',
                  marginTop: 4,
                }}
              >
                <GraduationCap size={14} strokeWidth={1.75} />
                <span>{PROFILE.degree}</span>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
              {PROFILE.bio}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
              {PROFILE.aspirations.map((item) => (
                <span key={item} className="tag-chip" style={{ color: '#dff9ff', borderColor: 'rgba(56, 228, 255, 0.25)' }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 16,
          paddingTop: 12,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px 14px',
          fontSize: '0.73rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <span>FOCUS:</span>
        {PROFILE.interests.map((interest) => (
          <span key={interest} style={{ color: 'var(--text-secondary)' }}>
            {interest}
          </span>
        ))}
      </div>
    </motion.section>
  );
}
