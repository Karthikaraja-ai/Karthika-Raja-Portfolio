export const PROFILE = {
  name: 'Karthika Raja',
  firstName: 'KARTHIKA',
  lastName: 'RAJA',
  role: 'DEVELOPER / AI EXPLORER',
  tagline: 'Turning ideas into meaningful digital experiences.',
  degree: 'Second-year B.E. Computer Science and Engineering student',
  aspirations: ['Aspiring AI/ML Engineer', 'Freelance Web Developer'],
  bio: 'Exploring the intersection of clean web interfaces, machine learning, conversational chatbots, and practical AI automation.',
  interests: ['Artificial Intelligence', 'Machine Learning', 'Chatbots', 'Automation'],
  github: 'https://github.com/Karthikaraja-ai',
  location: 'India',
  edition: 'PORTFOLIO // 2026',
};

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    subtitle: 'karthikaraja-k04a',
    cta: 'CONNECT',
    href: 'https://www.linkedin.com/in/karthikaraja-k04a/',
    external: true,
    priority: true,
    ariaLabel: 'Visit LinkedIn profile',
  },
  {
    id: 'email',
    label: 'Email',
    subtitle: 'karthikaraja112008@gmail.com',
    cta: 'MAIL',
    href: 'mailto:karthikaraja112008@gmail.com',
    external: false,
    priority: false,
    ariaLabel: 'Send an email to karthikaraja112008@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    subtitle: 'Karthikaraja-ai',
    cta: 'CODE',
    href: 'https://github.com/Karthikaraja-ai',
    external: true,
    priority: false,
    ariaLabel: 'Visit GitHub profile',
  },
];

export const CONTENTS_ITEMS = [
  { num: '01', label: 'Introduction', href: '#introduction' },
  { num: '02', label: 'Skills', href: '#skills' },
  { num: '03', label: 'Projects', href: '#projects' },
  { num: '04', label: 'Experience & Achievements', href: '#experience' },
  { num: '05', label: 'Services', href: '#services' },
  { num: '06', label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'kural-ai',
    number: '01',
    title: 'KuralAI',
    category: 'Conversational AI / Voice',
    summary:
      'An AI-powered, voice-first learning assistant concept designed to make learning more conversational and accessible.',
    details:
      'KuralAI explores how voice interaction and conversational guidance can lower barriers to learning technical concepts. Built with a focus on natural dialogue, accessible UI, and responsive study flows.',
    github: 'https://github.com/Karthikaraja-ai/KuralAI',
    tags: ['Voice-First AI', 'Conversational UI', 'Learning Assistant'],
    visualType: 'kural',
    previewImage: '/assets/kuralai-preview.png',
    spanClass: 'lg:col-span-2',
    tilt: true,
  },
  {
    id: 'nexora-ai',
    number: '02',
    title: 'NEXORA AI',
    category: 'Desktop Intelligence / Multi-Agent',
    summary:
      'A local-first personal desktop intelligence assistant concept exploring voice interaction and multi-agent coordination.',
    details:
      'NEXORA AI investigates local-first assistant architecture where voice triggers coordinate specialized sub-agents for desktop tasks, context retrieval, and system orchestration.',
    github: 'https://github.com/Karthikaraja-ai/NEXORA-AI',
    tags: ['Local-First', 'Multi-Agent', 'Voice Interface'],
    visualType: 'nexora',
    spanClass: 'lg:col-span-1',
    tilt: false,
  },
  {
    id: 'credit-scoring',
    number: '03',
    title: 'Credit Scoring Model',
    category: 'Machine Learning / FinTech',
    summary:
      'Machine learning project exploring credit-risk classification using financial data.',
    details:
      'Explores data preprocessing, feature selection, and supervised classification techniques on structured financial records to model credit-risk categories.',
    github: 'https://github.com/Karthikaraja-ai/Credit-Scoring-Model',
    tags: ['Python', 'Classification', 'Financial Data'],
    visualType: 'credit',
    spanClass: 'lg:col-span-1',
    tilt: false,
  },
  {
    id: 'speech-emotion',
    number: '04',
    title: 'Speech Emotion Recognition',
    category: 'Audio ML / Neural Networks',
    summary:
      'Machine learning project exploring emotion recognition from speech using audio features and neural networks.',
    details:
      'Focuses on extracting acoustic features from speech signals and training neural network models to classify emotional states from audio recordings.',
    github: 'https://github.com/Karthikaraja-ai/Speech-Emotion-Recognition',
    tags: ['Audio Features', 'Neural Networks', 'Python'],
    visualType: 'speech',
    spanClass: 'lg:col-span-1',
    tilt: true,
  },
  {
    id: 'disease-prediction',
    number: '05',
    title: 'Disease Prediction',
    category: 'Healthcare ML / Classification',
    summary:
      'Machine learning project exploring disease classification from structured healthcare data.',
    details:
      'Investigates supervised learning workflows on structured clinical attributes to assist in early-stage pattern classification and diagnostic exploration.',
    github: 'https://github.com/Karthikaraja-ai/Disease-Prediction-from-Medical-Data',
    tags: ['Healthcare Data', 'ML Classification', 'Python'],
    visualType: 'disease',
    spanClass: 'lg:col-span-1',
    tilt: false,
  },
  {
    id: 'handwritten-char',
    number: '06',
    title: 'Handwritten Character Recognition',
    category: 'Deep Learning / Computer Vision',
    summary:
      'Deep learning project using a CNN to recognise handwritten characters.',
    details:
      'Applies Convolutional Neural Networks (CNNs) to image preprocessing and spatial feature extraction for classifying handwritten characters.',
    github: 'https://github.com/Karthikaraja-ai/Handwritten-Character-Recognition',
    tags: ['CNN', 'Deep Learning', 'Computer Vision'],
    visualType: 'handwritten',
    spanClass: 'lg:col-span-1',
    tilt: false,
  },
  {
    id: 'brandguard-ai',
    number: '07',
    title: 'BrandGuardAI',
    category: 'WeCoders Round 2 / AI Branding',
    summary: 'A project completed during WeCoders Round 2.',
    details:
      'Developed as part of WeCoders Round 2, BrandGuardAI focuses on checking marketing copy and brand content against structured brand rules and guidelines.',
    github: null,
    tags: ['WeCoders Round 2', 'AI Concept', 'Brand Safety'],
    visualType: 'brandguard',
    previewImage: '/assets/brandguard-preview.png',
    spanClass: 'lg:col-span-2',
    tilt: true,
  },
];

