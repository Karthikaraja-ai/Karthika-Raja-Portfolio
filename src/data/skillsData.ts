export type SkillCategoryId =
  | 'programming-web'
  | 'ai-ml'
  | 'ai-dev-tools'
  | 'ai-integration'
  | 'dev-deployment'
  | 'creative-ai';

export type ProficiencyLabel =
  | 'Intermediate'
  | 'Practical Experience'
  | 'Basic Knowledge'
  | 'Exploring'
  | 'Tools Used';

export type SkillLogoId =
  | 'python'
  | 'fastapi'
  | 'api'
  | 'react'
  | 'scikit-learn'
  | 'flask'
  | 'html'
  | 'css'
  | 'responsive'
  | 'ml'
  | 'ai-agents'
  | 'sqlite'
  | 'git'
  | 'chatgpt'
  | 'gemini'
  | 'cursor'
  | 'copilot'
  | 'gemini-code-assist'
  | 'v0'
  | 'openai-api'
  | 'gemini-api'
  | 'ollama'
  | 'langgraph'
  | 'vscode'
  | 'github'
  | 'supabase'
  | 'vercel'
  | 'canva'
  | 'higgsfield'
  | 'google-flow'
  | 'veo'
  | 'elevenlabs';

export interface SkillEntry {
  id: string;
  name: string;
  category: SkillCategoryId;
  proficiency: ProficiencyLabel;
  shortDesc: string;
  details: string;
  logo: SkillLogoId;
  /** Bento span hint for desktop layout */
  span?: 'wide' | 'normal' | 'compact';
  /** Actual projects where this skill/tool was used */
  usedInProjects?: string[];
}

export interface SkillCategoryMeta {
  id: SkillCategoryId;
  title: string;
  filterLabel: string;
  subtitle: string;
  tier: 'primary' | 'standard' | 'secondary';
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    id: 'programming-web',
    title: 'Programming & Web Development',
    filterLabel: 'Programming & Web',
    subtitle: 'Core languages and responsive web foundations I build with directly.',
    tier: 'primary',
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    filterLabel: 'AI & ML',
    subtitle: 'Foundational machine learning concepts and ongoing exploration into AI agents.',
    tier: 'primary',
  },
  {
    id: 'ai-dev-tools',
    title: 'AI Development Tools',
    filterLabel: 'AI Dev Tools',
    subtitle: 'AI coding assistants and interfaces I use to learn, prototype, and iterate faster.',
    tier: 'standard',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration & Agent Technologies',
    filterLabel: 'AI Integration',
    subtitle: 'APIs, local model runners, and orchestration frameworks I am actively exploring.',
    tier: 'standard',
  },
  {
    id: 'dev-deployment',
    title: 'Development & Deployment',
    filterLabel: 'Dev & Deployment',
    subtitle: 'Everyday editor, version control, database, and hosting workflow tools.',
    tier: 'standard',
  },
  {
    id: 'creative-ai',
    title: 'Creative AI & Multimedia Tools',
    filterLabel: 'Creative AI',
    subtitle: 'Supporting tools for presentations, visual media, and audio generation.',
    tier: 'secondary',
  },
];

