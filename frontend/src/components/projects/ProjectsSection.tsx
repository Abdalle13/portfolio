import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { FALLBACK_PROJECTS } from './fallbackProjects';
import type { Project } from '@/types';

interface ProjectsSectionProps {
  projects: Project[];
  isLoading: boolean;
  isError?: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  isLoading,
  isError = false,
}) => {
  const sourceProjects = isError && projects.length === 0 ? FALLBACK_PROJECTS : projects;

  // Show up to 3 projects on the Home page sorted by order
  const homeProjects = useMemo(() => {
    return [...sourceProjects]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .slice(0, 3);
  }, [sourceProjects]);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 sm:mb-12 gap-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
              Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              Recent Projects
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Full-stack web applications and management systems built across school, retail, healthcare, and hospitality domains.
            </p>
          </div>

          {sourceProjects.length > 0 && (
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary-500/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors shrink-0 self-start md:self-auto shadow-xs"
            >
              <span>See All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </motion.div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-96 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse"
              />
            ))}
          </div>
        ) : homeProjects.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-8 space-y-3">
            <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-bold text-slate-800 dark:text-slate-200">No projects published yet</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Published projects from the admin dashboard will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {homeProjects.map((project, idx) => (
              <ProjectCard
                key={project._id || project.slug}
                project={project}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
