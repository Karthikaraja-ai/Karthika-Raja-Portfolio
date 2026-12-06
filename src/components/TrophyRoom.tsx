import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FileEdit,
  Flag,
  FolderGit2,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS, AchievementKind } from '../data/portfolioData';
import { useRouter } from '../router/Router';

function AchievementIcon({ kind }: { kind: AchievementKind }) {
  switch (kind) {
    case 'prize':
      return <Trophy size={24} />;
    case 'hackathon':
      return <Flag size={22} />;
    case 'college':
      return <GraduationCap size={24} />;
    case 'internship':
      return <Briefcase size={22} />;
    case 'workshop':
      return <BookOpen size={22} />;
    case 'editable':
      return <FileEdit size={22} />;
  }
}

export default function TrophyRoom() {
  const { navigate } = useRouter();
  const reduce = useReducedMotion();

  return (
    <section id="achievements" className="section-band section-band--forest" aria-labelledby="trophy-heading">
      <div className="container">
        <motion.div
          className="section-header section-header--light"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag section-tag--light">Chapter 04 · The Trophy Room</span>
          <h2 id="trophy-heading" className="section-title section-title--light">Achievements &amp; Recognition</h2>
          <p className="section-subtitle section-subtitle--light">
            Verified milestones from hackathons, college competitions, internships, and technical workshops.
          </p>
        </motion.div>

        <ol className="achievement-timeline" aria-label="Achievements timeline">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.li
              key={item.id}
              className={`achievement-node ${item.isEditable ? 'is-editable' : ''}`}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? undefined : { y: -4 }}
            >
              <div className="achievement-node__rail" aria-hidden="true">
                <div className={`trophy-card__emblem ${item.isEditable ? 'is-muted' : ''}`}>
                  <AchievementIcon kind={item.kind} />
                </div>
              </div>

              <article className="trophy-card trophy-card--timeline">
                <div className="trophy-card__meta">
                  <span className="trophy-card__kind">
                    {item.status}
                    {item.year ? ` · ${item.year}` : ''}
                  </span>
                </div>

                <h3 className="trophy-card__title">{item.title}</h3>
                <p className="trophy-card__venue">{item.venue}</p>
                {item.description && (
                  <p className="trophy-card__desc">{item.description}</p>
                )}

                {item.relatedProject && (
                  <a
                    href="/projects"
                    className="trophy-card__project-link"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/projects');
                    }}
                  >
                    <FolderGit2 size={14} aria-hidden="true" />
                    <span>Project: {item.relatedProject}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