export const SKILLS_DATA: SkillEntry[] = [
  // 1. Programming & Web Development
  {
    id: 'python',
    name: 'Python',
    category: 'programming-web',
    proficiency: 'Intermediate',
    shortDesc: 'Core programming language for ML coursework, data handling, and backend scripts.',
    details:
      'Used across my CodeAlpha Machine Learning projects, Flask-based Email Spam Classifier, SQLite Student Management System, and KuralAI prototype.',
    logo: 'python',
    span: 'wide',
    usedInProjects: [
      'Credit Scoring Model',
      'Speech Emotion Recognition',
      'Disease Prediction',
      'Handwritten Character Recognition',
      'KuralAI',
      'Email Spam Classifier',
      'Student Management System',
    ],
  },
  {
    id: 'responsive-web',
    name: 'Responsive Web Application Development',
    category: 'programming-web',
    proficiency: 'Intermediate',
    shortDesc: 'Building adaptive layouts and interactive interfaces across mobile, tablet, and desktop.',
    details:
      'Practiced through responsive storefronts, hackathon web prototypes, and mobile-first CSS grid and flexbox architectures.',
    logo: 'responsive',
    span: 'wide',
    usedInProjects: ['BrandGuardAI', 'AIHC', 'SRÉLLE', 'Number Guessing Game'],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'programming-web',
    proficiency: 'Practical Experience',
    shortDesc: 'Semantic markup for accessible, well-structured web pages.',
    details:
      'Used to structure multi-section web pages, forms, interactive modals, and accessible document landmarks.',
    logo: 'html',
    span: 'normal',
    usedInProjects: ['SRÉLLE', 'AIHC', 'Number Guessing Game'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'programming-web',
    proficiency: 'Practical Experience',
    shortDesc: 'Custom styling, layout systems, animations, and responsive breakpoints.',
    details:
      'Applied across custom CSS design systems, Grid/Flexbox layouts, and polished interactive hover and transition states.',
    logo: 'css',
    span: 'normal',
    usedInProjects: ['BrandGuardAI', 'SRÉLLE', 'AIHC', 'Number Guessing Game'],
  },

  // 2. AI & Machine Learning
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'ai-ml',
    proficiency: 'Basic Knowledge',
    shortDesc: 'Foundational ML concepts; currently strengthening core theory and model evaluation.',
    details:
      'Hands-on learning with Logistic Regression, Decision Trees, Random Forests, TF-IDF, MFCC audio features, and introductory CNNs through internship tasks.',
    logo: 'ml',
    span: 'wide',
    usedInProjects: [
      'Credit Scoring Model',
      'Speech Emotion Recognition',
      'Disease Prediction',
      'Handwritten Character Recognition',
      'Email Spam Classifier',
    ],
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    category: 'ai-ml',
    proficiency: 'Exploring',
    shortDesc: 'Currently exploring agent development concepts and multi-step workflows.',
    details:
      'Learning how structured prompts, tool-calling patterns, and stateful agent graphs work in practical prototypes.',
    logo: 'ai-agents',
    span: 'wide',
    usedInProjects: ['KuralAI'],
  },

  // 3. AI-Powered Development Tools
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'ai-dev-tools',
    proficiency: 'Tools Used',
    shortDesc: 'Conversational AI for concept clarification, debugging, and brainstorming.',
    details:
      'Used as a study and debugging companion when exploring Python libraries, algorithms, and project architecture.',
    logo: 'chatgpt',
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    category: 'ai-dev-tools',
    proficiency: 'Tools Used',
    shortDesc: 'Multimodal AI assistant for research, ideation, and technical writing.',
    details:
      'Used to research technical concepts, compare implementation approaches, and structure hackathon ideas.',
    logo: 'gemini',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'ai-dev-tools',
    proficiency: 'Tools Used',
    shortDesc: 'AI-assisted code editor for faster iteration and codebase navigation.',
    details:
      'Used to accelerate UI prototyping, inspect multi-file edits, and learn clean code patterns.',
    logo: 'cursor',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    category: 'ai-dev-tools',
    proficiency: 'Tools Used',
    shortDesc: 'In-editor AI pair programmer for inline code suggestions.',
    details:
      'Used inside VS Code for boilerplate assistance and speeding up routine coding tasks.',
    logo: 'copilot',
  },
  {
    id: 'gemini-code-assist',
    name: 'Gemini Code Assist',
    category: 'ai-dev-tools',
    proficiency: 'Tools Used',
    shortDesc: 'AI coding assistant for code explanations and refactoring support.',
    details:
      'Used to review code snippets, understand unfamiliar patterns, and improve readability.',
    logo: 'gemini-code-assist',
  },
  {
    id: 'v0',
    name: 'v0',
    category: 'ai-dev-tools',
    proficiency: 'Tools Used',
    shortDesc: 'Generative UI tool for exploring component layouts and visual drafts.',
    details:
      'Used during early UI exploration to test layout ideas before refining them by hand.',
    logo: 'v0',
  },

  // 4. AI Integration & Agent Technologies
  {
    id: 'openai-api',
    name: 'OpenAI API',
    category: 'ai-integration',
    proficiency: 'Exploring',
    shortDesc: 'Exploring API integration for text generation and app features.',
    details:
      'Experimenting with prompt requests and structured responses in small prototype applications.',
    logo: 'openai-api',
  },
  {
    id: 'gemini-api',
    name: 'Gemini API',
    category: 'ai-integration',
    proficiency: 'Exploring',
    shortDesc: 'Exploring multimodal API integration for AI-assisted workflows.',
    details:
      'Learning how to connect frontend and Python prototypes to Gemini models.',
    logo: 'gemini-api',
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'ai-integration',
    proficiency: 'Exploring',
    shortDesc: 'Running and testing local open-weight AI models on-device.',
    details:
      'Exploring local LLM inference for offline experimentation without relying solely on cloud APIs.',
    logo: 'ollama',
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'ai-integration',
    proficiency: 'Exploring',
    shortDesc: 'Learning graph-based agent state and workflow orchestration.',
    details:
      'Studying node-and-edge agent patterns to understand how multi-step AI workflows are structured.',
    logo: 'langgraph',
  },

  // 5. Development & Deployment
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'dev-deployment',
    proficiency: 'Tools Used',
    shortDesc: 'Primary code editor for Python, web development, and debugging.',
    details:
      'Daily development environment with Python, TypeScript, and Git extensions.',
    logo: 'vscode',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'dev-deployment',
    proficiency: 'Tools Used',
    shortDesc: 'Version control, repository hosting, and project tracking.',
    details:
      'Used to manage source code, track commits, and publish all my open repositories.',
    logo: 'github',
    usedInProjects: ['All Repositories'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'dev-deployment',
    proficiency: 'Exploring',
    shortDesc: 'Exploring Postgres database, authentication, and backend APIs.',
    details:
      'Used while exploring full-stack hackathon prototypes that need hosted storage and auth.',
    logo: 'supabase',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'dev-deployment',
    proficiency: 'Tools Used',
    shortDesc: 'Deploying frontend web apps and live hackathon demos.',
    details:
      'Used to host live web applications directly from GitHub repositories.',
    logo: 'vercel',
    usedInProjects: ['BrandGuardAI', 'AIHC', 'Number Guessing Game'],
  },

  // 6. Creative AI & Multimedia Tools
  {
    id: 'canva',
    name: 'Canva',
    category: 'creative-ai',
    proficiency: 'Tools Used',
    shortDesc: 'Visual design and presentation creation.',
    details: 'Used for hackathon pitch decks, posters, and clean visual layouts.',
    logo: 'canva',
    span: 'compact',
  },
  {
    id: 'higgsfield',
    name: 'Higgsfield AI',
    category: 'creative-ai',
    proficiency: 'Tools Used',
    shortDesc: 'AI image and video generation.',
    details: 'Explored for creative visual storytelling and AI media experiments.',
    logo: 'higgsfield',
    span: 'compact',
  },
  {
    id: 'google-flow',
    name: 'Google Flow',
    category: 'creative-ai',
    proficiency: 'Tools Used',
    shortDesc: 'AI filmmaking and video creation.',
    details: 'Explored for scene composition and AI-assisted video workflows.',
    logo: 'google-flow',
    span: 'compact',
  },
  {
    id: 'veo',
    name: 'Veo 3.1',
    category: 'creative-ai',
    proficiency: 'Tools Used',
    shortDesc: 'AI video generation.',
    details: 'Explored for generating short conceptual video clips.',
    logo: 'veo',
    span: 'compact',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'creative-ai',
    proficiency: 'Tools Used',
    shortDesc: 'AI voice and audio generation.',
    details: 'Explored for voice synthesis and multimedia audio experiments.',
    logo: 'elevenlabs',
    span: 'compact',
  },
];
