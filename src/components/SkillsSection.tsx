import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Database, Layout, Package, Server, Wrench } from 'lucide-react';
import { SkillLogoId } from '../data/skillsData';
import SkillLogo from './SkillLogo';

interface DomainTech {
  id: string;
  name: string;
  tag?: string;
  logo: SkillLogoId;
  note: string;
}

interface SkillDomain {
  id: string;
  title: string;
  icon: typeof Layout;
  items: readonly DomainTech[];
}

const SKILL_DOMAINS: readonly SkillDomain[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: Layout,
    items: [
      { id: 'html', name: 'HTML', logo: 'html', note: 'Semantic structure for accessible web pages.' },
      { id: 'css', name: 'CSS', logo: 'css', note: 'Custom styling, layout systems, and responsive breakpoints.' },
      {
        id: 'responsive-web',
        name: 'Responsive Web Design',
        logo: 'responsive',
        note: 'Adaptive interfaces across desktop, tablet, and mobile.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Server,
    items: [
      {
        id: 'python',
        name: 'Python',
        logo: 'python',
        note: 'Core programming language for backend scripts, SQLite apps, and ML projects.',
      },
      {
        id: 'fastapi',
        name: 'FastAPI',
        logo: 'fastapi',
        note: 'Building Python API endpoints for web and AI prototypes.',
      },
      {
        id: 'rest-api',
        name: 'REST API Integration',
        logo: 'api',
        note: 'Connecting web interfaces with backend services and AI APIs.',
      },
    ],
  },
  {
    id: 'ml-ai',
    title: 'Machine Learning & AI',
    icon: Cpu,
    items: [
      {
        id: 'ml',
        name: 'Machine Learning',
        logo: 'ml',
        note: 'Foundational ML concepts applied in CodeAlpha tasks and Email Spam Classifier.',
      },
      {
        id: 'ai-agents',
        name: 'AI Agents',
        tag: 'Exploring',
        logo: 'ai-agents',
        note: 'Currently exploring agent development concepts and multi-step workflows.',
      },
      {
        id: 'openai-api',
        name: 'OpenAI API',
        logo: 'openai-api',
        note: 'Exploring API integration for text generation and app features.',
      },
      {
        id: 'gemini-api',
        name: 'Gemini API',
        logo: 'gemini-api',
        note: 'Exploring multimodal AI workflows and integrations.',
      },
      {
        id: 'ollama',
        name: 'Ollama',
        logo: 'ollama',
        note: 'Running and testing local open-weight models on-device.',
      },
      {
        id: 'langgraph',
        name: 'LangGraph',
        logo: 'langgraph',
        note: 'Exploring stateful graph-based agent workflows.',
      },
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries & Frameworks',
    icon: Package,
    items: [
      {
        id: 'react',
        name: 'React',
        logo: 'react',
        note: 'Used to build this interactive component-based portfolio.',
      },
      {
        id: 'scikit-learn',
        name: 'Scikit-learn',
        logo: 'scikit-learn',
        note: 'Used in Credit Scoring Model and Email Spam Classifier.',
      },
      {
        id: 'flask',
        name: 'Flask',
        logo: 'flask',
        note: 'Used to build the web interface for Email Spam Classifier.',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database & Storage',
    icon: Database,
    items: [
      {
        id: 'sqlite',
        name: 'SQLite',
        logo: 'sqlite',
        note: 'Used in the Python Student Management System for local relational storage.',
      },
      {
        id: 'supabase',
        name: 'Supabase',
        logo: 'supabase',
        note: 'Exploring hosted Postgres storage and authentication services.',
      },
    ],
  },
  {
    id: 'tools-deployment',
    title: 'Development Tools & Deployment',
    icon: Wrench,
    items: [
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        logo: 'vscode',
        note: 'Primary code editor for Python and web development.',
      },
      {
        id: 'git',
        name: 'Git',
        logo: 'git',
        note: 'Source version control and branching.',
      },
      {
        id: 'github',
        name: 'GitHub',
        logo: 'github',
        note: 'Repository hosting and project collaboration.',
      },
      {
        id: 'vercel',
        name: 'Vercel',
        logo: 'vercel',
        note: 'Deploying frontend web apps and live hackathon demos.',
      },
    ],
  },
] as const;

export default function SkillsSection() {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="section-band section-band--sky" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Chapter 02 · Craft &amp; Stack</span>
          <h2 id="skills-heading" className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Organized across frontend, backend, verified libraries and frameworks, AI/ML, databases, and deployment.
          </p>
        </motion.div>

        <div className="skill-category-containers">
          {SKILL_DOMAINS.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <motion.article
                key={domain.id}
                className="skill-category-box"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-category-box__header">
                  <span className="skill-category-box__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className="skill-category-box__title">{domain.title}</h3>
                </div>

                <ul className="skill-inner-grid" aria-label={domain.title}>
                  {domain.items.map((tech) => (
                    <motion.li
                      key={tech.id}
                      className="skill-inner-box"
                      title={tech.note}
                      whileHover={reduce ? undefined : { y: -2 }}
                      transition={{ duration: 0.18 }}
                    >
                      <span className="skill-inner-box__logo">
                        <SkillLogo logo={tech.logo} size={22} />
                      </span>
                      <span className="skill-inner-box__text">
                        <span className="skill-inner-box__name">{tech.name}</span>
                        {tech.tag && (
                          <span className="skill-inner-box__tag">{tech.tag}</span>
                        )}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
