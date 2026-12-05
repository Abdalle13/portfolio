import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { settingsApi, profileApi } from '@/services/api';
import {
  GitHubColorIcon,
  LinkedInColorIcon,
  InstagramColorIcon,
  TikTokColorIcon,
} from '@/components/ui/SocialIcons';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const { data: settings } = useQuery({
    queryKey: ['settings'],
    queryFn: settingsApi.get,
  });

  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.get,
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const realEmail = 'abdullahihusein103@gmail.com';
  const rawEmail = settings?.contactEmail?.trim() || profile?.email?.trim() || '';
  const contactEmail = rawEmail && rawEmail !== 'contact@abdalle.dev' ? rawEmail : realEmail;
  const location = profile?.location || 'Mogadishu, Somalia';
  const defaultBio =
    'Full-Stack Developer building websites, management systems, and web applications in Mogadishu, Somalia.';
  const rawFooterText = settings?.footerText?.trim() || '';
  const isCopyrightNotice = /©|copyright|all rights reserved/i.test(rawFooterText);
  const bio = rawFooterText && !isCopyrightNotice ? rawFooterText : defaultBio;
  const authorName = profile?.name || 'Abdalle Hussein';

  const socialLinks = [
    { name: 'GitHub', href: settings?.socialLinks?.github?.trim() || 'https://github.com/Abdalle13', icon: GitHubColorIcon },
    { name: 'LinkedIn', href: settings?.socialLinks?.linkedin?.trim() || 'https://linkedin.com', icon: LinkedInColorIcon },
    { name: 'Instagram', href: settings?.socialLinks?.instagram?.trim() || 'https://instagram.com', icon: InstagramColorIcon },
    { name: 'TikTok', href: settings?.socialLinks?.tiktok?.trim() || 'https://tiktok.com', icon: TikTokColorIcon },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand & Bio */}
          <div className="md:col-span-2 space-y-4">
            <a href="#home" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Abdalle<span className="text-primary-600">.</span>
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {bio}
            </p>
            <div className="flex flex-col space-y-2 pt-2 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary-600 shrink-0" />
                <span>{location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary-600 shrink-0" />
                <a
                  href={`mailto:${contactEmail}`}
                  className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {contactEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Presence & Actions */}
          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-4">
              Social Media
            </h3>
            <div className="flex flex-wrap gap-2.5 mb-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-primary-500/50 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {authorName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
