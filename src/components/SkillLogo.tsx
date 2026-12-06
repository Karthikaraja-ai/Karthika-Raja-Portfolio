import { SkillLogoId } from '../data/skillsData';

interface SkillLogoProps {
  logo: SkillLogoId;
  size?: number;
}

/** Recognizable inline SVG brand marks so every technology logo renders crisply with zero network failures. */
export default function SkillLogo({ logo, size = 24 }: SkillLogoProps) {
  switch (logo) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S3 6.2 3 10.7c0 4.5 2.6 4.3 2.6 4.3h1.6v-2.1s-.1-2.6 2.5-2.6h4.4s2.4 0 2.4-2.3V4.3S16.9 2 11.9 2Zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s3 .3 3-4.2c0-4.5-2.6-4.3-2.6-4.3h-1.6v2.1s.1 2.6-2.5 2.6H9.9s-2.4 0-2.4 2.3v3.7S7.1 22 12.1 22Zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'fastapi':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M12.8 5.8 7.6 13h4l-.8 5.2L16.4 11h-4l.4-5.2Z" fill="#FFFFFF" />
        </svg>
      );

    case 'api':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="7" height="14" rx="2" fill="#D4EAF7" stroke="#1E2D4C" strokeWidth="1.7" />
          <rect x="14" y="5" width="7" height="14" rx="2" fill="#D4EAF7" stroke="#234E3C" strokeWidth="1.7" />
          <path d="M10 10h4M10 14h4" stroke="#6D4C3D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(60 12 12)" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(120 12 12)" stroke="#087EA4" strokeWidth="1.5" />
        </svg>
      );

    case 'scikit-learn':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="13" r="6" fill="#F89939" fillOpacity="0.88" />
          <circle cx="15" cy="10.5" r="5" fill="#3499CD" fillOpacity="0.88" />
          <path d="M9.5 11.5h5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'flask':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9.5 3.5h5M10.5 3.5v4.8l-5.2 9.2A1.8 1.8 0 0 0 6.9 20h10.2a1.8 1.8 0 0 0 1.6-2.5l-5.2-9.2V3.5"
            stroke="#1E2D4C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.3 15.5h9.4" stroke="#234E3C" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'sqlite':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#0F80CC" />
          <path d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="#0F80CC" strokeWidth="1.8" fill="#D4EAF7" />
          <path d="M4.5 11.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="#0F80CC" strokeWidth="1.8" />
        </svg>
      );

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21.2 11.1 12.9 2.8a1.3 1.3 0 0 0-1.8 0L9.4 4.5l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.5 5.4l-5.7 5.7a1.3 1.3 0 0 0 0 1.8l8.3 8.3a1.3 1.3 0 0 0 1.8 0l8.3-8.3a1.3 1.3 0 0 0 0-1.8Z"
            fill="#F05032"
          />
        </svg>
      );

    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#EF652A" />
          <path
            d="M7.3 7.5h9.4l-.2 2.1H9.6l.2 2.1h6.5l-.5 5.4-3.8 1-3.8-1-.3-2.8h2.1l.1 1.3 1.9.5 1.9-.5.2-2H7.8L7.3 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#33A9DC" />
          <path
            d="M7.4 7.5h9.2l-.3 2.1H9.7l.2 2h6.2l-.5 5.5-3.6 1-3.6-1-.2-2.6h2l.1 1.1 1.7.5 1.7-.5.2-2H7.9l-.5-6.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'responsive':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="14" height="11" rx="2" stroke="#234E3C" strokeWidth="1.8" fill="#D4EAF7" />
          <path d="M7.5 15v2.5M5.5 17.5h6" stroke="#234E3C" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="14.5" y="8.5" width="7" height="11.5" rx="1.6" fill="#FFFDF8" stroke="#1E2D4C" strokeWidth="1.8" />
          <circle cx="18" cy="17.8" r=".7" fill="#1E2D4C" />
        </svg>
      );

    case 'ml':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="7" r="2.2" fill="#234E3C" />
          <circle cx="6" cy="17" r="2.2" fill="#234E3C" />
          <circle cx="12" cy="12" r="2.4" fill="#1E2D4C" />
          <circle cx="18" cy="7" r="2.2" fill="#356851" />
          <circle cx="18" cy="17" r="2.2" fill="#356851" />
          <path d="M7.9 8.2 10.2 10.4M7.9 15.8 10.2 13.6M13.9 10.4 16.1 8.2M13.9 13.6 16.1 15.8" stroke="#6D4C3D" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'ai-agents':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="6" width="14" height="12" rx="4" fill="#D4EAF7" stroke="#1E2D4C" strokeWidth="1.8" />
          <path d="M12 3v3" stroke="#1E2D4C" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="2.5" r="1.2" fill="#234E3C" />
          <circle cx="9.5" cy="11.5" r="1.3" fill="#1E2D4C" />
          <circle cx="14.5" cy="11.5" r="1.3" fill="#1E2D4C" />
          <path d="M9.5 14.8c.8.7 4.2.7 5 0" stroke="#234E3C" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'chatgpt':
    case 'openai-api':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill={logo === 'chatgpt' ? '#10A37F' : '#1E2D4C'} />
          <path
            d="M12 6.8a2.7 2.7 0 0 1 2.4 1.4l2.2 1.3a2.7 2.7 0 0 1 1 3.7l-.1.2a2.7 2.7 0 0 1-1.4 3.5l-2.3 1.3a2.7 2.7 0 0 1-3.6-.9l-.1-.2a2.7 2.7 0 0 1-3.6-1l-1.3-2.2a2.7 2.7 0 0 1 1-3.7l.2-.1a2.7 2.7 0 0 1 1.4-3.6l2.3-1.3a2.7 2.7 0 0 1 1.9-.4Z"
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'gemini':
    case 'gemini-api':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`gem-${logo}`} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4" />
              <stop offset="0.55" stopColor="#234E3C" />
              <stop offset="1" stopColor="#1E2D4C" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.5C12.7 8 16 11.3 21.5 12 16 12.7 12.7 16 12 21.5 11.3 16 8 12.7 2.5 12 8 11.3 11.3 8 12 2.5Z"
            fill={`url(#gem-${logo})`}
          />
        </svg>
      );

    case 'gemini-code-assist':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 8 3 12l4 4M17 8l4 4-4 4" stroke="#1E2D4C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 6.5c.4 3.1 2.4 5.1 5.5 5.5-3.1.4-5.1 2.4-5.5 5.5-.4-3.1-2.4-5.1-5.5-5.5 3.1-.4 5.1-2.4 5.5-5.5Z" fill="#4285F4" />
        </svg>
      );

    case 'cursor':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5Z" fill="#1E2D4C" />
          <path d="m7.5 7.5 10.5 4.3-4.6 1.6-1.6 4.6L7.5 7.5Z" fill="#FFFDF8" />
        </svg>
      );

    case 'copilot':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="7" width="18" height="11" rx="5.5" fill="#1E2D4C" />
          <rect x="6" y="9.5" width="4.5" height="5" rx="2" fill="#D4EAF7" />
          <rect x="13.5" y="9.5" width="4.5" height="5" rx="2" fill="#D4EAF7" />
          <path d="M8.5 7c0-2 1.6-3 3.5-3s3.5 1 3.5 3" stroke="#234E3C" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'v0':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#18181B" />
          <path d="M6.8 8.5 10 15.5l3.2-7M14.2 10.5c0-1.1.8-2 2-2s2 .9 2 2v3c0 1.1-.8 2-2 2s-2-.9-2-2v-3Z" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'ollama':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="13" r="7.5" fill="#FFFDF8" stroke="#1E2D4C" strokeWidth="1.8" />
          <path d="M8 7.5 7 4l3 2M16 7.5 17 4l-3 2" stroke="#1E2D4C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="12" r="1.1" fill="#1E2D4C" />
          <circle cx="14.5" cy="12" r="1.1" fill="#1E2D4C" />
          <path d="M10.5 15c.9.7 2.1.7 3 0" stroke="#234E3C" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'langgraph':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="6" height="5" rx="1.5" fill="#234E3C" />
          <rect x="15" y="4" width="6" height="5" rx="1.5" fill="#1E2D4C" />
          <rect x="9" y="15" width="6" height="5" rx="1.5" fill="#356851" />
          <path d="M9 6.5h6M6 9v3.5c0 1.7 1.3 3 3 3M18 9v3.5c0 1.7-1.3 3-3 3" stroke="#6D4C3D" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M16.8 3.2 21 5.2v13.6l-4.2 2L3 14.5l1.6-1.5 12.2 5.4V5.6L4.6 11 3 9.5l13.8-6.3Z" fill="#007ACC" />
          <path d="M16.8 3.2v17.6L21 18.8V5.2l-4.2-2Z" fill="#0065A9" />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.1-3.3-1.1-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.4 4.8.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"
            fill="#181717"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.2 21c-.5.6-1.5.3-1.5-.5V13h7.1c.9 0 1.4 1 .8 1.7L13.2 21Z" fill="#3ECF8E" />
          <path d="M10.8 3c.5-.6 1.5-.3 1.5.5V11H5.2c-.9 0-1.4-1-.8-1.7L10.8 3Z" fill="#249361" />
        </svg>
      );

    case 'vercel':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5 21 19.5H3L12 3.5Z" fill="#18181B" />
        </svg>
      );

    case 'canva':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#00C4CC" />
          <path
            d="M15.2 9.4c-.6-.7-1.4-1.1-2.4-1.1-2.1 0-3.6 1.7-3.6 3.7s1.5 3.7 3.6 3.7c1 0 1.9-.4 2.5-1.1"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'higgsfield':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#1E2D4C" />
          <path d="M8 7v10M16 7v10M8 12h8" stroke="#FAF6EE" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'google-flow':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" fill="#234E3C" />
          <path d="m10 9 5.5 3-5.5 3V9Z" fill="#FAF6EE" />
        </svg>
      );

    case 'veo':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" fill="#356851" />
          <path d="M7.5 8.5 12 16l4.5-7.5" stroke="#FAF6EE" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'elevenlabs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#18181B" />
          <rect x="8.5" y="7" width="2.4" height="10" rx="1" fill="#FFFFFF" />
          <rect x="13.1" y="7" width="2.4" height="10" rx="1" fill="#FFFFFF" />
        </svg>
      );
  }
}
