import React, { useState } from 'react';
import { FolderGit2 } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  const defaultProjects: Project[] = [
    {
      _id: '1',
      title: 'AgriSense',
      slug: 'agrisense',
      description:
        'Agricultural monitoring web application for tracking soil conditions, irrigation schedules, and crop data.',
      image: '',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/Abdalle13/agrisense',
      liveUrl: '',
      featured: true,
      published: true,
      order: 1,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '2',
      title: 'Al-Hikma School Management System',
      slug: 'al-hikma-school-management',
      description:
        'School management portal for handling student records, attendance, grading, class schedules, and fee tracking.',
      image: '',
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      githubUrl: 'https://github.com/Abdalle13/al-hikma-sms',
      liveUrl: '',
      featured: true,
      published: true,
      order: 2,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '3',
      title: 'KOBAC Electronics',
      slug: 'kobac-electronics',
      description:
        'E-commerce storefront and inventory management app with product filtering, cart checkout, and stock tracking.',
      image: '',
      technologies: ['React', 'TypeScript', 'Express.js', 'MongoDB', 'REST APIs'],
      githubUrl: 'https://github.com/Abdalle13/kobac-electronics',
      liveUrl: '',
      featured: false,
      published: true,
      order: 3,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '4',
      title: 'SmartClinic',
      slug: 'smartclinic',
      description:
        'Clinic management web app for booking patient appointments, managing doctor schedules, and storing visit records.',
      image: '',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/Abdalle13/smartclinic',
      liveUrl: '',
      featured: false,
      published: true,
      order: 4,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '5',
      title: 'Barwaaqo Restaurant Management System',
      slug: 'barwaaqo-restaurant-management',
      description:
        'Restaurant POS and order management app for table orders, kitchen tickets, billing, and daily sales summaries.',
      image: '',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/Abdalle13/barwaaqo-rms',
      liveUrl: '',
      featured: false,
      published: true,
      order: 5,
      createdAt: '',
      updatedAt: '',
    },
  ];

  const sourceProjects = isError && projects.length === 0 ? defaultProjects : projects;
  const filteredProjects =
    filter === 'featured'
      ? sourceProjects.filter((p) => p.featured)
      : sourceProjects;

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 sm:mb-12 gap-6">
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

          {/* Filter Toggle */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                filter === 'all'
                  ? 'bg-primary-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              All ({sourceProjects.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('featured')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                filter === 'featured'
                  ? 'bg-primary-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Featured
            </button>
          </div>
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-96 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-8 space-y-3">
            <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-bold text-slate-800 dark:text-slate-200">No projects found</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Try switching to All to view every project.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id || project.slug}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>
        )}

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
