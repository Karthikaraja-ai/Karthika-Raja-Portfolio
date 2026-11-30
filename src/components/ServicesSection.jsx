import { motion } from 'framer-motion';
import { Globe, MessageSquareCode, Workflow, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

function ServiceVisual({ type }) {
  if (type === 'web') {
    return (
      <div
        style={{
          padding: 12,
          background: 'rgba(4, 19, 27, 0.56)',
          border: '1px solid rgba(56, 228, 255, 0.16)',
          borderRadius: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.28)' }} />
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.28)' }} />
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#38e4ff' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 8 }}>
          <div style={{ height: 42, background: 'rgba(56, 228, 255, 0.14)', border: '1px solid rgba(56, 228, 255, 0.28)', borderRadius: 2 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ height: 18, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }} />
            <div style={{ height: 18, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }} />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'chatbot') {
    return (
      <div
        style={{
          padding: 12,
          background: 'rgba(4, 19, 27, 0.56)',
          border: '1px solid rgba(56, 228, 255, 0.16)',
          borderRadius: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-end',
            padding: '5px 10px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 2,
            fontSize: '0.7rem',
            color: 'var(--text-secondary)',
          }}
        >
          How can an assistant help my users?
        </div>
        <div
          style={{
            alignSelf: 'flex-start',
            padding: '6px 10px',
            background: 'rgba(56, 228, 255, 0.14)',
            borderLeft: '2px solid #38e4ff',
            borderRadius: 2,
            fontSize: '0.7rem',
            color: '#dff9ff',
          }}
        >
          Guided conversational flows &amp; instant answers.
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: 12,
        background: 'rgba(4, 19, 27, 0.56)',
        border: '1px solid rgba(56, 228, 255, 0.16)',
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
      }}
    >
      {['Trigger', 'AI Step', 'Action'].map((step, i) => (
        <div
          key={step}
          style={{
            flex: 1,
            padding: '10px 6px',
            textAlign: 'center',
            background: i === 1 ? 'rgba(56, 228, 255, 0.16)' : 'rgba(255,255,255,0.06)',
            border: i === 1 ? '1px solid rgba(56, 228, 255, 0.45)' : '1px solid rgba(255,255,255,0.1)',
            borderRadius: 2,
            fontSize: '0.7rem',
            fontFamily: 'var(--font-mono)',
            color: i === 1 ? '#dff9ff' : 'var(--text-secondary)',
          }}
        >
          {step}
        </div>
      ))}
    </div>
  );
}

const SERVICE_ICONS = {
  web: Globe,
  chatbot: MessageSquareCode,
  automation: Workflow,
};

export default function ServicesSection() {
  return (
    <section id="services" className="section-block" aria-labelledby="services-heading">
      <div className="section-header-row">
        <div>
          <div className="section-kicker">05 // FREELANCE OFFERINGS</div>
          <h2 id="services-heading" className="section-heading">
            FREELANCE SERVICES
          </h2>
        </div>
        <span className="font-mono-tech" style={{ fontSize: '0.78rem', color: 'var(--paper-muted)' }}>
          AVAILABLE FOR COLLABORATIONS &amp; PROJECTS
        </span>
      </div>

      <div className="services-grid">
        {SERVICES.map((service, index) => {
          const Icon = SERVICE_ICONS[service.visual] || Globe;
          return (
            <motion.article
              key={service.id}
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
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#8be9f8' }}>
                    SERVICE {service.number}
                  </span>
                  <Icon size={20} strokeWidth={1.6} color="#38e4ff" />
                </div>

                <h3
                  className="font-display"
                  style={{ margin: 0, fontSize: '1.9rem', lineHeight: 1, color: 'var(--text-warm)' }}
                >
                  {service.title}
                </h3>

                <ServiceVisual type={service.visual} />

                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  {service.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {service.deliverables.map((item) => (
                    <span key={item} className="tag-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <a
                  href="#contact"
                  className="btn-cyan"
                  style={{ width: '100%' }}
                >
                  Inquire about {service.title}
                  <ArrowRight size={15} strokeWidth={2} />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
