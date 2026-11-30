import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

const EXP_ICONS = {
  codealpha: Briefcase,
  wecoders: Award,
  sih: Award,
  education: GraduationCap,
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block" aria-labelledby="experience-heading">
      <div className="section-header-row">
        <div>
          <div className="section-kicker">04 // MILESTONES &amp; JOURNEY</div>
          <h2 id="experience-heading" className="section-heading">
            EXPERIENCE &amp; ACHIEVEMENTS
          </h2>
        </div>
        <span className="font-mono-tech" style={{ fontSize: '0.78rem', color: 'var(--paper-muted)' }}>
          VERIFIED TIMELINE
        </span>
      </div>

      <div className="experience-grid">
        {EXPERIENCE_ITEMS.map((item, index) => {
          const Icon = EXP_ICONS[item.id] || Award;
          return (
            <motion.article
              key={item.id}
              className="board-panel board-panel-interactive"
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#8be9f8' }}>
                    {item.index} // {item.category}
                  </span>
                  <Icon size={18} strokeWidth={1.6} color="#38e4ff" />
                </div>

                <h3
                  className="font-display"
                  style={{ margin: '0 0 8px 0', fontSize: '1.7rem', lineHeight: 1.05, color: 'var(--text-warm)' }}
                >
                  {item.title}
                </h3>

                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  {item.detail}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {item.highlights.map((hl) => (
                  <span key={hl} className="tag-chip">
                    {hl}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
