export type CertificateCategory =
  | 'College Events'
  | 'Hackathons & Competitions'
  | 'Internships'
  | 'Workshops'
  | 'Technical Events'
  | 'Other Achievements';

export const CERTIFICATE_CATEGORIES: readonly CertificateCategory[] = [
  'College Events',
  'Hackathons & Competitions',
  'Internships',
  'Workshops',
  'Technical Events',
  'Other Achievements',
] as const;

export interface CertificateEntry {
  id: string;
  title: string;
  institution: string;
  category: CertificateCategory;
  year?: string;
  /**
   * Path relative to `public/` (supports .jpg, .jpeg, .png, .webp).
   * Example: '/certificates/muthayammal/mediq-innovision.jpg'
   * Leave undefined until the actual certificate image file is added.
   */
  imageSrc?: string;
  /** Folder where the user should place the actual certificate image. */
  expectedFolder: string;
  /** Optional note shown when the certificate image or details are pending. */
  note?: string;
  /** Optional subtle status badge when certificate is awaited */
  statusLabel?: string;
  accent: string;
}

/**
 * Centralized certificate registry.
 * To display a certificate image:
 * 1. Place your JPG, PNG, or WebP file inside the corresponding `public/certificates/...` folder.
 * 2. Set `imageSrc` to the path starting with `/certificates/...`.
 * 3. Add new entries to this array without modifying the gallery component.
 */
export const CERTIFICATES_DATA: CertificateEntry[] = [
  {
    id: 'muthayammal-mediq',
    title: "SYMCOSCI'26 – Second Place in Innovision (MediQ)",
    institution: 'Muthayammal Engineering College',
    category: 'College Events',
    year: '2026',
    imageSrc: '/certificates/muthayammal/muthayammal-symcosci26-innovision.jpg',
    expectedFolder: 'public/certificates/muthayammal/',
    accent: '#234E3C',
  },
  {
    id: 'ksr-poster',
    title: 'SPRING FEST 2K26 – Idea Pitch (Poster Presentation)',
    institution: 'K.S.R. College of Engineering, Tiruchengode',
    category: 'College Events',
    year: '2026',
    imageSrc: '/certificates/ksr/ksr-spring-fest-2k26.jpg',
    expectedFolder: 'public/certificates/ksr/',
    accent: '#1E2D4C',
  },
  {
    id: 'erode-sengunthar-botathon',
    title: 'BOTATHON 2K26 – Certificate of Participation',
    institution: 'Erode Sengunthar Engineering College (Autonomous)',
    category: 'Technical Events',
    year: '2026',
    imageSrc: '/certificates/erode-sengunthar/erode-sengunthar-botathon-2k26.jpg',
    expectedFolder: 'public/certificates/erode-sengunthar/',
    accent: '#356851',
  },
  {
    id: 'tagore-ai-fusion',
    title: 'AI Fusion 2026 – Multidisciplinary AI Innovation Hackathon',
    institution: 'Tagore Institute of Engineering and Technology, Salem',
    category: 'Technical Events',
    year: '2026',
    imageSrc: '/certificates/tagore/tagore-ai-fusion-2026.jpg',
    expectedFolder: 'public/certificates/tagore/',
    accent: '#6D4C3D',
  },
  {
    id: 'indian-info-tech-pending',
    title: 'Advancing Innovation in Embedded Systems through AI',
    institution: 'Indian Info Tech Research & Training Center, Namakkal',
    category: 'Workshops',
    year: '2026',
    imageSrc: '/certificates/indian-info-tech/iit-namakkal-workshop.jpg',
    expectedFolder: 'public/certificates/indian-info-tech/',
    accent: '#8D634B',
  },
  {
    id: 'alfrah-cognix-ambassador',
    title: 'Certificate of Campus Ambassador',
    institution: 'Alfrah Cognix Innovations Pvt. Ltd.',
    category: 'Other Achievements',
    year: '2026',
    imageSrc: '/certificates/other/alfrah-cognix-campus-ambassador.png',
    expectedFolder: 'public/certificates/other/',
    accent: '#1E2D4C',
  },
  {
    id: 'scaler-wispr-kuralai',
    title: 'Scaler × Wispr Flow – India Runs on Voice (Prompt Whisperer)',
    institution: 'Scaler × Wispr Flow',
    category: 'Hackathons & Competitions',
    year: '2026',
    imageSrc: '/certificates/hackathons/scaler-wispr-flow-india-runs-on-voice.png',
    expectedFolder: 'public/certificates/hackathons/',
    accent: '#1E2D4C',
  },
  {
    id: 'wecoders-round2',
    title: 'Codex 48 – Round 2 (Team Leader · CodeCrew)',
    institution: 'WeCodeCoders × Inkloom',
    category: 'Hackathons & Competitions',
    year: '2026',
    imageSrc: '/certificates/hackathons/wecoders-codex48-round2.png',
    expectedFolder: 'public/certificates/hackathons/',
    accent: '#234E3C',
  },
  {
    id: 'zeroorigin-r1-r2',
    title: 'ZERO ORIGIN 2026 – Round 2 (Build & Develop)',
    institution: 'Rotaract Club of SNS College of Technology, Coimbatore',
    category: 'Hackathons & Competitions',
    year: '2026',
    imageSrc: '/certificates/hackathons/zero-origin-2026-round2.png',
    expectedFolder: 'public/certificates/hackathons/',
    accent: '#356851',
  },
  {
    id: 'codealpha-ml-internship',
    title: 'Machine Learning Internship – Certificate Awaited',
    institution: 'CodeAlpha',
    category: 'Internships',
    expectedFolder: 'public/certificates/internships/',
    statusLabel: 'Awaiting Certificate',
    note: 'Completed four ML projects: Credit Scoring Model, Speech Emotion Recognition, Disease Prediction from Medical Data, and Handwritten Character Recognition.',
    accent: '#234E3C',
  },
  {
    id: 'future-se-ai-workshop',
    title: 'Future of Software Engineering in AI Era Masterclass',
    institution: 'Scaler Masterclass',
    category: 'Workshops',
    year: '2026',
    imageSrc: '/certificates/workshops/future-software-engineering-ai-era.png',
    expectedFolder: 'public/certificates/workshops/',
    accent: '#6D4C3D',
  },
  {
    id: 'fcc-rwd',
    title: 'Legacy Responsive Web Design V8',
    institution: 'freeCodeCamp',
    category: 'Other Achievements',
    year: '2026',
    imageSrc: '/certificates/other/freecodecamp-responsive-web-design.png',
    expectedFolder: 'public/certificates/other/',
    accent: '#234E3C',
  },
  {
    id: 'hp-ai',
    title: 'AI for Beginners',
    institution: 'HP LIFE | HP Foundation',
    category: 'Other Achievements',
    year: '2026',
    imageSrc: '/certificates/other/hp-life-ai-for-beginners.png',
    expectedFolder: 'public/certificates/other/',
    accent: '#1E2D4C',
  },
];
