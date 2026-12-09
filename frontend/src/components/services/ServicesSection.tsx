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
  Headphones,
} from 'lucide-react';
import type { Service } from '@/types';

interface ServicesSectionProps {
  services: Service[];
  isLoading: boolean;
  onInquire?: (serviceTitle: string) => void;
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

const REFINED_DESCRIPTIONS: Record<string, string> = {
  'Full-Stack Web Applications':
    'Custom web applications built from frontend to database using React, TypeScript, Node.js, and MongoDB.',
  'Business Websites':
    'Responsive company websites designed to present your services clearly and make it easy for customers to reach you.',
  'E-commerce Applications':
    'Online stores featuring product listings, search filtering, shopping carts, order placement, and inventory tracking.',
  'E-commerce Websites':
    'Online stores featuring product listings, search filtering, shopping carts, order placement, and inventory tracking.',
  'School Management Systems':
    'Web portals for managing student registration, attendance, exam records, class schedules, and staff details.',
  'Restaurant Management Systems':
    'Web-based restaurant systems for managing table orders, kitchen queues, billing records, and daily sales summaries.',
  'Restaurant Management & POS':
    'Web-based restaurant systems for managing table orders, kitchen queues, billing records, and daily sales summaries.',
};

const LEGACY_DESCRIPTION_PATTERNS =
  /scalable,\s*high-performance|corporate identity and conversion|catalog browsing,\s*shopping carts|streamlining student registration|real-time revenue reporting|custom web applications built from start|clean,\s*mobile-friendly company websites|clean,\s*responsive company websites|online shops with product search|online stores with product listings|online stores featuring product listings,\s*search,\s*shopping carts,\s*checkout|web portals for student registration|web portals for managing student registration|order taking,\s*kitchen screen|point-of-sale and order tools/i;

function getServiceDescription(service: Service): string {
  const refined = REFINED_DESCRIPTIONS[service.title];
  if (refined && (!service.description?.trim() || LEGACY_DESCRIPTION_PATTERNS.test(service.description))) {
    return refined;
  }
  return service.description;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  isLoading,
  onInquire,
}) => {
  const fallbackServices: Service[] = [
    {
      _id: '1',
      title: 'Full-Stack Web Applications',
      description: REFINED_DESCRIPTIONS['Full-Stack Web Applications'],
      icon: 'Layers',
      order: 1,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '2',
      title: 'Business Websites',
      description: REFINED_DESCRIPTIONS['Business Websites'],
      icon: 'Globe',
      order: 2,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '3',
      title: 'E-commerce Applications',
      description: REFINED_DESCRIPTIONS['E-commerce Applications'],
      icon: 'ShoppingBag',
      order: 3,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '4',
      title: 'School Management Systems',
      description: REFINED_DESCRIPTIONS['School Management Systems'],
      icon: 'GraduationCap',
      order: 4,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '5',
      title: 'Restaurant Management Systems',
      description: REFINED_DESCRIPTIONS['Restaurant Management Systems'],
      icon: 'UtensilsCrossed',
      order: 5,
      active: true,
      createdAt: '',
      updatedAt: '',
    },
  ];

  const sourceList = services.length > 0 ? services : fallbackServices;
  const displayList = [...sourceList].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const handleInquireClick = (e: React.MouseEvent<HTMLAnchorElement>, serviceTitle: string) => {
    e.preventDefault();
    onInquire?.(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clientBenefits = [
    {
      title: 'Clear Communication',
      desc: 'Regular progress updates and timely replies so you always know how your project is moving forward.',
      icon: Clock,
    },
    {
      title: 'Clean, Readable Code',
      desc: 'Structured with TypeScript and organized modules so your application remains easy to maintain and update.',
      icon: CheckCircle2,
    },
    {
      title: 'Safe & Protected',
      desc: 'Built with server-side input validation, form spam protection, and authentication checks where protected access is needed.',
      icon: ShieldCheck,
    },
    {
      title: 'Support After Launch',
      desc: 'Handover guidance at launch, initial post-launch bug fixes, and optional updates by agreement.',
      icon: Headphones,
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="space-y-2 mb-10 sm:mb-12"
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

        {/* Balanced 3-Column Desktop Grid with Centered Bottom Row */}
        {isLoading ? (
          <div className="flex flex-wrap justify-center gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-full md:w-[calc(50%_-_0.75rem)] lg:w-[calc((100%_-_3rem)_/_3)] h-52 rounded-2xl bg-slate-200/80 dark:bg-slate-800/60 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-6">
            {displayList.map((service, index) => {
              const Icon = iconMap[service.icon] || iconMap[service.title] || Code;
              const formattedNumber = String(index + 1).padStart(2, '0');
              const description = getServiceDescription(service);

              return (
                <motion.div
                  key={service._id || service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="group relative w-full md:w-[calc(50%_-_0.75rem)] lg:w-[calc((100%_-_3rem)_/_3)] rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 shadow-sm hover:shadow-md hover:border-primary-500/45 dark:hover:border-primary-500/45 transition-all duration-200 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-lg font-bold text-slate-300 dark:text-slate-700">
                        {formattedNumber}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors tracking-tight">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center">
                    <a
                      href="#contact"
                      onClick={(e) => handleInquireClick(e, service.title)}
                      className="inline-flex items-center text-xs font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
                    >
                      <span>Inquire now</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Why Clients Choose Me Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-14 sm:mt-16 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-6 sm:p-10 space-y-8"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
              How I Work
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              What You Can Expect
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              A straightforward workflow focused on clear updates and dependable delivery.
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
