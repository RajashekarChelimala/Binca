'use client';

import { useEffect, useState } from 'react';
import { Settings, Save, Loader2, CheckCircle2, AlertCircle, Database, ShieldCheck } from 'lucide-react';

interface SiteSettingsData {
  companyName: { en: string; ar: string };
  tagline: { en: string; ar: string };
  contact: {
    email: string;
    inquiryNotificationEmail: string;
    phone: string;
    whatsapp: string;
    address: { en: string; ar: string };
    city: { en: string; ar: string };
    country: { en: string; ar: string };
    coordinates?: { lat: number; lng: number };
    googleMapsEmbedUrl?: string;
  };
  businessHours: { en: string; ar: string };
  branding: {
    logoUrl?: string;
    logoPublicId?: string;
    primaryColor?: string;
  };
  socialLinks?: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
  seoDefaults: {
    metaTitle: { en: string; ar: string };
    metaDescription: { en: string; ar: string };
    ogImageUrl?: string;
  };
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchSettings = () => {
    setLoading(true);
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch((err) => console.error('Error fetching settings:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings');

      setMessage({ type: 'success', text: 'Global business settings successfully updated.' });
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Error saving settings' });
    } finally {
      setSaving(false);
    }
  };

  const handleSeedDatabase = async () => {
    if (!confirm('Run initial database initialization seed? (Existing records will be safely preserved).')) return;
    setSeeding(true);
    setMessage(null);

    try {
      const res = await fetch('/api/seed', {
        method: 'POST',
        headers: { 'x-seed-token': 'binca-seed-secure-token-2026' },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Seed failed');

      setMessage({ type: 'success', text: data.message || 'Database initialized successfully.' });
      fetchSettings();
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Seed failed' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Global Business & SEO Settings
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage company details, contact information, Oman location, and default metadata.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSeedDatabase}
          disabled={seeding}
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-stone-800 text-stone-100 hover:bg-stone-900 transition-colors disabled:opacity-50"
        >
          <Database className="w-3.5 h-3.5 text-amber-400" />
          <span>{seeding ? 'Initializing...' : 'Run DB Init Seed'}</span>
        </button>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center space-x-2 ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-500">Loading settings...</div>
      ) : settings ? (
        <form onSubmit={handleSave} className="space-y-6">
          {/* 1. Contact & Location Information */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
              1. Business Contact & Location in Oman
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Telephone Hotline *
                </label>
                <input
                  type="text"
                  required
                  value={settings.contact.phone}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, phone: e.target.value },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  WhatsApp Commercial Number *
                </label>
                <input
                  type="text"
                  required
                  value={settings.contact.whatsapp}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, whatsapp: e.target.value },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Public Contact Email *
                </label>
                <input
                  type="email"
                  required
                  value={settings.contact.email}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, email: e.target.value },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Inquiry Notification Dispatch Email *
                </label>
                <input
                  type="email"
                  required
                  value={settings.contact.inquiryNotificationEmail}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: { ...settings.contact, inquiryNotificationEmail: e.target.value },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Street Address (English)
                </label>
                <input
                  type="text"
                  value={settings.contact.address.en}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: {
                        ...settings.contact,
                        address: { ...settings.contact.address, en: e.target.value },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  العنوان والشارع (العربية)
                </label>
                <input
                  type="text"
                  value={settings.contact.address.ar}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: {
                        ...settings.contact,
                        address: { ...settings.contact.address, ar: e.target.value },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  City (English)
                </label>
                <input
                  type="text"
                  value={settings.contact.city.en}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: {
                        ...settings.contact,
                        city: { ...settings.contact.city, en: e.target.value },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  المدينة (العربية)
                </label>
                <input
                  type="text"
                  value={settings.contact.city.ar}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact: {
                        ...settings.contact,
                        city: { ...settings.contact.city, ar: e.target.value },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          {/* 2. Global SEO Defaults */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
              2. Global SEO & Social Sharing Defaults
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Default Title (English)
                </label>
                <input
                  type="text"
                  value={settings.seoDefaults.metaTitle.en}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      seoDefaults: {
                        ...settings.seoDefaults,
                        metaTitle: { ...settings.seoDefaults.metaTitle, en: e.target.value },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  العنوان الافتراضي لمحركات البحث (العربية)
                </label>
                <input
                  type="text"
                  value={settings.seoDefaults.metaTitle.ar}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      seoDefaults: {
                        ...settings.seoDefaults,
                        metaTitle: { ...settings.seoDefaults.metaTitle, ar: e.target.value },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Default Meta Description (English)
                </label>
                <textarea
                  rows={3}
                  value={settings.seoDefaults.metaDescription.en}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      seoDefaults: {
                        ...settings.seoDefaults,
                        metaDescription: {
                          ...settings.seoDefaults.metaDescription,
                          en: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  الوصف الافتراضي لمحركات البحث (العربية)
                </label>
                <textarea
                  rows={3}
                  value={settings.seoDefaults.metaDescription.ar}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      seoDefaults: {
                        ...settings.seoDefaults,
                        metaDescription: {
                          ...settings.seoDefaults.metaDescription,
                          ar: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 rounded-lg text-sm font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-md transition-colors disabled:opacity-50 flex items-center space-x-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Settings...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save All Settings</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
