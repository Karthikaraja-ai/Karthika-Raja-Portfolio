import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Download, FileText, X } from 'lucide-react';

interface ResumeViewerModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PDF_URL = '/Karthika-Raja-Resume.pdf';

export default function ResumeViewerModal({ open, onClose }: ResumeViewerModalProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="story-modal-backdrop resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="resume-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="resume-modal__bar">
              <div className="resume-modal__info">
                <span className="resume-modal__eyebrow">
                  <FileText size={13} aria-hidden="true" />
                  <span>Karthika Raja · Curriculum Vitae</span>
                </span>
                <h2 id="resume-modal-title" className="resume-modal__title">
                  Resume
                </h2>
              </div>

              <div className="resume-modal__actions">
                <motion.a
                  href={RESUME_PDF_URL}
                  download="Karthika-Raja-Resume.pdf"
                  className="btn-story btn-story--primary btn-story--small"
                  whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download PDF</span>
                </motion.a>

                <motion.button
                  type="button"
                  onClick={onClose}
                  className="btn-story btn-story--ghost btn-story--small"
                  aria-label="Close resume viewer"
                  whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Back</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onClose}
                  className="resume-modal__close-icon"
                  aria-label="Close resume dialog"
                  title="Close (Esc)"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="resume-modal__stage">
              <iframe
                src={`${RESUME_PDF_URL}#view=FitH`}
                title="Karthika Raja Resume PDF"
                className="resume-modal__frame"
              />
            </div>

            <footer className="resume-modal__footer">
              <span>Scroll inside the viewer to read all pages.</span>
              <a
                href={RESUME_PDF_URL}
                download="Karthika-Raja-Resume.pdf"
                className="resume-modal__fallback-link"
              >
                Having trouble viewing on mobile? Download PDF
              </a>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
