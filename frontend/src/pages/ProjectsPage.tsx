import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { projectsApi } from '@/services/api';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { FALLBACK_PROJECTS } from '@/components/projects/fallbackProjects';

export const ProjectsPage: React.FC = () => {
  const { data: projects = [], isLoading, isError } = useQuery({
    queryKey: ['projects'],
    queryFn: projectsApi.getAll,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = 'Projects | Abdalle Hussein';
  }, []);

  const rawProjects = isError && projects.length === 0 ? FALLBACK_PROJECTS : projects;
  const allProjects = [...rawProjects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <main id="main-content" role="main" className="pt-28 pb-20 sm:pt-32 sm:pb-24 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link & Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-4 mb-10 sm:mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              All Projects
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Full-stack web applications and management systems I&apos;ve built.
            </p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-96 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse"
              />
            ))}
          </div>
        ) : allProjects.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-8 space-y-3">
            <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto" />
            <h2 className="font-bold text-slate-800 dark:text-slate-200">No projects published yet</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Projects added in the admin dashboard will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {allProjects.map((project, idx) => (
              <ProjectCard
                key={project._id || project.slug}
                project={project}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
