import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { contactApi } from '@/services/api';
import type { MessageFormData, Profile, Service } from '@/types';

export interface ServiceInquirySelection {
  title: string;
  nonce: number;
}

interface ContactSectionProps {
  profile?: Profile | null;
  contactEmail?: string;
  services?: Service[];
  inquirySelection?: ServiceInquirySelection | null;
}

const REAL_CONTACT_EMAIL = 'abdullahihusein103@gmail.com';

const DEFAULT_SERVICE_OPTIONS = [
  'Full-Stack Web Applications',
  'Business Websites',
  'E-commerce Applications',
  'School Management Systems',
  'Restaurant Management Systems',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile = null,
  contactEmail,
  services = [],
  inquirySelection = null,
}) => {
  const rawEmail = contactEmail?.trim() || profile?.email?.trim() || '';
  const displayEmail =
    rawEmail && rawEmail !== 'contact@abdalle.dev' ? rawEmail : REAL_CONTACT_EMAIL;
  const [formData, setFormData] = useState<MessageFormData>({
    name: '',
    email: '',
    message: '',
    website: '', // Honeypot field
  });
  const [selectedService, setSelectedService] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  useEffect(() => {
    if (inquirySelection?.title) {
      setSelectedService(inquirySelection.title);
      setStatus('idle');
      setErrorMessage('');
      setFieldErrors({});
    }
  }, [inquirySelection]);

  const serviceOptions = useMemo(() => {
    const titles =
      services.length > 0
        ? [...services]
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((s) => s.title)
        : DEFAULT_SERVICE_OPTIONS;

    if (selectedService && !titles.includes(selectedService)) {
      return [...titles, selectedService];
    }
    return titles;
  }, [services, selectedService]);

  const mutation = useMutation({
    mutationFn: contactApi.send,
    onSuccess: () => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '', website: '' });
      setSelectedService('');
      setErrorMessage('');
      setFieldErrors({});
    },
    onError: (err: Error) => {
      setStatus('error');
      setErrorMessage(err.message || 'Failed to deliver message. Please try again or reach out directly.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const nextFieldErrors: { name?: string; email?: string; message?: string } = {};

    if (!trimmedName) {
      nextFieldErrors.name = 'Please provide your name.';
    } else if (trimmedName.length > 100) {
      nextFieldErrors.name = 'Name must be under 100 characters.';
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextFieldErrors.email = 'Please provide a valid email address.';
    } else if (trimmedEmail.length > 254) {
      nextFieldErrors.email = 'Email address is too long.';
    }

    if (trimmedMessage.length < 5) {
      nextFieldErrors.message = 'Message must be at least 5 characters long.';
    }

    const payloadMessage = selectedService
      ? `Service: ${selectedService}\n\n${trimmedMessage}`
      : trimmedMessage;

    if (!nextFieldErrors.message && payloadMessage.length > 5000) {
      nextFieldErrors.message = 'Message cannot exceed 5000 characters.';
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setStatus('error');
      setErrorMessage(
        nextFieldErrors.name ||
          nextFieldErrors.email ||
          nextFieldErrors.message ||
          'Please check the highlighted fields before sending.'
      );
      return;
    }

    setFieldErrors({});
    setStatus('idle');
    setErrorMessage('');
    mutation.mutate({
      ...formData,
      name: trimmedName,
      email: trimmedEmail,
      message: payloadMessage,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative scroll-mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-10"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Need a website, web app, or management system? Send me a message below or email me directly at{' '}
            <a
              href={`mailto:${displayEmail}`}
              className="font-medium text-primary-600 dark:text-primary-400 hover:underline"
            >
              {displayEmail}
            </a>
            .
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-10 shadow-xl backdrop-blur-sm"
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-xl text-emerald-900 dark:text-emerald-100">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300 max-w-md mx-auto">
                    Thanks for reaching out. I got your message and will reply to your email soon.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                noValidate
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Error Alert */}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs flex items-center space-x-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Honeypot Spam Protection Field - Hidden from humans */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Leave this empty</label>
                  <input
                    id="website-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website || ''}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      aria-invalid={Boolean(fieldErrors.name)}
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 transition-all ${
                        fieldErrors.name
                          ? 'border-red-400 dark:border-red-500/80 focus:ring-red-500'
                          : 'border-slate-200 dark:border-slate-700 focus:ring-primary-500'
                      }`}
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      aria-invalid={Boolean(fieldErrors.email)}
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder="e.g. john@example.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 transition-all ${
                        fieldErrors.email
                          ? 'border-red-400 dark:border-red-500/80 focus:ring-red-500'
                          : 'border-slate-200 dark:border-slate-700 focus:ring-primary-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Service Interest */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-service" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Service <span className="text-slate-400 dark:text-slate-500 font-normal">(Optional)</span>
                  </label>
                  <select
                    id="contact-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  >
                    <option value="">General Inquiry</option>
                    {serviceOptions.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    required
                    minLength={5}
                    maxLength={5000}
                    aria-invalid={Boolean(fieldErrors.message)}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Write a short note about what you want to build..."
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                      fieldErrors.message
                        ? 'border-red-400 dark:border-red-500/80 focus:ring-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:ring-primary-500'
                    }`}
                  />
                </div>

                {/* Submit Button & Privacy Note */}
                <div className="space-y-3">
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                    Your details are only used to reply to your inquiry and are never shared.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
