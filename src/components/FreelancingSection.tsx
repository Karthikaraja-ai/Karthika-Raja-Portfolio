import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Globe, Workflow } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919080458790?text=Hi%2C%20I%27m%20interested%20in%20your%20freelance%20services.';

const SERVICES = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Clean, responsive websites and web applications built for clarity, usability, and modern devices.',
    icon: Globe,
    items: [
      'Personal and business websites',
      'Portfolio websites',
      'Responsive web applications',
      'Modern UI development',
      'AI-powered websites',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description:
      'Practical AI workflows and integrations designed to streamline repetitive tasks and everyday operations.',
    icon: Workflow,
    items: [
      'AI chatbot development',
      'Workflow automation',
      'AI-powered integrations',
      'Custom AI solutions',
      'Intelligent business process automation',
    ],
  },
] as const;

const WHY_WORK_WITH_ME = [
  'Modern and responsive development',
  'Practical, problem-solving approach',
  'AI-assisted development workflows',
  'Clean and user-focused interfaces',
  'Solutions tailored to project requirements',
] as const;

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discuss',
    description: 'Understand the idea and project requirements.',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Identify the right approach and technologies.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Develop and refine the solution.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Test and deliver the completed project.',
  },
] as const;

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.08c-.24.68-1.4 1.3-1.94 1.38-.49.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export default function FreelancingSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="freelance"
      className="section-band section-band--ivory"
      aria-labelledby="freelance-heading"
    >
      <div className="container">
        <motion.div
          className="freelance-intro"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Freelance Web Development &amp; AI Automation</span>
          <h2 id="freelance-heading" className="section-title">
            Let&apos;s Build Something Meaningful
          </h2>
          <div className="freelance-intro__copy">
            <p>
              I help individuals, startups, and businesses turn their ideas into practical digital
              solutions through modern web development and AI-powered automation.
            </p>
            <p>
              From building professional websites to creating intelligent automation solutions, my
              focus is on developing experiences that are useful, responsive, and solve real-world
              problems.
            </p>
          </div>
        </motion.div>

        {/* Services I Offer */}
        <div className="freelance-services" aria-label="Services Offered">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                className="freelance-service-card"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduce ? undefined : { y: -4 }}
              >
                <div className="freelance-service-card__top">
                  <span className="freelance-service-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3 className="freelance-service-card__title">{service.title}</h3>
                </div>
                <p className="freelance-service-card__desc">{service.description}</p>
                <ul className="freelance-service-card__list">
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Why Work With Me & My Working Process */}
        <div className="freelance-details-grid">
          <motion.div
            className="freelance-panel"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="freelance-panel__heading">Why Work With Me?</h3>
            <ul className="freelance-why-list">
              {WHY_WORK_WITH_ME.map((point) => (
                <li key={point}>
                  <span className="freelance-why-list__dot" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="freelance-panel"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="freelance-panel__heading">My Working Process</h3>
            <ol className="freelance-process">
              {PROCESS_STEPS.map((item) => (
                <li key={item.step} className="freelance-process__step">
                  <span className="freelance-process__num">{item.step}</span>
                  <div>
                    <strong className="freelance-process__title">{item.title}</strong>
                    <p className="freelance-process__desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>

        {/* Freelance Enquiry / Contact CTA */}
        <motion.div
          className="freelance-cta"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="freelance-cta__copy">
            <h3 className="freelance-cta__title">Have a Project in Mind?</h3>
            <p className="freelance-cta__desc">
              Whether you need a professional website or an AI-powered solution, let&apos;s discuss
              how I can help bring your idea to life.
            </p>
          </div>

          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
            whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
          >
            <WhatsAppIcon />
            <span>Enquire on WhatsApp</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
