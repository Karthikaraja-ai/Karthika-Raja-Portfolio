import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LoaderProps {
  onDone: () => void;
}

export default function Loader({ onDone }: LoaderProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(onDone, reduce ? 0 : 1150);
    return () => clearTimeout(timer);
  }, [onDone, reduce]);

  return (
    <motion.div
      className="story-loader"
      role="status"
      aria-label="Loading Karthika R's illustrated portfolio"
      initial={{ opacity: 1 }}
      exit={reduce ? { opacity: 0 } : { y: '-100%' }}
      transition={{ duration: reduce ? 0.01 : 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="story-loader__card"
        initial={reduce ? false : { scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="story-loader__badge">KR</span>
        <p className="story-loader__title">Entering Karthika&apos;s World</p>
        <div className="story-loader__track">
          <motion.span
            className="story-loader__fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