export const SKILL_GROUPS = [
  {
    id: 'web',
    index: '01',
    title: 'WEB DEVELOPMENT',
    items: [
      { name: 'HTML', status: 'Core' },
      { name: 'CSS', status: 'Core' },
      { name: 'Responsive Web Design', status: 'Core' },
    ],
  },
  {
    id: 'programming',
    index: '02',
    title: 'PROGRAMMING',
    items: [
      { name: 'Python', status: 'Core' },
      { name: 'Git', status: 'Active' },
      { name: 'GitHub', status: 'Active' },
    ],
  },
  {
    id: 'ai',
    index: '03',
    title: 'ARTIFICIAL INTELLIGENCE',
    items: [
      { name: 'Artificial Intelligence fundamentals', status: 'Foundational' },
      { name: 'Machine Learning fundamentals', status: 'Foundational' },
      { name: 'AI Chatbots', status: 'Exploring' },
      { name: 'AI Automation concepts', status: 'Exploring' },
      { name: 'AI Agent concepts', status: 'Currently learning' },
    ],
  },
  {
    id: 'frameworks',
    index: '04',
    title: 'FRAMEWORKS AND TOOLS',
    items: [
      { name: 'React', status: 'Active' },
      { name: 'Vite', status: 'Active' },
      { name: 'FastAPI', status: 'Exploring' },
    ],
  },
];

export const SERVICES = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Website Development',
    description:
      'Responsive websites, landing pages, personal portfolios and business websites.',
    deliverables: ['Responsive Layouts', 'Editorial & Brand Sites', 'Clean React / Modern CSS'],
    visual: 'web',
  },
  {
    id: 'ai-chatbots',
    number: '02',
    title: 'AI Chatbots',
    description:
      'Conversational chatbot experiences and AI-powered assistant concepts.',
    deliverables: ['Conversational Flows', 'Assistant Prototypes', 'Interactive Interfaces'],
    visual: 'chatbot',
  },
  {
    id: 'ai-automation',
    number: '03',
    title: 'AI Automation',
    description:
      'Workflow automation concepts and practical AI integrations.',
    deliverables: ['Process Mapping', 'AI Tool Integrations', 'Custom Scripts & APIs'],
    visual: 'automation',
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'codealpha',
    index: '01',
    category: 'INTERNSHIP',
    title: 'CodeAlpha Machine Learning Internship',
    detail: 'Four machine learning projects completed.',
    highlights: [
      'Credit Scoring Model',
      'Speech Emotion Recognition',
      'Disease Prediction from Medical Data',
      'Handwritten Character Recognition',
    ],
  },
  {
    id: 'wecoders',
    index: '02',
    category: 'COMPETITION',
    title: 'WeCoders Round 2',
    detail: 'BrandGuardAI project completed.',
    highlights: ['Collaborative rapid build', 'AI-assisted brand rule checking concept'],
  },
  {
    id: 'sih',
    index: '03',
    category: 'HACKATHON',
    title: 'SIH Internal Hackathon Selection',
    detail: 'Team ArogyaX — AIHC / SIH26047.',
    highlights: ['Selected at internal hackathon stage', 'Team ArogyaX'],
  },
  {
    id: 'education',
    index: '04',
    category: 'EDUCATION',
    title: 'B.E. Computer Science and Engineering',
    detail: 'Ongoing undergraduate degree (Second Year).',
    highlights: ['Core CS foundations', 'Self-directed AI/ML & web development'],
  },
];

export const LEARNING_JOURNEY = [
  {
    phase: 'Phase 01',
    title: 'Web Foundations & Craft',
    text: 'Started by building responsive layouts with HTML and CSS, developing an eye for structure, typography, and visual hierarchy.',
  },
  {
    phase: 'Phase 02',
    title: 'Python & Machine Learning',
    text: 'Expanded into Python and core machine learning concepts, completing four applied ML projects during the CodeAlpha internship.',
  },
  {
    phase: 'Phase 03',
    title: 'Conversational AI & Agents',
    text: 'Currently building with React, Vite, and FastAPI while exploring AI chatbots, workflow automation, and AI agent concepts.',
  },
];
