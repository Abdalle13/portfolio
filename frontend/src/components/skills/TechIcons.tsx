import React from 'react';
import { Code2 } from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'w-5 h-5' }) => {
  const key = name.trim().toLowerCase();

  // HTML5
  if (key === 'html' || key === 'html5') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
        <path fill="#EF652A" d="M12 3.5v17l6-1.5L19.3 3.5H12z" />
        <path
          fill="#FFFFFF"
          d="M12 10.2H8.4l-.2-2.2H12V5.8H5.8l.6 6.6H12v-2.2zm0 5.7l-2.8-.8-.2-2H6.8l.3 3.7 4.9 1.4v-2.3z"
        />
        <path
          fill="#EBEBEB"
          d="M12 10.2v2.2h3.1l-.3 3.3-2.8.8v2.3l4.9-1.4.7-7.2H12zm0-4.4V8h5.7l.2-2.2H12z"
        />
      </svg>
    );
  }

  // CSS3
  if (key === 'css' || key === 'css3') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
        <path fill="#33A9DC" d="M12 3.5v17l6-1.5L19.3 3.5H12z" />
        <path
          fill="#FFFFFF"
          d="M12 10.1H8.4l-.2-2.1H12V5.8H5.9l.6 6.5H12v-2.2zm0 5.8l-2.8-.8-.2-2H6.8l.3 3.7 4.9 1.4v-2.3z"
        />
        <path
          fill="#EBEBEB"
          d="M12 10.1v2.2h3.1l-.3 3.4-2.8.8v2.3l4.9-1.4.7-7.3H12zm0-4.3V8h5.7l.2-2.2H12z"
        />
      </svg>
    );
  }

  // JavaScript
  if (key === 'javascript' || key === 'js') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <path
          fill="#111827"
          d="M11.1 17.5c0 1.4-.8 2.1-2 2.1-.9 0-1.5-.4-1.9-1.1l1.1-.7c.2.4.4.7.8.7.4 0 .7-.2.7-.9v-4.9h1.3v4.8zm2.3.2c.3.5.8.9 1.5.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.9-2 2.2-2 1 0 1.6.3 2.1 1.2l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .5.3.6 1 .9l.4.2c1.2.5 2 1.1 2 2.3 0 1.3-1 2.1-2.4 2.1-1.3 0-2.2-.6-2.6-1.5l1.2-.7z"
        />
      </svg>
    );
  }

  // TypeScript
  if (key === 'typescript' || key === 'ts') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
        <path
          fill="#FFFFFF"
          d="M13.2 11.4H11v7.1H9.4v-7.1H7.2V10h6v1.4zm1.4 5.7c.4.3 1 .5 1.6.5.7 0 1.1-.3 1.1-.8 0-.4-.3-.6-1.1-.9l-.5-.2c-1.1-.4-1.8-1-1.8-2.1 0-1.2.9-2.1 2.4-2.1.9 0 1.5.2 2 .5l-.5 1.3c-.4-.2-.9-.4-1.4-.4-.6 0-.9.3-.9.7s.3.6 1 .9l.5.2c1.2.4 1.9 1 1.9 2.1 0 1.3-1 2.2-2.6 2.2-.9 0-1.7-.2-2.2-.6l.5-1.3z"
        />
      </svg>
    );
  }

  // React
  if (key === 'react' || key === 'react.js') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
        <g fill="none" stroke="#38BDF8" strokeWidth="1.4">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    );
  }

  // Next.js
  if (key === 'next.js' || key === 'nextjs') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" className="fill-slate-900 dark:fill-white" />
        <path
          className="fill-white dark:fill-slate-900"
          d="M15.8 17.4L9.7 8.5H8.2v7h1.3v-5l5.3 7.7c.4-.2.7-.5 1-.8zM14.5 8.5h1.3v5.7l-1.3-1.9V8.5z"
        />
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#06B6D4"
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1z"
        />
      </svg>
    );
  }

  // Node.js
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#339933"
          d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z"
        />
        <path
          fill="#FFFFFF"
          d="M12 6.8l4.5 2.6v5.2L12 17.2l-4.5-2.6V9.4L12 6.8zm0 2.1l-2.6 1.5v3.2L12 15.1l2.6-1.5v-3.2L12 8.9z"
        />
      </svg>
    );
  }

  // Express.js
  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect
          x="2"
          y="4"
          width="20"
          height="16"
          rx="4"
          className="fill-slate-800 dark:fill-slate-200"
        />
        <text
          x="12"
          y="15.2"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          className="fill-white dark:fill-slate-900"
        >
          ex
        </text>
      </svg>
    );
  }

  // REST APIs
  if (key.includes('rest') || key.includes('api')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M8 7L4 12l4 5M16 7l4 5-4 5M13.5 6l-3 12"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Mongoose
  if (key === 'mongoose') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="4" fill="#880000" />
        <path
          fill="#FFFFFF"
          d="M6.4 16V8h1.8l2.6 4.4L13.4 8h1.8v8h-1.6v-5.1L11.4 14.5h-1.2L8 10.9V16H6.4zm10.8 0v-1.6h1.6V16h-1.6z"
        />
      </svg>
    );
  }

  // MongoDB
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#47A248"
          d="M12 2.2s4.7 4.7 4.7 10.2c0 3.7-2.1 6.5-4.1 7.7l-.6 1.7-.6-1.7c-2-1.2-4.1-4-4.1-7.7C7.3 6.9 12 2.2 12 2.2z"
        />
        <path fill="#B8E986" d="M12 3.8v16.1c1.7-1.1 3.3-3.6 3.3-6.9 0-4.4-3.3-9.2-3.3-9.2z" opacity="0.35" />
      </svg>
    );
  }

  // Supabase
  if (key.includes('supabase')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#3ECF8E"
          d="M13.5 21.1c-.6.7-1.8.3-1.8-.6v-7h8.2c1 0 1.5 1.1.9 1.9l-7.3 5.7z"
        />
        <path
          fill="#24B47E"
          d="M10.5 2.9c.6-.7 1.8-.3 1.8.6v7H4.1c-1 0-1.5-1.1-.9-1.9l7.3-5.7z"
        />
      </svg>
    );
  }

  // Git
  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#F05032"
          d="M21.4 11.1L12.9 2.6a1.3 1.3 0 00-1.8 0L9.3 4.4l2.3 2.3a1.5 1.5 0 011.9 1.9l2.2 2.2a1.5 1.5 0 11-.9.9l-2-2v5.3a1.5 1.5 0 11-1.3 0V9.5a1.5 1.5 0 01-.8-2L8.4 5.2 2.6 11a1.3 1.3 0 000 1.8l8.5 8.5a1.3 1.3 0 001.8 0l8.5-8.4a1.3 1.3 0 000-1.8z"
        />
      </svg>
    );
  }

  // GitHub
  if (key === 'github') {
    return (
      <svg viewBox="0 0 24 24" className={`${className} fill-slate-900 dark:fill-white`} aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.86 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0112 6.84c.85 0 1.7.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.02 10.02 0 0022 12.02C22 6.48 17.52 2 12 2z"
        />
      </svg>
    );
  }

  // VS Code
  if (key.includes('vs code') || key.includes('vscode')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#007ACC"
          d="M17.5 2.5L9.2 10.1 4.6 6.7 3 7.6v8.8l1.6.9 4.6-3.4 8.3 7.6L21 19.8V4.2l-3.5-1.7zm-.3 5v9L11.8 12l5.4-4.5z"
        />
      </svg>
    );
  }

  // Postman
  if (key.includes('postman')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#FF6C37" />
        <path
          fill="#FFFFFF"
          d="M14.8 8.3l-5.7 5.7 1.4 1.4 5.7-5.7a2.5 2.5 0 00-1.4-1.4zm-6.4 6.4l-.8 2.7 2.7-.8-1.9-1.9z"
        />
      </svg>
    );
  }

  // Netlify
  if (key.includes('netlify')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#00C7B7"
          d="M12 2L2 12l10 10 10-10L12 2zm-1.1 13.4H8.6l-.8-.8v-2.3l2.3-2.3h2.3l.8.8v2.3l-2.3 2.3zm4.5-4.5l-1.5 1.5V9.8l1.5 1.1z"
        />
      </svg>
    );
  }

  // ImageKit
  if (key.includes('imagekit')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="3" width="20" height="18" rx="4" fill="#1D4ED8" />
        <circle cx="8.5" cy="9" r="1.7" fill="#FFFFFF" />
        <path
          fill="#FFFFFF"
          d="M5.5 17.5l4-4.5 2.7 3 3.3-4.2 3 5.7h-13z"
        />
      </svg>
    );
  }

  return <Code2 className={`${className} text-primary-600 dark:text-primary-400`} aria-hidden="true" />;
};
