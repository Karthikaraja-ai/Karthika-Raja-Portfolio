import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        marginTop: 64,
        padding: '28px 0 44px 0',
        borderTop: '1px solid rgba(19, 34, 43, 0.14)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span className="font-display" style={{ fontSize: '1.3rem', color: 'var(--paper-ink)', letterSpacing: '0.03em' }}>
          {PROFILE.name.toUpperCase()}
        </span>
        <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: 'var(--paper-muted)' }}>
          {PROFILE.role} // {PROFILE.edition}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <button
          type="button"
          onClick={scrollToTop}
          className="nav-cta"
          style={{ border: 'none', cursor: 'pointer' }}
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp size={14} strokeWidth={1.75} />
        </button>
      </div>
    </footer>
  );
}
