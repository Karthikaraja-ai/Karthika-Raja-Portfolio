import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import Character from './Character';

interface StoryWorldSceneProps {
  onHouseClick?: () => void;
}

/**
 * Full-bleed storybook landscape with drifting clouds, parallax mountains,
 * trees, wildflowers, a cozy cottage, and Karthika's character.
 */
export default function StoryWorldScene({ onHouseClick }: StoryWorldSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const mountainFarY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const mountainMidY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '10%']);
  const meadowY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '4%']);

  return (
    <div ref={ref} className="story-world-bg" aria-hidden="true">
      {/* Drifting Clouds */}
      <motion.svg
        className="world-cloud world-cloud--1"
        viewBox="0 0 180 70"
        fill="none"
        animate={reduce ? undefined : { x: [-12, 24, -12] }}
        transition={reduce ? undefined : { duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M36 58H146C160 58 170 48 170 36C170 25 161 17 150 17C146 7 135 2 123 2C109 2 98 10 93 21C88 17 81 15 73 15C57 15 44 26 43 41C31 41 22 47 22 54C22 57 28 58 36 58Z"
          fill="#FFFDF8"
          fillOpacity="0.9"
        />
      </motion.svg>

      <motion.svg
        className="world-cloud world-cloud--2"
        viewBox="0 0 160 64"
        fill="none"
        animate={reduce ? undefined : { x: [14, -22, 14] }}
        transition={reduce ? undefined : { duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M28 52H132C144 52 152 44 152 34C152 24 143 16 132 16C128 8 118 3 107 3C94 3 84 11 80 21C74 17 67 15 59 15C44 15 32 26 32 39C22 40 16 45 16 49C16 51 21 52 28 52Z"
          fill="#FFFDF8"
          fillOpacity="0.82"
        />
      </motion.svg>

      {/* Distant Mountain Ridge */}
      <motion.svg
        className="world-layer world-mountains-far"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        style={{ y: mountainFarY }}
      >
        <path
          d="M0 300L160 180L310 245L510 120L710 230L920 110L1140 215L1310 145L1440 210V420H0V300Z"
          fill="#A7D3EC"
          fillOpacity="0.55"
        />
      </motion.svg>

      {/* Midground Forest Mountains */}
      <motion.svg
        className="world-layer world-mountains-mid"
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        style={{ y: mountainMidY }}
      >
        <path
          d="M0 280C120 220 240 210 380 250C540 175 680 185 830 240C980 170 1160 175 1300 225C1365 245 1410 235 1440 220V380H0V280Z"
          fill="#5E8C6F"
          fillOpacity="0.48"
        />
        <path
          d="M0 315C180 255 340 270 500 305C690 240 880 255 1060 295C1220 255 1340 265 1440 285V380H0V315Z"
          fill="#356851"
          fillOpacity="0.65"
        />
      </motion.svg>

      {/* Foreground Meadow, Trees, Cottage & Character */}
      <motion.div className="world-foreground" style={{ y: meadowY }}>
        <svg className="world-meadow-svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          {/* Rolling grassy hills */}
          <path d="M0 170C260 120 520 130 780 168C1040 205 1260 155 1440 175V320H0V170Z" fill="#5E8C6F" />
          <path d="M0 215C320 178 650 198 980 222C1190 237 1340 206 1440 215V320H0V215Z" fill="#356851" />
          <path d="M0 262C390 236 860 252 1440 264V320H0V262Z" fill="#234E3C" />

          {/* Left Pine & Storybook Trees */}
          <g>
            <rect x="92" y="138" width="14" height="58" rx="4" fill="#6D4C3D" />
            <polygon points="99,52 58,132 140,132" fill="#234E3C" />
            <polygon points="99,82 52,156 146,156" fill="#356851" />

            <rect x="172" y="148" width="12" height="52" rx="4" fill="#6D4C3D" />
            <circle cx="178" cy="126" r="36" fill="#5E8C6F" />
            <circle cx="160" cy="134" r="24" fill="#356851" />
          </g>

          {/* Wooden Fence */}
          <g stroke="#8D634B" strokeWidth="5" strokeLinecap="round">
            <line x1="250" y1="226" x2="640" y2="226" />
            <line x1="250" y1="244" x2="640" y2="244" />
            <line x1="270" y1="214" x2="270" y2="262" />
            <line x1="340" y1="214" x2="340" y2="262" />
            <line x1="410" y1="214" x2="410" y2="262" />
            <line x1="480" y1="214" x2="480" y2="262" />
            <line x1="550" y1="214" x2="550" y2="262" />
            <line x1="620" y1="214" x2="620" y2="262" />
          </g>

          {/* Right Trees */}
          <g>
            <rect x="1310" y="138" width="14" height="62" rx="4" fill="#6D4C3D" />
            <polygon points="1317,48 1272,132 1362,132" fill="#234E3C" />
            <polygon points="1317,82 1266,158 1368,158" fill="#356851" />
          </g>

          {/* Wildflowers */}
          {[
            [110, 268],
            [210, 278],
            [420, 272],
            [690, 282],
            [880, 268],
            [1150, 280],
            [1350, 270],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1={cx} y1={cy} x2={cx} y2={cy + 14} stroke="#5E8C6F" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="4.5" fill="#FAF6EE" />
              <circle cx={cx} cy={cy} r="1.8" fill="#C8A07D" />
            </g>
          ))}
        </svg>

        {/* Interactive Cozy House / Cottage on the right */}
        <motion.button
          type="button"
          className="world-cottage-btn"
          onClick={onHouseClick}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25 }}
          aria-label="Visit my creative workspace"
          tabIndex={-1}
        >
          <svg viewBox="0 0 220 175" fill="none" className="world-cottage-svg">
            {/* Chimney */}
            <rect x="148" y="34" width="18" height="36" rx="3" fill="#8D634B" stroke="#6D4C3D" strokeWidth="2.5" />
            <motion.circle
              cx="157"
              cy="22"
              r="6"
              fill="#FFFDF8"
              fillOpacity="0.8"
              animate={reduce ? undefined : { y: [-2, -10, -2], opacity: [0.6, 0.9, 0.6] }}
              transition={reduce ? undefined : { duration: 4, repeat: Infinity }}
            />
            {/* Cottage walls */}
            <rect x="44" y="78" width="132" height="84" rx="6" fill="#FAF6EE" stroke="#6D4C3D" strokeWidth="2.8" />
            {/* Roof */}
            <path d="M26 84L110 22L194 84H26Z" fill="#8D634B" stroke="#6D4C3D" strokeWidth="2.8" strokeLinejoin="round" />
            {/* Gable window */}
            <circle cx="110" cy="57" r="11" fill="#D4EAF7" stroke="#1E2D4C" strokeWidth="2.2" />
            <path d="M110 46V68M99 57H121" stroke="#1E2D4C" strokeWidth="1.6" />
            {/* Door */}
            <rect x="95" y="110" width="30" height="52" rx="15" fill="#234E3C" stroke="#183629" strokeWidth="2.5" />
            <circle cx="119" cy="136" r="2.6" fill="#C8A07D" />
            {/* Side windows */}
            <rect x="56" y="106" width="24" height="24" rx="4" fill="#FBE8B6" stroke="#6D4C3D" strokeWidth="2.2" />
            <path d="M68 106V130M56 118H80" stroke="#6D4C3D" strokeWidth="1.6" />
            <rect x="140" y="106" width="24" height="24" rx="4" fill="#FBE8B6" stroke="#6D4C3D" strokeWidth="2.2" />
            <path d="M152 106V130M140 118H164" stroke="#6D4C3D" strokeWidth="1.6" />
            {/* Signpost */}
            <rect x="14" y="114" width="4" height="48" rx="2" fill="#6D4C3D" />
            <rect x="2" y="116" width="52" height="20" rx="4" fill="#C8A07D" stroke="#6D4C3D" strokeWidth="2" />
            <text x="28" y="130" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1E2D4C" fontFamily="Plus Jakarta Sans, sans-serif">
              WORK
            </text>
          </svg>
        </motion.button>

        {/* Karthika standing in the meadow */}
        <div className="world-character-wrap">
          <Character pose="waving" className="world-character" />
        </div>
      </motion.div>
    </div>
  );
}
