export interface SkillItem {
  id: string;
  name: string;
  note?: string;
  badge?: string;
  motif: 'python' | 'html' | 'css' | 'responsive' | 'agentic' | 'dsa';
}

export type ProjectFilterCategory = 'All' | 'AI/ML' | 'Web Development' | 'Hackathons';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  shortTag: string;
  category: Exclude<ProjectFilterCategory, 'All'>;
  categories: Exclude<ProjectFilterCategory, 'All'>[];
  description: string;
  problem?: string;
  whatItDoes?: string;
  contribution?: string;
  relatedAchievement?: string;
  technologies: string[];
  houseColor: string;
  roofColor: string;
  motif: 'healthcare' | 'monitoring' | 'student' | 'guessing' | 'email';
  /** Optional path to an actual project screenshot in public/projects/ */
  coverImage?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export type AchievementKind =
  | 'prize'
  | 'hackathon'
  | 'college'
  | 'internship'
  | 'workshop'
  | 'editable';

export interface AchievementItem {
  id: string;
  title: string;
  venue: string;
  status: string;
  relatedProject?: string;
  year?: string;
  badge: string;
  description?: string;
  kind: AchievementKind;
  isEditable?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  accent: string;
}

export const PROFILE = {
  name: 'Karthika R',
  title: 'Computer Science Engineering Student | Aspiring AI/ML Engineer',
  heroIntro:
    'Passionate about Artificial Intelligence, Machine Learning, and building practical AI-powered solutions—combining technical foundations with effective AI-assisted development.',
  ctaLabel: 'Explore My World',
  aboutParagraphs: [
    "I'm Karthika Raja, a Computer Science and Engineering graduate-in-progress with a strong interest in technology and building practical digital solutions.",
    'I am passionate about Web Development—building responsive, user-friendly websites—and Artificial Intelligence and Machine Learning, with a focus on creating practical technology solutions that address real-world problems.',
    'Currently, I am strengthening my Machine Learning and AI/ML foundations while exploring AI Agents, intelligent automation, AI integrations, API-based applications, and new ways to build useful AI-powered applications.',
    'Through freelancing, I offer Web Development—modern, responsive personal and business websites, custom web applications, and user-friendly web experiences—alongside AI Automation, including AI-powered chatbots, AI integrations, workflow automation, and custom AI solutions for practical business needs, helping individuals, startups, and businesses turn their ideas into useful digital solutions.',
  ],
  education: {
    degree: 'B.E. Computer Science and Engineering',
    college: 'Gnanamani College of Technology',
    cgpa: '9.2 / 10',
  },
  contact: {
    githubUrl: 'https://github.com/Karthikaraja-ai',
    githubLabel: 'github.com/Karthikaraja-ai',
    linkedinUrl: 'https://www.linkedin.com/in/karthikaraja-k04a/',
    linkedinLabel: 'linkedin.com/in/karthikaraja-k04a',
    email: 'karthikaraja112008@gmail.com',
    closingMessage: 'Thanks for exploring my little world!',
  },
};

export const NAV_SECTIONS = [
  { id: 'world', label: 'World' },
  { id: 'about', label: 'Workspace' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Workshop' },
  { id: 'achievements', label: 'Trophies' },
  { id: 'certifications', label: 'Certs' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'contact', label: 'Desk' },
] as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    note: 'Core programming language for projects and ML exploration',
    motif: 'python',
  },
  {
    id: 'html',
    name: 'HTML',
    note: 'Semantic structure for accessible web pages',
    motif: 'html',
  },
  {
    id: 'css',
    name: 'CSS',
    note: 'Custom styling, layout systems, and visual craft',
    motif: 'css',
  },
  {
    id: 'responsive',
    name: 'Responsive Web Design',
    note: 'Adaptive interfaces across mobile, tablet, and desktop',
    motif: 'responsive',
  },
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    note: 'Exploring intelligent workflows and AI-driven systems',
    motif: 'agentic',
  },
  {
    id: 'dsa',
    name: 'Data Structures and Algorithms',
    badge: 'Currently Learning',
    note: 'Building problem-solving and algorithmic foundations',
    motif: 'dsa',
  },
];

