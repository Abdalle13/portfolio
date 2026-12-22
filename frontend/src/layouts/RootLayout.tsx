import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const RootLayout: React.FC = () => {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-50 selection:bg-primary-500 selection:text-white transition-colors duration-200 overflow-x-clip">
      <Navbar />
      <main className="flex-grow min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
