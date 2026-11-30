import { motion } from 'framer-motion';
import { CONTENTS_ITEMS } from '../data/portfolioData';

export default function ContentsPanel() {
  return (
    <motion.section
      aria-label="Portfolio contents navigation"
      className="board-panel contents-board"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          paddingBottom: 8,
        }}
      >
        <h2
          className="font-display"
          style={{ fontSize: '1.8rem', margin: 0, letterSpacing: '0.04em' }}
        >
          CONTENTS
        </h2>
        <span className="font-mono-tech" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
          INDEX 01–06
        </span>
      </div>

      <div className="contents-grid">
        {CONTENTS_ITEMS.map((item) => (
          <a key={item.num} href={item.href} className="content-index-link">
            <span className="content-index-num">{item.num}</span>
            <span className="content-index-label">{item.label}</span>
          </a>
        ))}
      </div>
    </motion.section>
  );
}
