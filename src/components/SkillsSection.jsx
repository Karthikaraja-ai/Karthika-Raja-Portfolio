import { motion } from 'framer-motion';
import { Code2, Terminal, BrainCircuit, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS = {
  web: Code2,
  programming: Terminal,
  ai: BrainCircuit,
  frameworks: Layers,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <div className="section-header-row">
        <div>
          <div className="section-kicker">02 // TECHNICAL CAPABILITIES</div>
          <h2 id="skills-heading" className="section-heading">
            SKILLS &amp; STACK
          </h2>
        </div>
        <span className="font-mono-tech" style={{ fontSize: '0.78rem', color: 'var(--paper-muted)' }}>
          HONEST FOUNDATION &amp; ACTIVE LEARNING
        </span>
      </div>

      <div className="skills-board-grid">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = GROUP_ICONS[group.id] || Code2;
          return (
            <motion.div
              key={group.id}
              className="board-panel board-panel-interactive"
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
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
                    marginBottom: 14,
                    paddingBottom: 10,
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#8be9f8' }}>
                    {group.index}
                  </span>
                  <Icon size={18} strokeWidth={1.6} color="#38e4ff" />
                </div>

                <h3
                  className="font-display"
                  style={{
                    margin: '0 0 14px 0',
                    fontSize: '1.55rem',
                    letterSpacing: '0.02em',
                    color: 'var(--text-warm)',
                  }}
                >
                  {group.title}
                </h3>

                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  {group.items.map((skill) => {
                    const isLearning = skill.status === 'Currently learning';
                    return (
                      <li
                        key={skill.name}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '8px 10px',
                          background: 'rgba(4, 19, 27, 0.44)',
                          border: isLearning
                            ? '1px solid rgba(56, 228, 255, 0.35)'
                            : '1px solid rgba(255,255,255,0.08)',
                          borderRadius: 2,
                        }}
                      >
                        <span style={{ fontSize: '0.84rem', color: 'var(--text-warm)', lineHeight: 1.3 }}>
                          {skill.name}
                        </span>
                        <span
                          className="font-mono-tech"
                          style={{
                            fontSize: '0.65rem',
                            flexShrink: 0,
                            color: isLearning ? '#38e4ff' : 'var(--text-muted)',
                          }}
                        >
                          {skill.status}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
