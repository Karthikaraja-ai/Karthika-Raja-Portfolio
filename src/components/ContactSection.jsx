import { motion } from 'framer-motion';
import SocialLinks from './SocialLinks';

export default function ContactSection() {
  return (
    <section id="contact" className="section-block" aria-labelledby="contact-heading">
      <div className="section-header-row">
        <div>
          <div className="section-kicker">06 // GET IN TOUCH</div>
          <h2 id="contact-heading" className="section-heading">
            LET&apos;S CONNECT
          </h2>
        </div>
        <span className="font-mono-tech" style={{ fontSize: '0.78rem', color: 'var(--paper-muted)' }}>
          OPEN TO FREELANCE &amp; AI/ML OPPORTUNITIES
        </span>
      </div>

      <motion.div
        className="board-panel"
        style={{ padding: 28 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <p style={{ margin: 0, maxWidth: 640, fontSize: '0.94rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            Have a project in mind or want to collaborate? Connect with me directly through my social platforms.
          </p>

          <SocialLinks variant="logos" />
        </div>
      </motion.div>
    </section>
  );
}
