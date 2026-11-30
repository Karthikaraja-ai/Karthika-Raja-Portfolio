import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import ProjectVisuals from './ProjectVisuals';

export default function ProjectBoard({ project, index, onSelect }) {
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (!project.tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltStyle({
      rotateX: Number((-y * 4.5).toFixed(2)),
      rotateY: Number((x * 4.5).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    if (!project.tilt) return;
    setTiltStyle({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      className={`board-panel board-panel-interactive ${project.spanClass || ''}`}
      style={{
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 16,
        transformPerspective: 1000,
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
      animate={
        project.tilt
          ? { rotateX: tiltStyle.rotateX, rotateY: tiltStyle.rotateY }
          : undefined
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top Bar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>PROJECT {project.number}</span>
          <span style={{ color: '#8be9f8' }}>{project.category}</span>
        </div>

        <h3
          className="font-display"
          style={{
            margin: 0,
            fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
            lineHeight: 0.98,
            letterSpacing: '0.01em',
            color: 'var(--text-warm)',
          }}
        >
          {project.title}
        </h3>
      </div>

      {/* Unique Visual Composition */}
      <ProjectVisuals project={project} />

      {/* Description & Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
          {project.summary}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            paddingTop: 12,
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <button
            type="button"
            className="btn-ghost-panel"
            onClick={() => onSelect(project)}
          >
            <Maximize2 size={14} strokeWidth={1.75} />
            Inspect Board
          </button>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyan"
            >
              GitHub
              <ArrowUpRight size={14} strokeWidth={2} />
            </a>
          ) : (
            <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              WeCoders R2
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
