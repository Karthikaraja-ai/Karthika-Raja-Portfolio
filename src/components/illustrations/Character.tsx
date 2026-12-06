import { motion, useReducedMotion } from 'framer-motion';

interface CharacterProps {
  pose?: 'standing' | 'waving' | 'looking';
  showBackdrop?: boolean;
  className?: string;
}

/**
 * 3D claymorphism character mascot of Karthika R,
 * rendered as a transparent PNG with gentle idle motion and ground shadow.
 */
export default function Character({
  showBackdrop = false,
  className = '',
}: CharacterProps) {
  const reduce = useReducedMotion();

  return (
    <div className={`character-wrap ${showBackdrop ? 'character-wrap--backdrop' : ''} ${className}`}>
      <motion.img
        src="/assets/karthika-character.png"
        alt="Illustrated 3D clay character of Karthika R"
        className="character-img"
        decoding="async"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={reduce ? undefined : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="character-shadow" aria-hidden="true" />
    </div>
  );
}
