import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import type { Education } from '@/types';

interface EducationSectionProps {
  education: Education[];
  isLoading: boolean;
}

const BACHELOR_SUMMARY =
  'Focus on software engineering, algorithms, databases, and web development.';

const FALLBACK_EDUCATION: Education[] = [
  {
    _id: '1',
    institution: 'Ibnu Quzayma Primary and Secondary School',
    level: 'Primary Education',
    degree: 'Primary Certificate',
    startYear: '2015',
    endYear: '2019',
    description: '',
    order: 1,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: '2',
    institution: 'Al-Imra Primary and Secondary School',
    level: 'Secondary Education',
    degree: 'Secondary School Certificate',
    startYear: '2019',
    endYear: '2022',
    description: '',
    order: 2,
    createdAt: '',
    updatedAt: '',
  },
  {
    _id: '3',
    institution: 'Jamhuriya University of Science and Technology (JUST)',
    level: "Bachelor's Degree",
    degree: 'BSc in Computer Science',
    startYear: '2022',
    endYear: '2026',
    description: BACHELOR_SUMMARY,
    order: 3,
    createdAt: '',
    updatedAt: '',
  },
];

function isBachelorsEntry(item: Education): boolean {
  return /bsc|bachelor|university|just|undergraduate|computer science/i.test(
    `${item.level} ${item.degree} ${item.institution}`
  );
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education, isLoading }) => {
  const sourceList = education.length > 0 ? education : FALLBACK_EDUCATION;
  const displayList = [...sourceList].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <section
      id="education"
      className="lg:min-h-[calc(100vh-5rem)] flex flex-col justify-center py-20 sm:py-24 bg-slate-50/50 dark:bg-slate-900/30 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="space-y-2 mb-10 sm:mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            Academic Background
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Formal education in computer science and foundational schooling in Mogadishu.
          </p>
        </motion.div>

        {/* Full-Width Compact Timeline */}
        {isLoading ? (
          <div className="w-full space-y-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="w-full relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[5px] sm:before:left-[6px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-300/80 dark:before:bg-slate-700/80">
            {displayList.map((item, idx) => {
              const isBachelor = isBachelorsEntry(item);
              const qualification =
                isBachelor && !/bsc/i.test(item.degree)
                  ? `BSc in ${item.degree}`
                  : item.degree;
              const levelLabel = isBachelor ? "Bachelor's Degree" : item.level;

              return (
                <motion.div
                  key={item._id || idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 sm:-left-8 rounded-full transition-colors ${
                      isBachelor
                        ? 'top-7 w-3 h-3 sm:ml-[1px] bg-primary-600 dark:bg-primary-500 ring-4 ring-primary-500/20'
                        : 'top-[22px] w-2.5 h-2.5 ml-[1px] sm:ml-[2px] bg-slate-300 dark:bg-slate-600 ring-4 ring-slate-50 dark:ring-slate-900'
                    }`}
                  />

                  {/* Compact Full-Width Entry Card */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-2xl border transition-colors ${
                      isBachelor
                        ? 'px-6 py-5 sm:px-7 sm:py-6 border-primary-500/35 dark:border-primary-500/35 bg-white dark:bg-slate-900/80 shadow-xs'
                        : 'px-6 py-3.5 sm:px-7 sm:py-4 border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          {isBachelor && (
                            <GraduationCap className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0" />
                          )}
                          <h3
                            className={`tracking-tight ${
                              isBachelor
                                ? 'text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50'
                                : 'text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {qualification}
                          </h3>
                          <span
                            className={`text-xs font-medium ${
                              isBachelor
                                ? 'text-primary-600 dark:text-primary-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            &middot; {levelLabel}
                          </span>
                        </div>

                        <p
                          className={`text-sm ${
                            isBachelor
                              ? 'font-medium text-slate-700 dark:text-slate-300'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {item.institution}
                        </p>

                        {isBachelor && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 line-clamp-1">
                            {!item.description || /core focus on software engineering/i.test(item.description)
                              ? BACHELOR_SUMMARY
                              : item.description}
                          </p>
                        )}
                      </div>

                      <div className="flex sm:flex-col sm:items-end items-center gap-2 sm:gap-0.5 shrink-0 pt-0.5 sm:pt-0">
                        <span
                          className={`text-xs font-medium tabular-nums ${
                            isBachelor
                              ? 'text-primary-600 dark:text-primary-400 font-semibold'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {item.startYear} &ndash; {item.endYear}
                        </span>
                        <span className="text-[11px] text-slate-400 dark:text-slate-500">
                          Mogadishu, Somalia
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
