import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useRouter } from '../router/Router';
import Character from './illustrations/Character';

const WHATSAPP_URL =
  'https://wa.me/919080458790?text=Hi%2C%20I%27m%20interested%20in%20your%20freelance%20services.';

export default function ContactDesk() {
  const { navigate } = useRouter();
  const reduce = useReducedMotion();

  return (
    <section id="contact" className="section-band section-band--desk" aria-labelledby="contact-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Chapter 06 · Let&apos;s Connect</span>
          <h2 id="contact-heading" className="section-title">
            Have an Idea? Let&apos;s Make It Happen.
          </h2>
        </motion.div>

        <motion.div
          className="desk-card"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="desk-card__illustration" aria-hidden="true">
            <div className="desk-lamp-glow" />
            <Character pose="waving" showBackdrop className="desk-character" />
            <div className="desk-plank" />
          </div>

          <div className="desk-card__content">
            <p className="desk-card__closing">Let&apos;s Connect</p>
            <p className="desk-card__sub">
              Have a project in mind, need a website, or looking to automate something with AI?
              I&apos;d love to hear about it.
            </p>

            <div className="desk-ctas">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-story btn-story--primary btn-story--small"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="/freelancing"
                className="btn-story btn-story--ghost btn-story--small"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/freelancing');
                }}
              >
                <span>Let&apos;s Build Something Together</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <ul className="desk-links">
              <li>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="desk-link desk-link--active"
                >
                  <span className="desk-link__icon"><Github size={19} aria-hidden="true" /></span>
                  <span className="desk-link__text">
                    <strong>GitHub</strong>
                    <small>{PROFILE.contact.githubLabel}</small>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="desk-link desk-link--active"
                >
                  <span className="desk-link__icon"><Linkedin size={19} aria-hidden="true" /></span>
                  <span className="desk-link__text">
                    <strong>LinkedIn</strong>
                    <small>{PROFILE.contact.linkedinLabel}</small>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="desk-link desk-link--active"
                >
                  <span className="desk-link__icon"><Mail size={19} aria-hidden="true" /></span>
                  <span className="desk-link__text">
                    <strong>Email</strong>
                    <small>{PROFILE.contact.email}</small>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
