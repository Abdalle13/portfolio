import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Download, GraduationCap, Briefcase } from 'lucide-react';
import type { Profile, SiteSetting } from '@/types';
import heroImageFallback from '@/assets/hero-image.png';
import { GitHubColorIcon, LinkedInColorIcon } from '@/components/ui/SocialIcons';
import { getResponsiveImageProps } from '@/utils/image';

interface HeroSectionProps {
  profile: Profile | null;
  settings: SiteSetting | null;
  isLoading: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile, settings, isLoading: _isLoading }) => {
  const name = profile?.name || 'Abdalle Hussein';
  const title = profile?.title || 'Full-Stack Developer';
  const heroDescription =
    "I'm a Computer Science graduate and Full-Stack Developer interested in building practical web applications that solve real-world problems. I enjoy developing user-friendly interfaces, building backend systems, and creating reliable software solutions.";
  const cvUrl = profile?.cv || '';
  const heroImageProps = getResponsiveImageProps(
    profile?.heroImage || heroImageFallback,
    [360, 540, 720],
    '(max-width: 639px) 220px, (max-width: 1023px) 300px, 360px'
  );

  const socialLinks = settings?.socialLinks || {
    github: 'https://github.com/Abdalle13',
    linkedin: 'https://linkedin.com',
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="relative pt-20 sm:pt-28 lg:pt-32 pb-8 sm:pb-12 lg:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Column: Identity, Role, Education & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-4 sm:space-y-5 text-left"
          >
            {/* Headline */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-sm sm:text-base font-semibold tracking-wide text-primary-600 dark:text-primary-400">
                Hi there,
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.1]">
                I&apos;m <span className="text-primary-600 dark:text-primary-500">{name}</span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                {title}
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {heroDescription}
            </motion.p>

            {/* Current Role & Education */}
            <motion.div variants={itemVariants} className="space-y-2 pt-1 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Application Support Engineer at{' '}
                  <a
                    href="https://www.reliatrusty.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 dark:text-primary-400 hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
                  >
                    Relia Trusty
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                <span>
                  BSc in Computer Science, Jamhuriya University of Science and Technology (JUST)
                </span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                <span>See My Work</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                Contact Me
              </a>

              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  <Download className="w-4 h-4 mr-2" />
                  <span>Download CV</span>
                </a>
              )}
            </motion.div>

            {/* Professional Social Links */}
            {(socialLinks.github || socialLinks.linkedin) && (
              <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
                  Connect:
                </span>
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-slate-400 dark:hover:border-slate-600 bg-white/80 dark:bg-slate-900/80 transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <GitHubColorIcon className="w-5 h-5" />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#0A66C2]/60 bg-white/80 dark:bg-slate-900/80 transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <LinkedInColorIcon className="w-5 h-5" />
                  </a>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Right Column: Portrait with Subtle Studio Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="relative isolate w-full max-w-[220px] sm:max-w-[280px] lg:max-w-[360px] flex items-end justify-center"
            >
              {/* Restrained radial studio glow */}
              <div
                aria-hidden="true"
                className="hidden dark:block absolute top-[14%] lg:top-[18%] left-1/2 -translate-x-1/2 w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[340px] lg:h-[340px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,rgba(37,99,235,0.08)_48%,transparent_72%)] blur-xl sm:blur-2xl pointer-events-none z-0"
              />
              <div
                aria-hidden="true"
                className="block dark:hidden absolute top-[14%] lg:top-[18%] left-1/2 -translate-x-1/2 w-[210px] h-[210px] sm:w-[260px] sm:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,rgba(148,163,184,0.08)_50%,transparent_72%)] blur-xl sm:blur-2xl pointer-events-none z-0"
              />

              {/* Portrait cutout with clean bottom fade */}
              <img
                {...heroImageProps}
                alt={name}
                width={724}
                height={1280}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="relative z-10 w-full h-[270px] sm:h-[340px] lg:h-auto object-cover object-top lg:object-contain block mt-0 lg:-mt-[12%] select-none [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] lg:[mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)] lg:[-webkit-mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)] drop-shadow-[0_12px_24px_rgba(15,23,42,0.12)] dark:drop-shadow-[0_14px_28px_rgba(15,23,42,0.35)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
