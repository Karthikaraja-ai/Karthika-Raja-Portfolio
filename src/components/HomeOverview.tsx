import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  FolderGit2,
  Mail,
  Trophy,
  User,
} from 'lucide-react';
import { PagePath, useRouter } from '../router/Router';

interface OverviewItem {
  path: Exclude<PagePath, '/'>;
  chapter: string;
  title: string;
  description: string;
  cta: string;
  icon: typeof User;
}

const OVERVIEW_ITEMS: readonly OverviewItem[] = [
  {
    path: '/about',
    chapter: '01',
    title: 'About Me',
    description:
      'B.E. Computer Science & Engineering student at Gnanamani College of Technology, building practical projects step by step.',
    cta: 'Explore More',
    icon: User,
  },
  {
    path: '/skills',
    chapter: '02',
    title: 'Skills',
    description:
      'Python, HTML, CSS, responsive web development, foundational Machine Learning, and AI tools I work with and explore.',
    cta: 'Explore More',
    icon: Cpu,
  },
  {
    path: '/projects',
    chapter: '03',
    title: 'Projects',
    description:
      'AI/ML models from my CodeAlpha internship, hackathon prototypes like KuralAI and BrandGuardAI, and web applications.',
    cta: 'Explore More',
    icon: FolderGit2,
  },
  {
    path: '/achievements',
    chapter: '04',
    title: 'Achievements',
    description:
      "Milestones including Second Place at Innovision'26 (MediQ), SIH Internal Selection, ZeroOrigin, and technical symposiums.",
    cta: 'Explore More',
    icon: Trophy,
  },
  {
    path: '/certificates',
    chapter: '05',
    title: 'Certificates',
    description:
      'Verified certificates across college events, hackathons, internships, workshops, and online technical courses.',
    cta: 'Explore More',
    icon: Award,
  },
  {
    path: '/freelancing',
    chapter: '06',
    title: 'Freelancing',
    description:
      'Web Development and AI Automation services helping individuals, startups, and businesses build useful digital solutions.',
    cta: 'Explore More',
    icon: Briefcase,
  },
  {
    path: '/contact',
    chapter: '07',
    title: "Let's Connect",
    description:
      "Have a project in mind, need a website, or looking to automate something with AI? I'd love to hear about it.",
    cta: 'Start a Conversation',
    icon: Mail,
  },
] as const;

export default function HomeOverview() {
  const { navigate } = useRouter();
  const reduce = useReducedMotion();

  return (
    <section
      id="overview"
      className="section-band section-band--cream home-overview"
      aria-labelledby="overview-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Portfolio Overview</span>
          <h2 id="overview-heading" className="section-title">
            Explore My World
          </h2>
          <p className="section-subtitle">
            Jump directly into any chapter of my portfolio—from my background and skills to
            projects, verified certificates, and freelance services.
          </p>
        </motion.div>

        <div className="overview-grid">
          {OVERVIEW_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.path}
                href={item.path}
                className="overview-card"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reduce ? undefined : { y: -4 }}
              >
                <div className="overview-card__top">
                  <span className="overview-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="overview-card__chapter">{item.chapter}</span>
                </div>

                <div className="overview-card__body">
                  <h3 className="overview-card__title">{item.title}</h3>
                  <p className="overview-card__desc">{item.description}</p>
                </div>

                <span className="overview-card__cta">
                  <span>{item.cta}</span>
                  <ArrowRight size={15} className="overview-card__arrow" aria-hidden="true" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
