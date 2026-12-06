import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Download,
  ImagePlus,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES_DATA,
  CertificateCategory,
  CertificateEntry,
} from '../data/certificatesData';

type CertFilter = 'All' | CertificateCategory;

export default function CertificationsSection() {
  const [activeCategory, setActiveCategory] = useState<CertFilter>('All');
  const [selected, setSelected] = useState<CertificateEntry | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const reduce = useReducedMotion();

  const filterTabs: CertFilter[] = useMemo(
    () => ['All', ...CERTIFICATE_CATEGORIES],
    []
  );

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'All') return CERTIFICATES_DATA;
    return CERTIFICATES_DATA.filter((cert) => cert.category === activeCategory);
  }, [activeCategory]);

  const hasValidImage = (cert: CertificateEntry) =>
    Boolean(cert.imageSrc && cert.imageSrc.trim().length > 0 && !brokenImages[cert.id]);

  useEffect(() => {
    if (!selected) return;
    setZoom(1);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
      } else if (e.key === '0') {
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const handleImageError = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="certifications" className="section-band section-band--cream" aria-labelledby="certs-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-tag">Chapter 05 · Credentials &amp; Proof</span>
          <h2 id="certs-heading" className="section-title">Certificates Gallery</h2>
          <p className="section-subtitle">
            Verified certificates organized by category. Click any uploaded certificate to inspect full-size, zoom, or download.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter certificates by category">
          {filterTabs.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? CERTIFICATES_DATA.length
                : CERTIFICATES_DATA.filter((c) => c.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cert-filter-pill"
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

        <motion.div layout className="certs-gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, idx) => {
              const imageReady = hasValidImage(cert);
              return (
                <motion.article
                  key={cert.id}
                  layout
                  className={`cert-gallery-card ${imageReady ? 'has-image' : 'is-pending'}`}
                  initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reduce ? undefined : { y: -4 }}
                >
                  <div className="cert-gallery-card__accent" style={{ backgroundColor: cert.accent }} aria-hidden="true" />

                  {imageReady ? (
                    <button
                      type="button"
                      className="cert-gallery-card__thumb-btn"
                      onClick={() => setSelected(cert)}
                      aria-label={`Open full-size certificate for ${cert.title}`}
                    >
                      <img
                        src={cert.imageSrc}
                        alt={`${cert.title} — ${cert.institution}`}
                        className="cert-gallery-card__thumb"
                        loading="lazy"
                        onError={() => handleImageError(cert.id)}
                      />
                      <span className="cert-gallery-card__zoom-hint">
                        <ZoomIn size={14} aria-hidden="true" />
                        Preview
                      </span>
                    </button>
                  ) : cert.statusLabel ? (
                    <div className="cert-gallery-card__awaited">
                      <span className="cert-awaited-pill">{cert.statusLabel}</span>
                      {cert.note && <p className="cert-awaited-note">{cert.note}</p>}
                    </div>
                  ) : (
                    <div className="cert-gallery-card__missing">
                      <ImagePlus size={24} aria-hidden="true" />
                      <strong>Certificate image pending</strong>
                      <span>{cert.note || 'Add actual JPG, PNG, or WebP file.'}</span>
                      <code className="cert-gallery-card__path">{cert.expectedFolder}</code>
                    </div>
                  )}

                  <div className="cert-gallery-card__body">
                    <div className="cert-gallery-card__meta">
                      <span className="cert-card__issuer">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        {cert.institution}
                      </span>
                      {cert.year && <span className="cert-gallery-card__year">{cert.year}</span>}
                    </div>

                    <h3 className="cert-card__title">{cert.title}</h3>

                    <div className="cert-gallery-card__footer">
                      <span className="cert-gallery-card__category">
                        <Award size={13} aria-hidden="true" />
                        {cert.category}
                      </span>

                      {imageReady && (
                        <div className="cert-gallery-card__actions">
                          <button
                            type="button"
                            className="btn-story btn-story--ghost btn-story--small"
                            onClick={() => setSelected(cert)}
                          >
                            <ZoomIn size={14} aria-hidden="true" />
                            View
                          </button>
                          <a
                            href={cert.imageSrc}
                            download
                            className="btn-story btn-story--primary btn-story--small"
                            aria-label={`Download ${cert.title} certificate`}
                          >
                            <Download size={14} aria-hidden="true" />
                          </a>
                        </div>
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
        {selected && hasValidImage(selected) && (
          <motion.div
            className="story-modal-backdrop cert-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="cert-lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="cert-lightbox__header">
                <div className="cert-lightbox__info">
                  <span className="cert-gallery-card__category">
                    {selected.category}
                    {selected.year ? ` · ${selected.year}` : ''}
                  </span>
                  <h3 id="cert-modal-title" className="cert-lightbox__title">
                    {selected.title}
                  </h3>
                  <p className="cert-lightbox__institution">{selected.institution}</p>
                </div>

                <div className="cert-lightbox__controls">
                  <button
                    type="button"
                    className="cert-lightbox__icon-btn"
                    onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                    aria-label="Zoom out"
                    title="Zoom out (-)"
                  >
                    <ZoomOut size={18} />
                  </button>
                  <span className="cert-lightbox__zoom-level" aria-live="polite">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    className="cert-lightbox__icon-btn"
                    onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                    aria-label="Zoom in"
                    title="Zoom in (+)"
                  >
                    <ZoomIn size={18} />
                  </button>
                  <button
                    type="button"
                    className="cert-lightbox__icon-btn"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    title="Reset zoom (0)"
                  >
                    <RotateCcw size={17} />
                  </button>
                  <a
                    href={selected.imageSrc}
                    download
                    className="btn-story btn-story--primary btn-story--small"
                  >
                    <Download size={15} aria-hidden="true" />
                    Download
                  </a>
                  <button
                    type="button"
                    className="cert-lightbox__icon-btn"
                    onClick={() => setSelected(null)}
                    aria-label="Close certificate preview"
                    title="Close (Esc)"
                  >
                    <X size={20} />
                  </button>
                </div>
              </header>

              <div className="cert-lightbox__viewport">
                <div className="cert-lightbox__canvas">
                  <img
                    src={selected.imageSrc}
                    alt={`${selected.title} — ${selected.institution}`}
                    className="cert-lightbox__image"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
