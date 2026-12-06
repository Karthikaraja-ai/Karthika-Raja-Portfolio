import { motion, useReducedMotion } from 'framer-motion';
import Character from './Character';

/**
 * Cozy indoor developer workspace illustration (inspired by the reference video's room):
 * Warm cream walls, window with tree leaves, bookshelf, corkboard, wooden desk & laptop.
 */
export default function WorkspaceScene() {
  const reduce = useReducedMotion();

  return (
    <div className="workspace-scene" aria-hidden="true">
      <svg viewBox="0 0 540 380" className="workspace-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Wall & wooden floor */}
        <rect width="540" height="380" rx="22" fill="#FAF6EE" />
        <rect y="286" width="540" height="94" fill="#E3D2BC" />
        <line x1="0" y1="286" x2="540" y2="286" stroke="#C8A07D" strokeWidth="3" />

        {/* Corkboard / Wall Map on left */}
        <rect x="28" y="44" width="122" height="92" rx="8" fill="#D4AC86" stroke="#8D634B" strokeWidth="4" />
        <rect x="40" y="56" width="44" height="32" rx="3" fill="#FFFDF8" />
        <rect x="92" y="60" width="46" height="44" rx="3" fill="#D4EAF7" />
        <circle cx="62" cy="58" r="3" fill="#234E3C" />
        <circle cx="115" cy="62" r="3" fill="#1E2D4C" />
        <path d="M48 72L60 66L74 78" stroke="#5E8C6F" strokeWidth="2" strokeLinecap="round" />

        {/* Big Window with sky & leaves */}
        <rect x="176" y="34" width="176" height="172" rx="8" fill="#D4EAF7" stroke="#6D4C3D" strokeWidth="6" />
        <line x1="264" y1="34" x2="264" y2="206" stroke="#6D4C3D" strokeWidth="4" />
        <line x1="176" y1="120" x2="352" y2="120" stroke="#6D4C3D" strokeWidth="4" />
        {/* Tree branch outside window */}
        <path d="M182 140C215 112 252 94 316 62" stroke="#6D4C3D" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="212" cy="112" r="14" fill="#5E8C6F" />
        <circle cx="242" cy="96" r="17" fill="#356851" />
        <circle cx="288" cy="74" r="15" fill="#5E8C6F" />
        <circle cx="318" cy="62" r="12" fill="#234E3C" />

        {/* Bookshelf & trailing plant on right */}
        <rect x="382" y="106" width="126" height="8" rx="3" fill="#8D634B" />
        {/* Books */}
        <rect x="394" y="62" width="16" height="44" rx="2" fill="#234E3C" />
        <rect x="413" y="68" width="14" height="38" rx="2" fill="#1E2D4C" />
        <rect x="430" y="60" width="18" height="46" rx="2" fill="#8D634B" />
        <rect x="451" y="70" width="14" height="36" rx="2" fill="#5E8C6F" />
        {/* Potted trailing plant */}
        <rect x="474" y="80" width="24" height="26" rx="4" fill="#C8A07D" stroke="#6D4C3D" strokeWidth="2" />
        <motion.g
          animate={reduce ? undefined : { rotate: [-2, 2, -2] }}
          transition={reduce ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '486px 80px' }}
        >
          <circle cx="480" cy="72" r="8" fill="#356851" />
          <circle cx="492" cy="70" r="9" fill="#5E8C6F" />
          <circle cx="486" cy="64" r="8" fill="#234E3C" />
        </motion.g>

        {/* Left wooden drawers */}
        <rect x="28" y="218" width="114" height="84" rx="5" fill="#C8A07D" stroke="#6D4C3D" strokeWidth="3" />
        <line x1="28" y1="258" x2="142" y2="258" stroke="#6D4C3D" strokeWidth="2.5" />
        <rect x="74" y="234" width="22" height="5" rx="2.5" fill="#6D4C3D" />
        <rect x="74" y="276" width="22" height="5" rx="2.5" fill="#6D4C3D" />

        {/* Cozy Developer Desk on right */}
        <rect x="276" y="220" width="234" height="12" rx="4" fill="#8D634B" stroke="#6D4C3D" strokeWidth="2.5" />
        <rect x="292" y="232" width="12" height="72" rx="3" fill="#6D4C3D" />
        <rect x="480" y="232" width="12" height="72" rx="3" fill="#6D4C3D" />

        {/* Laptop on desk */}
        <rect x="352" y="176" width="66" height="42" rx="5" fill="#1E2D4C" stroke="#182238" strokeWidth="2" />
        <rect x="357" y="181" width="56" height="32" rx="2" fill="#D4EAF7" />
        <path d="M366 194H396M366 202H386" stroke="#234E3C" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M342 218H428L434 222H336L342 218Z" fill="#8D9BB5" />

        {/* Warm mug */}
        <rect x="444" y="198" width="18" height="22" rx="4" fill="#FAF6EE" stroke="#6D4C3D" strokeWidth="2" />
        <path d="M462 204C468 204 468 214 462 214" stroke="#6D4C3D" strokeWidth="2" />

        {/* Forest-green swivel chair */}
        <rect x="246" y="186" width="46" height="54" rx="14" fill="#356851" stroke="#234E3C" strokeWidth="2.5" />
        <rect x="242" y="242" width="54" height="12" rx="6" fill="#234E3C" />
        <line x1="269" y1="254" x2="269" y2="294" stroke="#1E2D4C" strokeWidth="5" />
        <line x1="248" y1="296" x2="290" y2="296" stroke="#1E2D4C" strokeWidth="5" strokeLinecap="round" />
      </svg>

      {/* Character standing inside the workspace */}
      <div className="workspace-character">
        <Character pose="looking" />
      </div>
    </div>
  );
}
