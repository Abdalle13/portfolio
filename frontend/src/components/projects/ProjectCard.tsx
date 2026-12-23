import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import type { Project } from '@/types';
import { getResponsiveImageProps } from '@/utils/image';
import veyraThumb from '@/assets/veyra.png';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project.image]);

  const isVeyra = /veyra/i.test(`${project.title} ${project.slug}`);
  const rawImage = project.image?.trim() || (isVeyra ? veyraThumb : '');
  const hasImage = Boolean(rawImage) && !imageError;
  const screenshotProps = hasImage
    ? getResponsiveImageProps(
        rawImage,
        [480, 720, 960],
        '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'
      )
    : null;
  const hasGithub = Boolean(project.githubUrl?.trim());
  const hasLiveUrl = Boolean(project.liveUrl?.trim());

  const openLiveDemo = () => {
    if (!hasLiveUrl) return;
    window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!hasLiveUrl) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLiveDemo();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.08 }}
      whileHover={{ y: -4 }}
      onClick={hasLiveUrl ? openLiveDemo : undefined}
      onKeyDown={handleCardKeyDown}
      tabIndex={hasLiveUrl ? 0 : undefined}
      role={hasLiveUrl ? 'link' : undefined}
      aria-label={hasLiveUrl ? `Open live demo for ${project.title}` : undefined}
      className={`group flex flex-col h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm hover:shadow-md hover:border-primary-500/40 dark:hover:border-primary-500/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
        hasLiveUrl ? 'cursor-pointer' : ''
      }`}
    >
      {/* Project Screenshot or Minimal Placeholder */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200/80 dark:border-slate-800">
        {hasImage && screenshotProps ? (
          <img
            {...screenshotProps}
            alt={`${project.title} screenshot`}
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
            <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 dark:text-slate-500 mb-2.5">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 line-clamp-2 max-w-[260px]">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="space-y-2.5 pb-6">
          <h3
            className={`text-lg font-bold text-slate-900 dark:text-slate-100 transition-colors ${
              hasLiveUrl ? 'group-hover:text-primary-600 dark:group-hover:text-primary-400' : ''
            }`}
          >
            {project.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed min-h-[4.125rem]">
            {project.description}
          </p>
        </div>

        {/* Action Buttons */}
        {(hasGithub || hasLiveUrl) && (
          <div
            className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                  hasLiveUrl ? 'flex-1' : 'w-full sm:w-auto'
                }`}
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
              </a>
            )}
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                  hasGithub ? 'flex-1' : 'w-full sm:w-auto'
                }`}
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};