export const PROJECT_CATEGORIES: readonly ProjectFilterCategory[] = [
  'All',
  'AI/ML',
  'Web Development',
  'Hackathons',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kuralai',
    number: '01',
    name: 'KuralAI – Voice-First Learning Assistant',
    shortTag: 'Hackathon · AI/ML',
    category: 'Hackathons',
    categories: ['Hackathons', 'AI/ML'],
    description:
      'A voice-first learning companion designed for Indian students, combining tutoring and translation in English, Tamil, and Tanglish.',
    problem:
      'Many Indian students struggle with learning tools that only support formal English and do not adapt to natural regional or bilingual speech.',
    whatItDoes:
      'Provides voice-first tutoring and translation across English, Tamil, and Tanglish to make technical and academic concepts easier to understand.',
    contribution:
      'Built during the Scaler × Wispr Flow hackathon, developing the Python-based multilingual learning workflow supporting English, Tamil, and Tanglish.',
    relatedAchievement: 'Scaler × Wispr Flow Hackathon – Round 1 Progression',
    technologies: ['Python', 'Gemini API', 'Multilingual AI'],
    houseColor: '#FFFDF8',
    roofColor: '#1E2D4C',
    motif: 'monitoring',
    coverImage: '/projects/kuralai-preview.svg',
    githubUrl: 'https://github.com/Karthikaraja-ai/KuralAI',
    liveUrl: 'https://kural-ai-eta.vercel.app/',
  },
  {
    id: 'brandguard-ai',
    number: '02',
    name: 'BrandGuardAI',
    shortTag: 'Hackathon · Web App',
    category: 'Hackathons',
    categories: ['Hackathons', 'Web Development'],
    description:
      'A content-checking solution designed to identify misleading or prohibited phrases and review content against approved brand guidelines before publication.',
    problem:
      'Teams risk publishing off-brand, misleading, or non-compliant copy when reviewing content manually against brand rules.',
    whatItDoes:
      'Checks draft content against approved brand guidelines to flag misleading or prohibited phrases prior to publication.',
    contribution:
      'Developed during the WeCoders hackathon, leading Team CodeCrew through Round 2 and implementing the responsive web interface deployed on Vercel.',
    relatedAchievement: 'WeCoders Hackathon (Codex 48) – Round 2 Completed',
    technologies: ['CSS', 'Web Development', 'Brand Guidelines'],
    houseColor: '#FFFDF8',
    roofColor: '#234E3C',
    motif: 'email',
    coverImage: '/projects/brandguard-ai.jpg',
    githubUrl: 'https://github.com/Karthikaraja-ai/BrandGuard-AI',
    liveUrl: 'https://brand-guard-ai-chi.vercel.app',
  },
  {
    id: 'credit-scoring-model',
    number: '03',
    name: 'Credit Scoring Model',
    shortTag: 'AI / Machine Learning · CodeAlpha',
    category: 'AI/ML',
    categories: ['AI/ML'],
    description:
      "A machine learning project that predicts loan applicants' creditworthiness using the German Credit dataset.",
    problem:
      'Financial lenders need consistent, data-driven ways to evaluate loan applicant credit risk from historical financial attributes.',
    whatItDoes:
      'Classifies loan applicants as creditworthy or high-risk using structured features from the German Credit dataset.',
    contribution:
      'Implemented data preprocessing and trained comparative classification models (Logistic Regression, Decision Tree, and Random Forest) in Python as part of the CodeAlpha ML internship.',
    relatedAchievement: 'CodeAlpha Machine Learning Internship',
    technologies: ['Python', 'Scikit-learn', 'Logistic Regression', 'Decision Tree', 'Random Forest'],
    houseColor: '#FFFDF8',
    roofColor: '#234E3C',
    motif: 'monitoring',
    coverImage: '/projects/credit-scoring-model.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/Credit-Scoring-Model',
  },
  {
    id: 'speech-emotion-recognition',
    number: '04',
    name: 'Speech Emotion Recognition',
    shortTag: 'AI / Machine Learning · CodeAlpha',
    category: 'AI/ML',
    categories: ['AI/ML'],
    description:
      'A deep learning project that identifies emotions from speech audio using the RAVDESS dataset.',
    problem:
      'Understanding human intent in voice interfaces requires recognizing emotional tone from raw audio signals rather than text alone.',
    whatItDoes:
      'Extracts acoustic MFCC features from speech recordings in the RAVDESS dataset and classifies the underlying emotion using deep learning.',
    contribution:
      'Built the audio feature extraction pipeline and deep learning training notebook in Python/Jupyter Notebook during the CodeAlpha ML internship.',
    relatedAchievement: 'CodeAlpha Machine Learning Internship',
    technologies: ['Python', 'Jupyter Notebook', 'MFCC', 'RAVDESS Dataset', 'Deep Learning'],
    houseColor: '#FFFDF8',
    roofColor: '#1E2D4C',
    motif: 'email',
    coverImage: '/projects/speech-emotion-recognition.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/Speech-Emotion-Recognition',
  },
  {
    id: 'disease-prediction',
    number: '05',
    name: 'Disease Prediction from Medical Data',
    shortTag: 'AI / Machine Learning · CodeAlpha',
    category: 'AI/ML',
    categories: ['AI/ML'],
    description:
      'A machine learning project that predicts possible disease categories using structured medical data.',
    problem:
      'Early screening workflows benefit from structured models that can surface potential disease risks from clinical parameters.',
    whatItDoes:
      'Processes structured patient medical records and predicts possible disease categories using supervised machine learning.',
    contribution:
      'Developed the Python data preprocessing and predictive modeling workflow during the CodeAlpha Machine Learning internship.',
    relatedAchievement: 'CodeAlpha Machine Learning Internship',
    technologies: ['Python', 'Machine Learning'],
    houseColor: '#FFFDF8',
    roofColor: '#356851',
    motif: 'healthcare',
    coverImage: '/projects/disease-prediction.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/Disease-Prediction-from-Medical-Data',
  },
  {
    id: 'handwritten-character-recognition',
    number: '06',
    name: 'Handwritten Character Recognition',
    shortTag: 'AI / Machine Learning · CodeAlpha',
    category: 'AI/ML',
    categories: ['AI/ML'],
    description:
      'A CNN-based deep learning project that recognizes handwritten digits and characters using the EMNIST Balanced dataset.',
    problem:
      'Digitizing handwritten notes requires models capable of distinguishing varied handwriting styles across both digits and letters.',
    whatItDoes:
      'Trains a Convolutional Neural Network (CNN) on the EMNIST Balanced dataset to classify handwritten digits and characters.',
    contribution:
      'Implemented the CNN model architecture, dataset preparation, and evaluation pipeline in Python for the CodeAlpha ML internship.',
    relatedAchievement: 'CodeAlpha Machine Learning Internship',
    technologies: ['Python', 'CNN', 'EMNIST Balanced Dataset', 'Deep Learning'],
    houseColor: '#FFFDF8',
    roofColor: '#6D4C3D',
    motif: 'student',
    coverImage: '/projects/handwritten-character-recognition.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/Handwritten-Character-Recognition',
  },
  {
    id: 'srelle',
    number: '07',
    name: 'SRÉLLE – E-commerce Website',
    shortTag: 'E-commerce Website',
    category: 'Web Development',
    categories: ['Web Development'],
    description:
      'An e-commerce website project hosted on GitHub (srelle-store).',
    problem:
      'Online storefronts require clear product presentation and intuitive browsing.',
    whatItDoes:
      'E-commerce storefront project maintained in the srelle-store repository.',
    contribution:
      'Created and structured the storefront project repository.',
    technologies: ['E-commerce Website'],
    houseColor: '#FFFDF8',
    roofColor: '#6D4C3D',
    motif: 'student',
    coverImage: '/projects/srelle.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/srelle-store',
  },
  {
    id: 'mediq',
    number: '08',
    name: "MediQ – Innovision'26",
    shortTag: 'Hackathon · Second Place',
    category: 'Hackathons',
    categories: ['Hackathons', 'AI/ML'],
    description:
      "Healthcare innovation project presented at Innovision'26 (SYMCOSCI'26), Muthayammal Engineering College, earning Second Place.",
    problem:
      'Healthcare workflows often face delays when patient intake and preliminary organization are handled manually.',
    whatItDoes:
      'Presents a structured healthcare innovation concept showcased at the Innovision event.',
    contribution:
      "Designed and presented the MediQ innovation prototype at Muthayammal Engineering College's SYMCOSCI'26 symposium, securing Second Place.",
    relatedAchievement: "Innovision'26 (SYMCOSCI'26) – Second Place",
    technologies: ['Healthcare Innovation', 'Prototype'],
    houseColor: '#FFFDF8',
    roofColor: '#8D634B',
    motif: 'healthcare',
    coverImage: '/projects/mediq.webp',
  },
  {
    id: 'aihc',
    number: '09',
    name: 'AIHC – AI-Based Healthcare Pre-Consultation System',
    shortTag: 'Web · SIH Internal Selection',
    category: 'Web Development',
    categories: ['Web Development', 'AI/ML', 'Hackathons'],
    description:
      'A prototype for AI-based healthcare pre-consultation and patient information processing built for the Ministry of Ayush problem statement (SIH26047, Team ArogyaX).',
    problem:
      'Pre-consultation patient intake can be time-consuming without structured digital collection of symptoms and background.',
    whatItDoes:
      'Provides a web-based pre-consultation interface for structured patient information processing.',
    contribution:
      'Built with Team ArogyaX for the Smart India Hackathon internal round (SIH26047), achieving Internal Selection and a Top Pick score of 8.7.',
    relatedAchievement: 'SIH Internal Hackathon – Team ArogyaX (Top Pick 8.7)',
    technologies: ['TypeScript', 'HTML', 'CSS', 'Responsive Web Design'],
    houseColor: '#FFFDF8',
    roofColor: '#234E3C',
    motif: 'healthcare',
    coverImage: '/projects/aihc.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/AIHC',
    liveUrl: 'https://aihc-eight.vercel.app',
  },
  {
    id: 'email-classifier',
    number: '10',
    name: 'Email Spam Classifier',
    shortTag: 'AI / Machine Learning',
    category: 'AI/ML',
    categories: ['AI/ML'],
    description:
      'AI-powered Email Spam Classifier built using Python, Flask, Scikit-learn, TF-IDF, and NLTK to classify emails as Spam or Ham with a web interface.',
    problem:
      'Inboxes receive unwanted spam messages that need automated text filtering.',
    whatItDoes:
      'Vectorizes email text with TF-IDF and NLTK preprocessing and classifies messages as Spam or Ham through a Flask web interface.',
    contribution:
      'Implemented NLP preprocessing, Scikit-learn model integration, and the Flask web UI.',
    technologies: ['Python', 'Flask', 'Scikit-learn', 'TF-IDF', 'NLTK'],
    houseColor: '#FFFDF8',
    roofColor: '#356851',
    motif: 'email',
    coverImage: '/projects/email-spam-classifier.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/Email_Spam_Classifier',
    liveUrl: 'https://email-spam-classifier-1-zx8g.onrender.com/',
  },
  {
    id: 'student-management',
    number: '11',
    name: 'Student Management System',
    shortTag: 'Python · SQLite',
    category: 'Web Development',
    categories: ['Web Development'],
    description: 'A Student Management System developed using Python and SQLite.',
    problem:
      'Managing student records manually is error-prone without structured storage.',
    whatItDoes:
      'Provides CRUD operations to create, read, update, and delete student records backed by SQLite.',
    contribution:
      'Designed the modular Python application and SQLite database layer.',
    technologies: ['Python', 'SQLite', 'CRUD'],
    houseColor: '#FFFDF8',
    roofColor: '#8D634B',
    motif: 'student',
    coverImage: '/projects/student-management.jpg',
    githubUrl: 'https://github.com/Karthikaraja-ai/Student_Management_System',
  },
  {
    id: 'number-guessing',
    number: '12',
    name: 'Number Guessing Game',
    shortTag: 'Web Development',
    category: 'Web Development',
    categories: ['Web Development'],
    description:
      'Web application built using HTML, CSS, and JavaScript that generates a random number between 1 and 100 with Too High / Too Low hints.',
    problem:
      'Interactive browser mini-game demonstrating core client-side state and feedback loops.',
    whatItDoes:
      'Generates a random target number between 1 and 100 and guides the player with Too High / Too Low hints.',
    contribution:
      'Built using HTML, CSS, and JavaScript and deployed to Vercel.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    houseColor: '#FFFDF8',
    roofColor: '#356851',
    motif: 'guessing',
    coverImage: '/projects/number-guessing-game.png',
    githubUrl: 'https://github.com/Karthikaraja-ai/Number_Guessing_Game',
    liveUrl: 'https://number-guessing-game-karthika08.vercel.app',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'mediq',
    title: "MediQ – Innovision'26",
    venue: "Muthayammal Engineering College (SYMCOSCI'26)",
    status: 'Second Place',
    relatedProject: "MediQ – Innovision'26",
    year: '2026',
    badge: 'Second Place',
    description:
      "Secured Second Place in Innovision at the National Level Technical Symposium SYMCOSCI'26 (31st July 2026) for the MediQ healthcare innovation project.",
    kind: 'prize',
  },
  {
    id: 'aihc-sih-internal',
    title: 'AIHC / SIH Internal Hackathon (SIH26047)',
    venue: 'Smart India Hackathon – Internal Selection (Team ArogyaX)',
    status: 'Internal Selection · Top Pick (8.7)',
    relatedProject: 'AIHC',
    badge: 'Internal Selection',
    description:
      'Selected in the internal college hackathon for the Ministry of Ayush problem statement (SIH26047) with Team ArogyaX, earning a Top Pick evaluation of 8.7.',
    kind: 'hackathon',
  },
  {
    id: 'scaler-wispr',
    title: 'Scaler × Wispr Flow Hackathon',
    venue: 'Scaler × Wispr Flow (India Runs on Voice)',
    status: 'Round 1 Progression',
    relatedProject: 'KuralAI – Voice-First Learning Assistant',
    year: '2026',
    badge: 'Round 1',
    description:
      'Built KuralAI, a voice-first multilingual learning companion for Indian students (English, Tamil, Tanglish), achieving Round 1 progression.',
    kind: 'hackathon',
  },
  {
    id: 'wecoders',
    title: 'WeCoders Hackathon (Codex 48)',
    venue: 'WeCodeCoders × Inkloom',
    status: 'Round 2 Completed',
    relatedProject: 'BrandGuardAI',
    year: '2026',
    badge: 'Round 2',
    description:
      'Led Team CodeCrew as Team Leader and completed Round 2 of Codex 48 (24 October – 3 November 2026) with the BrandGuardAI content-checking project.',
    kind: 'hackathon',
  },
  {
    id: 'codealpha-internship',
    title: 'CodeAlpha Machine Learning Internship',
    venue: 'CodeAlpha',
    status: 'Completed (4 ML Projects) · Certificate Awaited',
    relatedProject: 'Credit Scoring Model, Speech Emotion Recognition, Disease Prediction, Handwritten Character Recognition',
    badge: 'Internship',
    description:
      'Completed four machine learning projects covering tabular credit scoring, RAVDESS speech emotion recognition, medical disease prediction, and EMNIST CNN character recognition.',
    kind: 'internship',
  },
  {
    id: 'zeroorigin',
    title: 'ZERO ORIGIN 2026',
    venue: 'Rotaract Club of SNS College of Technology, Coimbatore',
    status: 'Round 1 Winner & Round 2 Participant',
    year: '2026',
    badge: 'Round 1 Winner',
    description:
      'Won Round 1 and successfully completed Round 2 – Build & Develop in the ZERO ORIGIN 2026 online student hackathon.',
    kind: 'prize',
  },
  {
    id: 'ksr-poster',
    title: 'SPRING FEST 2K26 – Idea Pitch',
    venue: 'K.S.R. College of Engineering, Tiruchengode',
    status: 'Participant',
    year: '2026',
    badge: 'College Event',
    description:
      'Participated in Idea Pitch at the 26th National Level Technical Symposium SPRING FEST 2K26 organized by the Department of IT (21-08-2026).',
    kind: 'college',
  },
  {
    id: 'erode-sengunthar-botathon',
    title: 'BOTATHON 2K26',
    venue: 'Erode Sengunthar Engineering College (Autonomous), Perundurai',
    status: 'Participant',
    year: '2026',
    badge: 'Technical Event',
    description:
      'Participated in BOTATHON 2K26 organized by the Department of Computer Science and Engineering (01st October 2026).',
    kind: 'college',
  },
  {
    id: 'tagore-ai-fusion',
    title: 'AI FUSION 2026',
    venue: 'Tagore Institute of Engineering and Technology, Salem × iGeN Technologies',
    status: 'Participant',
    year: '2026',
    badge: 'Technical Event',
    description:
      'Participated in the AI FUSION 2026 Multidisciplinary AI Innovation Hackathon (09th October 2026).',
    kind: 'college',
  },
  {
    id: 'future-se-workshop',
    title: 'Future of Software Engineering in AI Era',
    venue: 'Scaler Masterclass',
    status: 'Completed',
    year: '2026',
    badge: 'Masterclass',
    description:
      'Participated in the Future of Software Engineering in AI Era Masterclass (29th October 2026).',
    kind: 'workshop',
  },
  {
    id: 'indian-info-tech',
    title: 'Advancing Innovation in Embedded Systems through AI',
    venue: 'Indian Info Tech Research & Training Center, Namakkal',
    status: 'Completed',
    year: '2026',
    badge: 'Workshop',
    description:
      'Completed the workshop on Advancing Innovation in Embedded Systems through Artificial Intelligence (06.10.2026).',
    kind: 'workshop',
  },
  {
    id: 'alfrah-cognix-ambassador',
    title: 'Campus Ambassador',
    venue: 'Alfrah Cognix Innovations Pvt. Ltd.',
    status: 'Completed',
    year: '2026',
    badge: 'Campus Ambassador',
    description:
      'Served as Campus Ambassador promoting technical initiatives and student engagement (29-10-2026).',
    kind: 'college',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'fcc-rwd',
    title: 'HTML, CSS and Responsive Web Design',
    issuer: 'freeCodeCamp',
    accent: '#234E3C',
  },
  {
    id: 'hp-ai',
    title: 'AI for Beginners',
    issuer: 'HP',
    accent: '#1E2D4C',
  },
];
