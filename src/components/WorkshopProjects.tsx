import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink, Eye, Github, Sparkles, Trophy, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectFilterCategory,
  ProjectItem,
} from '../data/portfolioData';
import { useRouter } from '../router/Router';
import ProjectHouse from './illustrations/ProjectHouse';

interface ProjectCoverProps {
  project: ProjectItem;
  className?: string;
}

function ProjectCover({ project, className }: ProjectCoverProps) {
  const [imgError, setImgError] = useState(false);

  if (project.coverImage && !imgError) {
    return (
      <img
        src={project.coverImage}
        alt={`${project.name} preview`}
        className={className ? `workshop-card__cover-img ${className}` : 'workshop-card__cover-img'}
        loading="lazy"
        onError={() => setImgError(true)}
      />
    );
  }

  return <ProjectHouse project={project} />;
}

export default function WorkshopProjects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const { navigate } = useRouter();
  const reduce = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const handlePointerMove = (id: string, e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setHoveredId(id);
    setTilt({ rx: Number((-py * 5).toFixed(2)), ry: Number((px * 6).toFixed(2)) });
  };

  const handlePointerLeave = () => {
    setHoveredId(null);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section id="projects" className="section-band section-band--cream" aria-labelledby="workshop-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Chapter 03 · My Creative Workshop</span>
          <h2 id="workshop-heading" className="section-title">Projects Village</h2>
          <p className="section-subtitle">
            AI/ML models, hackathon builds, and web applications—filter by category or inspect any project for details.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categories.includes(category)).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-pill__bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="filter-pill__label">
                  {category}
                  <span className="filter-pill__count">{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="workshop-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isTilted = hoveredId === project.id && !reduce;
              return (
                <motion.article
                  key={project.id}
                  layout
                  className="workshop-card"
                  initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
                  animate={{
                    opacity: 1,
                    y: isTilted ? -6 : 0,
                    scale: 1,
                    rotateX: isTilted ? tilt.rx : 0,
                    rotateY: isTilted ? tilt.ry : 0,
                  }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformPerspective: 900 }}
                  onPointerMove={(e) => handlePointerMove(project.id, e)}
                  onPointerLeave={handlePointerLeave}
                >
                  <button
                    type="button"
                    className="workshop-card__preview"
                    onClick={() => setSelected(project)}
                    aria-label={`View details for ${project.name}`}
                  >
                    <ProjectCover project={project} />
                    <span className="workshop-card__number">{project.number}</span>
                    <span className="workshop-card__category-badge">{project.category}</span>
                    <span className="workshop-card__inspect">
                      <Sparkles size={13} aria-hidden="true" />
                      View Details
                    </span>
                  </button>

                  <div className="workshop-card__body">
                    <span className="workshop-card__tag">{project.shortTag}</span>
                    <h3 className="workshop-card__title">
                      <button type="button" onClick={() => setSelected(project)}>
                        {project.name}
                      </button>
                    </h3>
                    <p className="workshop-card__desc">{project.description}</p>

                    <ul className="tech-pills" aria-label="Technologies">
                      {project.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>

                    <div className="workshop-card__links">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="btn-story btn-story--ghost btn-story--small"
                      >
                        <Eye size={14} aria-hidden="true" />
                        View Project
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-story btn-story--primary btn-story--small"
                        >
                          Live Demo <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-story btn-story--ghost btn-story--small"
                        >
                          GitHub <Github size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="story-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="story-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="story-modal__close"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <div className="story-modal__visual">
                <ProjectCover project={selected} />
              </div>

              <div className="story-modal__content">
                <span className="workshop-card__tag">
                  Project {selected.number} · {selected.shortTag}
                </span>
                <h3 id="project-modal-title" className="story-modal__title">
                  {selected.name}
                </h3>
                <p className="story-modal__desc">{selected.description}</p>

                {(selected.problem || selected.whatItDoes || selected.contribution) && (
                  <dl className="project-summary-dl">
                    {selected.problem && (
                      <div>
                        <dt>Problem</dt>
                        <dd>{selected.problem}</dd>
                      </div>
                    )}
                    {selected.whatItDoes && (
                      <div>
                        <dt>What it does</dt>
                        <dd>{selected.whatItDoes}</dd>
                      </div>
                    )}
                    {selected.contribution && (
                      <div>
                        <dt>My contribution</dt>
                        <dd>{selected.contribution}</dd>
                      </div>
                    )}
                  </dl>
                )}

                <ul className="tech-pills" aria-label="Technologies used">
                  {selected.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                {selected.relatedAchievement && (
                  <button
                    type="button"
                    className="project-achievement-link"
                    onClick={() => {
                      setSelected(null);
                      navigate('/achievements');
                    }}
                  >
                    <Trophy size={14} aria-hidden="true" />
                    <span>{selected.relatedAchievement}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}

                {(selected.liveUrl || selected.githubUrl) && (
                  <div className="workshop-card__links">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-story btn-story--primary btn-story--small"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                    )}
                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-story btn-story--ghost btn-story--small"
                      >
                        GitHub Repository <Github size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
