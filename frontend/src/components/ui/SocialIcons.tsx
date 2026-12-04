import React from 'react';

interface IconProps {
  className?: string;
}

export const GitHubColorIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const LinkedInColorIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path
      fill="#FFFFFF"
      d="M7.5 18.5H4.8V9.8h2.7v8.7zM6.15 8.65a1.56 1.56 0 110-3.12 1.56 1.56 0 010 3.12zM19.2 18.5h-2.7v-4.23c0-1.01-.02-2.31-1.41-2.31-1.41 0-1.62 1.1-1.62 2.24v4.3h-2.7V9.8h2.59v1.19h.04c.36-.68 1.24-1.41 2.55-1.41 2.73 0 3.25 1.8 3.25 4.14v4.78z"
    />
  </svg>
);

export const InstagramColorIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const gradId = React.useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gradId})`} />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="16.4" cy="7.6" r="1.05" fill="#FFFFFF" />
    </svg>
  );
};

export const TikTokColorIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    {/* Cyan shadow layer */}
    <path
      fill="#25F4EE"
      d="M18.6 5.9a4.7 4.7 0 0 1-3.6-4.1V1.4h-3.1v13.2a2.7 2.7 0 0 1-2.7 2.6 2.7 2.7 0 0 1-2.7-2.7 2.7 2.7 0 0 1 2.7-2.7c.3 0 .6 0 .8.1V8.7c-.3 0-.5-.1-.8-.1a5.9 5.9 0 0 0-5.9 5.9 5.9 5.9 0 0 0 5.9 5.9 5.9 5.9 0 0 0 5.9-5.9V7.9a7.7 7.7 0 0 0 4.5 1.4V6.2c-.3 0-.7-.1-1-.3z"
    />
    {/* Pink/Red shadow layer */}
    <path
      fill="#FE2C55"
      d="M19.8 6.8a4.7 4.7 0 0 1-3.6-4.1V2.3h-3.1v13.2a2.7 2.7 0 0 1-2.7 2.6 2.7 2.7 0 0 1-2.7-2.7 2.7 2.7 0 0 1 2.7-2.7c.3 0 .6 0 .8.1V9.6c-.3 0-.5-.1-.8-.1a5.9 5.9 0 0 0-5.9 5.9 5.9 5.9 0 0 0 5.9 5.9 5.9 5.9 0 0 0 5.9-5.9V8.8a7.7 7.7 0 0 0 4.5 1.4V7.1c-.3 0-.7-.1-1-.3z"
    />
    {/* Crisp foreground glyph */}
    <path
      className="fill-slate-900 dark:fill-white"
      d="M19.2 6.35a4.7 4.7 0 0 1-3.6-4.1v-.4h-3.1v13.2a2.7 2.7 0 0 1-2.7 2.6 2.7 2.7 0 0 1-2.7-2.7 2.7 2.7 0 0 1 2.7-2.7c.3 0 .6 0 .8.1V9.15c-.3 0-.5-.1-.8-.1a5.9 5.9 0 0 0-5.9 5.9 5.9 5.9 0 0 0 5.9 5.9 5.9 5.9 0 0 0 5.9-5.9V8.35a7.7 7.7 0 0 0 4.5 1.4v-3.1c-.3 0-.7-.1-1-.3z"
    />
  </svg>
);
