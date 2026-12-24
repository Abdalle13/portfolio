import React, { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { User, Settings, Save, CheckCircle2, Loader2, Upload, ShieldCheck } from 'lucide-react';
import { adminProfileApi, adminSettingsApi, adminMediaApi, authApi } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export const AdminProfileSettingsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { admin } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'security'>('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [currentAdminEmail, setCurrentAdminEmail] = useState(admin?.email || '');
  const [securityMessage, setSecurityMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newEmail: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isUpdatingCredentials, setIsUpdatingCredentials] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const aboutImageInputRef = useRef<HTMLInputElement>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isUploadingAboutImage, setIsUploadingAboutImage] = useState(false);
  const [isUploadingCv, setIsUploadingCv] = useState(false);

  // Profile Query
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['admin-profile'],
    queryFn: adminProfileApi.get,
  });

  // Settings Query
  const { data: settings, isLoading: settingsLoading } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: adminSettingsApi.get,
  });

  // Local Form States
  const [profileForm, setProfileForm] = useState({
    name: '',
    title: '',
    location: '',
    email: '',
    about: '',
    heroImage: '',
    aboutImage: '',
    cv: '',
  });

  const [settingsForm, setSettingsForm] = useState({
    siteTitle: '',
    siteDescription: '',
    contactEmail: '',
    footerText: '',
    seoTitle: '',
    seoDescription: '',
    github: '',
    linkedin: '',
    instagram: '',
    tiktok: '',
  });

  useEffect(() => {
    if (profile) {
      setProfileForm({
        name: profile.name || '',
        title: profile.title || '',
        location: profile.location || '',
        email: profile.email || '',
        about: profile.about || '',
        heroImage: profile.heroImage || '',
        aboutImage: profile.aboutImage || '',
        cv: profile.cv || '',
      });
    }
  }, [profile]);

  useEffect(() => {
    if (settings) {
      setSettingsForm({
        siteTitle: settings.siteTitle || '',
        siteDescription: settings.siteDescription || '',
        contactEmail: settings.contactEmail || '',
        footerText: settings.footerText || '',
        seoTitle: settings.seoTitle || '',
        seoDescription: settings.seoDescription || '',
        github: settings.socialLinks?.github || '',
        linkedin: settings.socialLinks?.linkedin || '',
        instagram: settings.socialLinks?.instagram || '',
        tiktok: settings.socialLinks?.tiktok || '',
      });
    }
  }, [settings]);

  // Mutations
  const updateProfileMutation = useMutation({
    mutationFn: (data: typeof profileForm) => adminProfileApi.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-profile'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    },
  });

  const updateSettingsMutation = useMutation({
    mutationFn: (data: typeof settingsForm) =>
      adminSettingsApi.update({
        siteTitle: data.siteTitle,
        siteDescription: data.siteDescription,
        contactEmail: data.contactEmail,
        footerText: data.footerText,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        socialLinks: {
          github: data.github,
          linkedin: data.linkedin,
          instagram: data.instagram,
          tiktok: data.tiktok,
        },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-settings'] });
      queryClient.invalidateQueries({ queryKey: ['settings'] });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    },
  });

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingAvatar(true);
      const uploaded = await adminMediaApi.upload(file, '/portfolio/profile');
      setProfileForm((prev) => ({ ...prev, heroImage: uploaded.url }));
    } catch (err: any) {
      alert(err.message || 'Hero image upload failed.');
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleAboutImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingAboutImage(true);
      const uploaded = await adminMediaApi.upload(file, '/portfolio/profile');
      setProfileForm((prev) => ({ ...prev, aboutImage: uploaded.url }));
    } catch (err: any) {
      alert(err.message || 'About image upload failed.');
    } finally {
      setIsUploadingAboutImage(false);
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingCv(true);
      const uploaded = await adminMediaApi.upload(file, '/portfolio/cv');
      setProfileForm((prev) => ({ ...prev, cv: uploaded.url }));
    } catch (err: any) {
      alert(err.message || 'CV upload failed.');
    } finally {
      setIsUploadingCv(false);
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(profileForm);
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettingsMutation.mutate(settingsForm);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          Profile & System Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Configure personal bio, contact info, SEO metadata, and social links.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm w-fit">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'profile'
              ? 'bg-primary-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile Information</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'settings'
              ? 'bg-primary-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Site Settings & SEO</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'security'
              ? 'bg-primary-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Account Security</span>
        </button>
      </div>

      {/* Notification Toast */}
      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>Changes saved to MongoDB successfully!</span>
        </div>
      )}

      {/* Profile Form */}
      {activeTab === 'profile' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
          {profileLoading ? (
            <div className="py-12 text-center text-slate-400 flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin text-primary-500" />
              <span>Loading profile...</span>
            </div>
          ) : (
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Professional Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.title}
                    onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  About Narrative / Bio *
                </label>
                <textarea
                  rows={4}
                  required
                  value={profileForm.about}
                  onChange={(e) => setProfileForm({ ...profileForm, about: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Hero Avatar / Image URL
                    </label>
                    <button
                      type="button"
                      onClick={() => avatarInputRef.current?.click()}
                      disabled={isUploadingAvatar}
                      className="inline-flex items-center text-[11px] font-semibold text-primary-600 dark:text-primary-400 hover:underline disabled:opacity-50"
                    >
                      {isUploadingAvatar ? (
                        <>
                          <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3 h-3 mr-1" />
                          <span>Upload Avatar</span>
                        </>
                      )}
                    </button>
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </div>
                  <input
                    type="text"
                    value={profileForm.heroImage}
                    onChange={(e) => setProfileForm({ ...profileForm, heroImage: e.target.value })}
                    placeholder="https://ik.imagekit.io/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      About Section Image URL
                    </label>
                    <button
                      type="button"
                      onClick={() => aboutImageInputRef.current?.click()}
                      disabled={isUploadingAboutImage}
                      className="inline-flex items-center text-[11px] font-semibold text-primary-600 dark:text-primary-400 hover:underline disabled:opacity-50"
                    >
                      {isUploadingAboutImage ? (
                        <>
                          <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3 h-3 mr-1" />
                          <span>Upload Photo</span>
                        </>
                      )}
                    </button>
                    <input
                      ref={aboutImageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAboutImageUpload}
                      className="hidden"
                    />
                  </div>
                  <input
                    type="text"
                    value={profileForm.aboutImage}
                    onChange={(e) => setProfileForm({ ...profileForm, aboutImage: e.target.value })}
                    placeholder="https://ik.imagekit.io/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      CV / Resume File URL
                    </label>
                    <button
                      type="button"
                      onClick={() => cvInputRef.current?.click()}
                      disabled={isUploadingCv}
                      className="inline-flex items-center text-[11px] font-semibold text-primary-600 dark:text-primary-400 hover:underline disabled:opacity-50"
                    >
                      {isUploadingCv ? (
                        <>
                          <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3 h-3 mr-1" />
                          <span>Upload Document</span>
                        </>
                      )}
                    </button>
                    <input
                      ref={cvInputRef}
                      type="file"
                      accept="application/pdf,image/*"
                      onChange={handleCvUpload}
                      className="hidden"
                    />
                  </div>
                  <input
                    type="text"
                    value={profileForm.cv}
                    onChange={(e) => setProfileForm({ ...profileForm, cv: e.target.value })}
                    placeholder="/cv.pdf or external URL"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  disabled={updateProfileMutation.isPending}
                  className="inline-flex items-center px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50"
                >
                  {updateProfileMutation.isPending ? (
                    <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-1.5" />
                  )}
                  <span>Save Profile</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Settings Form */}
      {activeTab === 'settings' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
          {settingsLoading ? (
            <div className="py-12 text-center text-slate-400 flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin text-primary-500" />
              <span>Loading settings...</span>
            </div>
          ) : (
            <form onSubmit={handleSettingsSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Site Title
                  </label>
                  <input
                    type="text"
                    value={settingsForm.siteTitle}
                    onChange={(e) => setSettingsForm({ ...settingsForm, siteTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Notification Email
                  </label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Site Description (Meta & Footer)
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.siteDescription}
                  onChange={(e) => setSettingsForm({ ...settingsForm, siteDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                />
              </div>

              {/* Social Links */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Social Links
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.github}
                      onChange={(e) => setSettingsForm({ ...settingsForm, github: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.linkedin}
                      onChange={(e) => setSettingsForm({ ...settingsForm, linkedin: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.instagram}
                      onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      TikTok URL
                    </label>
                    <input
                      type="url"
                      value={settingsForm.tiktok}
                      onChange={(e) => setSettingsForm({ ...settingsForm, tiktok: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  disabled={updateSettingsMutation.isPending}
                  className="inline-flex items-center px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50"
                >
                  {updateSettingsMutation.isPending ? (
                    <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-1.5" />
                  )}
                  <span>Save Settings</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Account Security Form */}
      {activeTab === 'security' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm max-w-2xl">
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Admin Login Email & Password
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Update the email address or password you use to sign in to the Portfolio Admin console.
            </p>
          </div>

          {securityMessage && (
            <div
              className={`mb-5 p-3.5 rounded-2xl text-xs border ${
                securityMessage.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
              }`}
            >
              {securityMessage.text}
            </div>
          )}

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setSecurityMessage(null);

              if (!securityForm.currentPassword) {
                setSecurityMessage({ type: 'error', text: 'Please enter your current password.' });
                return;
              }
              if (securityForm.newPassword && securityForm.newPassword.length < 8) {
                setSecurityMessage({ type: 'error', text: 'New password must be at least 8 characters.' });
                return;
              }
              if (securityForm.newPassword && securityForm.newPassword !== securityForm.confirmPassword) {
                setSecurityMessage({ type: 'error', text: 'New passwords do not match.' });
                return;
              }

              setIsUpdatingCredentials(true);
              try {
                const updatedAdmin = await authApi.updateCredentials({
                  currentPassword: securityForm.currentPassword,
                  newEmail: securityForm.newEmail.trim() || undefined,
                  newPassword: securityForm.newPassword || undefined,
                });
                if (updatedAdmin?.email) {
                  setCurrentAdminEmail(updatedAdmin.email);
                }
                setSecurityForm({
                  currentPassword: '',
                  newEmail: '',
                  newPassword: '',
                  confirmPassword: '',
                });
                setSecurityMessage({ type: 'success', text: 'Admin login credentials updated successfully!' });
              } catch (err: any) {
                setSecurityMessage({ type: 'error', text: err.message || 'Failed to update credentials.' });
              } finally {
                setIsUpdatingCredentials(false);
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Current Login Email
              </label>
              <input
                type="email"
                disabled
                value={currentAdminEmail || admin?.email || ''}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/70 text-sm text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                New Login Email (optional)
              </label>
              <input
                type="email"
                value={securityForm.newEmail}
                onChange={(e) => setSecurityForm({ ...securityForm, newEmail: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  New Password (optional)
                </label>
                <input
                  type="password"
                  value={securityForm.newPassword}
                  onChange={(e) => setSecurityForm({ ...securityForm, newPassword: e.target.value })}
                  placeholder="Min. 8 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={securityForm.confirmPassword}
                  onChange={(e) => setSecurityForm({ ...securityForm, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Current Password *
              </label>
              <input
                type="password"
                required
                value={securityForm.currentPassword}
                onChange={(e) => setSecurityForm({ ...securityForm, currentPassword: e.target.value })}
                placeholder="Enter current password to confirm"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isUpdatingCredentials}
                className="inline-flex items-center px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50"
              >
                {isUpdatingCredentials ? (
                  <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-1.5" />
                )}
                <span>Update Credentials</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
