import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import type { Profile } from '@/types';
import aboutImageFallback from '@/assets/about-image.png';
import { getResponsiveImageProps } from '@/utils/image';

interface AboutSectionProps {
  profile: Profile | null;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  const displayImage = profile?.aboutImage || aboutImageFallback;
  const aboutImageProps = getResponsiveImageProps(
    displayImage,
    [360, 560, 780],
    '(max-width: 639px) 280px, (max-width: 1023px) 340px, 390px'
  );
  const configuredEmail = profile?.email?.trim();
  const hasConfiguredEmail = Boolean(configuredEmail && configuredEmail !== 'contact@abdalle.dev');
  const aboutParagraphs = profile?.about?.trim()
    ? profile.about
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [
        "I'm Abdalle Hussein, a Computer Science graduate from Jamhuriya University of Science and Technology (JUST), with an interest in full-stack development and building practical software solutions.",
        "I enjoy turning ideas into functional web applications, working across frontend and backend development, and solving problems through code. For over a year, I've been learning and building personal projects, exploring different types of applications, including school management systems, restaurant management platforms, and e-commerce websites.",
        "Currently, I work as an Application Support Engineer at Relia Trusty, where I collaborate with the team on the Royal system. Alongside my professional role, I'm continuing to strengthen my software development skills and grow as a Full-Stack Developer.",
      ];

  return (
    <section id="about" className="py-12 sm:py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Desktop Only: Profile Photograph (hidden on mobile since Hero already shows portrait) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:flex lg:order-1 lg:col-span-5 justify-start"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[390px]"
            >
              <div className="aspect-[4/5] w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 shadow-xl">
                <img
                  {...aboutImageProps}
                  alt={profile?.name || 'Abdalle Hussein'}
                  width={724}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_25%] scale-[1.18] origin-bottom"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column (Desktop) / First (Mobile): Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2 lg:col-span-7 space-y-5 sm:space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              About Me
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index > 0 ? 'text-slate-600 dark:text-slate-400' : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {(hasConfiguredEmail || profile?.cv) && (
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {hasConfiguredEmail && (
                  <a
                    href={`mailto:${configuredEmail}`}
                    className="inline-flex items-center px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <Mail className="w-4 h-4 mr-2 text-primary-600 dark:text-primary-400" />
                    <span>{configuredEmail}</span>
                  </a>
                )}

                {profile?.cv && (
                  <a
                    href={profile.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    <span>Download CV</span>
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
