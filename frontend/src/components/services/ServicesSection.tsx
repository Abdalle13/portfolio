import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Globe,
  Database,
  ShieldCheck,
  Zap,
  ArrowRight,
  Layers,
  ShoppingBag,
  GraduationCap,
  UtensilsCrossed,
  CheckCircle2,
  Clock,
  Sparkles,
  Headphones,
} from 'lucide-react';
import type { Service } from '@/types';

interface ServicesSectionProps {
  services: Service[];
  isLoading: boolean;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers: Layers,
  Globe: Globe,
  ShoppingBag: ShoppingBag,
  GraduationCap: GraduationCap,
  UtensilsCrossed: UtensilsCrossed,
  Code: Code,
  Database: Database,
  ShieldCheck: ShieldCheck,
  Zap: Zap,
  'Full-Stack Web Development': Layers,
  'Full-Stack Web Applications': Layers,
  'Business Websites': Globe,
  'E-commerce Applications': ShoppingBag,
  'School Management Systems': GraduationCap,
  'Restaurant Management Systems': UtensilsCrossed,
  'Backend & REST API Architecture': Code,
  'Database Design & Optimization': Database,
  'Security & Authentication Systems': ShieldCheck,
  'Performance & UI Engineering': Zap,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, isLoading }) => {
  const fallbackServices: Service[] = [
    {
      _id: '1',
      title: 'Full-Stack Web Applications',
      description: 'Custom web applications built from start to finish with React, TypeScript, Node.js, and MongoDB.',
      icon: 'Layers',
      order: 1,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '2',
      title: 'Business Websites',
      description: 'Clean, mobile-friendly company websites designed to showcase your business and help customers reach you.',
      icon: 'Globe',
      order: 2,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '3',
      title: 'School Management Systems',
      description: 'Web portals for student registration, attendance, exam marks, class timetables, and fee tracking.',
      icon: 'GraduationCap',
      order: 3,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '4',
      title: 'Restaurant Management & POS',
      description: 'Order taking, kitchen screen updates, table tracking, billing, and daily sales summaries.',
      icon: 'UtensilsCrossed',
      order: 4,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '5',
      title: 'E-commerce Websites',
      description: 'Online shops with product search, shopping carts, order management, and stock tracking.',
      icon: 'ShoppingBag',
      order: 5,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '6',
      title: 'Backend & APIs',
      description: 'Fast and secure Node.js APIs with proper login authentication, data validation, and MongoDB storage.',
      icon: 'Code',
      order: 6,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
  ];

  const displayList = services.length > 0 ? services : fallbackServices;

  const clientBenefits = [
    {
      title: 'Clear Communication',
      desc: 'Regular progress updates and fast replies so you always know where your project stands.',
      icon: Clock,
    },
    {
      title: 'Clean, Readable Code',
      desc: 'Built properly with TypeScript and organized files so future updates are easy.',
      icon: CheckCircle2,
    },
    {
      title: 'Safe & Protected',
      desc: 'Proper password hashing, secure login sessions, and protected forms out of the box.',
      icon: ShieldCheck,
    },
    {
      title: 'Support After Launch',
      desc: 'I help you get comfortable using the system and stay available for fixes or new features.',
      icon: Headphones,
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-2 mb-12 sm:mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            What I Can Build For You
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl">
            From business websites to full management systems tailored to how your team works.
          </p>
        </motion.div>

        {/* Services Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-56 rounded-3xl bg-slate-200/80 dark:bg-slate-800/60 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayList.map((service, index) => {
              const Icon = iconMap[service.icon] || iconMap[service.title] || Code;
              const formattedNumber = String(index + 1).padStart(2, '0');

              return (
                <motion.div
                  key={service._id || service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-8 shadow-sm hover:shadow-xl hover:border-primary-500/50 transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xl font-bold text-slate-300 dark:text-slate-700">
                        {formattedNumber}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold">
                    <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Ready to build
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
                    >
                      <span>Inquire now</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Why Clients Choose Me Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-24 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-8 sm:p-12 space-y-8"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-950/80 text-primary-700 dark:text-primary-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>How I Work</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              What You Can Expect
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Simple process, honest updates, and reliable results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientBenefits.map((benefit) => {
              const BenefitIcon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-sm"
                >
                  <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 w-fit">
                    <BenefitIcon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {benefit.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
