import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectBoard from './ProjectBoard';
import ProjectVisuals from './ProjectVisuals';

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <div className="section-header-row">
        <div>
          <div className="section-kicker">03 // SELECTED WORKS</div>
          <h2 id="projects-heading" className="section-heading">
            PROJECT PRESENTATION BOARDS
          </h2>
        </div>
        <span className="font-mono-tech" style={{ fontSize: '0.78rem', color: 'var(--paper-muted)' }}>
          7 PROJECTS — AI, ML &amp; INTERFACES
        </span>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <ProjectBoard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 60,
              background: 'rgba(6, 20, 28, 0.72)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
            }}
          >
            <motion.div
              className="board-panel"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 680,
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#8be9f8' }}>
                    PROJECT {selectedProject.number} // {selectedProject.category}
                  </div>
                  <h3
                    id="modal-project-title"
                    className="font-display"
                    style={{ margin: '4px 0 0 0', fontSize: '2.4rem', lineHeight: 1 }}
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="btn-ghost-panel"
                  style={{ padding: 8 }}
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              </div>

              <ProjectVisuals project={selectedProject} isModal />

              <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.6, color: 'var(--text-warm)' }}>
                {selectedProject.summary}
              </p>

              <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                {selectedProject.details}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 12,
                  paddingTop: 14,
                  borderTop: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <button
                  type="button"
                  className="btn-ghost-panel"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyan"
                  >
                    View Repository on GitHub
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
