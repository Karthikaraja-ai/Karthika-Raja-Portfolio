import { ProjectItem } from '../../data/portfolioData';

interface ProjectHouseProps {
  project: ProjectItem;
}

function MotifEmblem({ motif, accent }: { motif: ProjectItem['motif']; accent: string }) {
  switch (motif) {
    case 'healthcare':
      return (
        <g>
          <rect x="86" y="45" width="28" height="22" rx="6" fill="#FAF6EE" stroke={accent} strokeWidth="2" />
          <path d="M100 50V62M94 56H106" stroke="#234E3C" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'monitoring':
      return (
        <g>
          <circle cx="100" cy="56" r="12" fill="#FAF6EE" stroke={accent} strokeWidth="2" />
          <path d="M92 57H96L98 51L102 61L104 56H108" stroke="#1E2D4C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'student':
      return (
        <g>
          <rect x="87" y="45" width="26" height="21" rx="4" fill="#FAF6EE" stroke={accent} strokeWidth="2" />
          <path d="M92 52H108M92 57H104M92 62H106" stroke="#8D634B" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'guessing':
      return (
        <g>
          <rect x="88" y="44" width="24" height="24" rx="5" fill="#FAF6EE" stroke={accent} strokeWidth="2" />
          <circle cx="95" cy="51" r="2" fill="#234E3C" />
          <circle cx="105" cy="51" r="2" fill="#234E3C" />
          <circle cx="100" cy="56" r="2" fill="#234E3C" />
          <circle cx="95" cy="61" r="2" fill="#234E3C" />
          <circle cx="105" cy="61" r="2" fill="#234E3C" />
        </g>
      );
    case 'email':
      return (
        <g>
          <rect x="85" y="46" width="30" height="20" rx="4" fill="#FAF6EE" stroke={accent} strokeWidth="2" />
          <path d="M86 48L100 58L114 48" stroke="#6D4C3D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
}

/** Cozy illustrated workshop cottage representing an individual project. */
export default function ProjectHouse({ project }: ProjectHouseProps) {
  return (
    <svg viewBox="0 0 200 150" className="project-house-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Sky & ground */}
      <rect width="200" height="150" rx="14" fill="#E6F2FA" />
      <circle cx="164" cy="30" r="14" fill="#FBE8B6" />
      <path d="M0 116C45 106 130 106 200 118V150H0V116Z" fill="#5E8C6F" />
      <path d="M0 128C60 122 145 124 200 130V150H0V128Z" fill="#356851" />

      {/* Side trees */}
      <circle cx="28" cy="96" r="16" fill="#356851" />
      <rect x="25" y="106" width="6" height="18" rx="2" fill="#6D4C3D" />
      <circle cx="172" cy="98" r="14" fill="#234E3C" />
      <rect x="169" y="106" width="6" height="18" rx="2" fill="#6D4C3D" />

      {/* Cottage body */}
      <rect x="52" y="66" width="96" height="60" rx="4" fill={project.houseColor} stroke="#6D4C3D" strokeWidth="2.2" />

      {/* Chimney */}
      <rect x="122" y="28" width="14" height="28" rx="2" fill="#8D634B" stroke="#6D4C3D" strokeWidth="2" />
      <circle cx="129" cy="18" r="4" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="135" cy="11" r="3" fill="#FFFFFF" fillOpacity="0.55" />

      {/* Pitched roof */}
      <path d="M40 72L100 26L160 72H40Z" fill={project.roofColor} stroke="#1E2D4C" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Gable emblem */}
      <MotifEmblem motif={project.motif} accent={project.roofColor} />

      {/* Door & windows */}
      <rect x="89" y="88" width="22" height="38" rx="11" fill="#8D634B" stroke="#6D4C3D" strokeWidth="2" />
      <circle cx="106" cy="108" r="2" fill="#FAF6EE" />
      <rect x="61" y="86" width="18" height="18" rx="3" fill="#D4EAF7" stroke="#6D4C3D" strokeWidth="2" />
      <path d="M70 86V104M61 95H79" stroke="#6D4C3D" strokeWidth="1.5" />
      <rect x="121" y="86" width="18" height="18" rx="3" fill="#D4EAF7" stroke="#6D4C3D" strokeWidth="2" />
      <path d="M130 86V104M121 95H139" stroke="#6D4C3D" strokeWidth="1.5" />

      {/* Flower accents */}
      <circle cx="46" cy="128" r="3" fill="#FAF6EE" />
      <circle cx="154" cy="128" r="3" fill="#FAF6EE" />
      <circle cx="46" cy="128" r="1.2" fill="#D98B75" />
      <circle cx="154" cy="128" r="1.2" fill="#D98B75" />
    </svg>
  );
}
