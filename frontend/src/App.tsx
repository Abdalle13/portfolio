import React, { Suspense, lazy, Component, type ErrorInfo, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { RootLayout } from '@/layouts/RootLayout';
import { AdminLayout } from '@/layouts/AdminLayout';

// ─── Lazy loader with automatic reload on stale chunk after deploy ───────────
function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    const storageKey = 'portfolio_chunk_reloaded';
    try {
      const mod = await factory();
      sessionStorage.removeItem(storageKey);
      return mod;
    } catch (error) {
      const alreadyReloaded = sessionStorage.getItem(storageKey) === '1';
      if (!alreadyReloaded) {
        sessionStorage.setItem(storageKey, '1');
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      throw error;
    }
  });
}

// ─── Error Boundary so route/chunk errors never show a blank white page ──────
class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[AppErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-center">
          <div className="max-w-sm space-y-4">
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Page failed to load
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              A new version was deployed or your connection interrupted.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Lazy-loaded pages for code splitting ───────────────────────────────────
const HomePage               = lazyWithRetry(() => import('@/pages/HomePage').then(m => ({ default: m.HomePage })));
const ProjectsPage           = lazyWithRetry(() => import('@/pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const AdminLoginPage         = lazyWithRetry(() => import('@/pages/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })));
const AdminDashboardPage     = lazyWithRetry(() => import('@/pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const AdminProjectsPage      = lazyWithRetry(() => import('@/pages/AdminProjectsPage').then(m => ({ default: m.AdminProjectsPage })));
const AdminSkillsPage        = lazyWithRetry(() => import('@/pages/AdminSkillsPage').then(m => ({ default: m.AdminSkillsPage })));
const AdminEducationPage     = lazyWithRetry(() => import('@/pages/AdminEducationPage').then(m => ({ default: m.AdminEducationPage })));
const AdminServicesPage      = lazyWithRetry(() => import('@/pages/AdminServicesPage').then(m => ({ default: m.AdminServicesPage })));
const AdminMessagesPage      = lazyWithRetry(() => import('@/pages/AdminMessagesPage').then(m => ({ default: m.AdminMessagesPage })));
const AdminProfileSettingsPage = lazyWithRetry(() => import('@/pages/AdminProfileSettingsPage').then(m => ({ default: m.AdminProfileSettingsPage })));
const AdminMediaPage         = lazyWithRetry(() => import('@/pages/AdminMediaPage').then(m => ({ default: m.AdminMediaPage })));
const NotFoundPage           = lazyWithRetry(() => import('@/pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

// ─── Page-level loading fallback ────────────────────────────────────────────
const PageLoader: React.FC = () => (
  <div
    className="min-h-screen flex items-center justify-center bg-slate-900"
    role="status"
    aria-label="Loading page"
  >
    <div className="flex flex-col items-center space-y-3">
      <div
        className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"
        aria-hidden="true"
      />
      <p className="text-xs text-slate-400 font-medium tracking-widest uppercase">Loading…</p>
    </div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
    },
  },
});

// ─── Protected Route Guard ───────────────────────────────────────────────────
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-slate-900 text-white"
        role="status"
        aria-label="Verifying session"
      >
        <div className="flex flex-col items-center space-y-3">
          <div
            className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"
            aria-hidden="true"
          />
          <p className="text-xs text-slate-400 font-medium">Verifying session…</p>
        </div>
      </div>
    );
  }
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

// ─── App ─────────────────────────────────────────────────────────────────────
export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppErrorBoundary>
              <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public Portfolio Routes */}
                <Route path="/" element={<RootLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="projects" element={<ProjectsPage />} />
                </Route>

                {/* Admin Authentication */}
                <Route path="/admin/login" element={<AdminLoginPage />} />

                {/* Admin Dashboard CMS */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="projects"  element={<AdminProjectsPage />} />
                  <Route path="skills"    element={<AdminSkillsPage />} />
                  <Route path="education" element={<AdminEducationPage />} />
                  <Route path="services"  element={<AdminServicesPage />} />
                  <Route path="messages"  element={<AdminMessagesPage />} />
                  <Route path="media"     element={<AdminMediaPage />} />
                  <Route path="profile"   element={<AdminProfileSettingsPage />} />
                  <Route path="settings"  element={<AdminProfileSettingsPage />} />
                  <Route path="*"         element={<Navigate to="/admin" replace />} />
                </Route>

                {/* 404 Catch-All */}
                <Route path="*" element={<RootLayout />}>
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
              </Suspense>
            </AppErrorBoundary>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
