'use client';

import { useEffect, useState } from 'react';
import { FileEdit, Save, Loader2, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface ContentSection {
  _id?: string;
  sectionKey: string;
  title: { en: string; ar: string };
  subtitle?: { en: string; ar: string };
  body?: { en: string; ar: string };
  primaryCtaLabel?: { en: string; ar: string };
  primaryCtaUrl?: string;
  secondaryCtaLabel?: { en: string; ar: string };
  secondaryCtaUrl?: string;
  imageUrl?: string;
  badge?: { en: string; ar: string };
  isVisible: boolean;
  sortOrder: number;
}

interface PageData {
  pageKey: string;
  seoTitle?: { en: string; ar: string };
  seoDescription?: { en: string; ar: string };
  sections: ContentSection[];
  isPublished: boolean;
}

const PAGE_KEYS = [
  { key: 'home', label: 'Homepage' },
  { key: 'about', label: 'About Us' },
  { key: 'cold-storage', label: 'Cold Chain & Storage' },
  { key: 'industries', label: 'Industries We Serve' },
  { key: 'contact', label: 'Contact Us' },
  { key: 'quote', label: 'Quotation Request' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms & Conditions' },
];

export default function AdminContentPage() {
  const [selectedPage, setSelectedPage] = useState('home');
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchPage = (key: string) => {
    setLoading(true);
    setMessage(null);
    fetch(`/api/content?pageKey=${key}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.page) {
          setPageData(data.page);
        } else {
          setPageData({
            pageKey: key,
            seoTitle: { en: '', ar: '' },
            seoDescription: { en: '', ar: '' },
            sections: [],
            isPublished: true,
          });
        }
      })
      .catch((err) => console.error('Error fetching content:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPage(selectedPage);
  }, [selectedPage]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pageData) return;
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update content');

      setMessage({ type: 'success', text: 'Page content successfully updated and published to public site.' });
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Error updating content' });
    } finally {
      setSaving(false);
    }
  };

  const handleSectionChange = (index: number, field: string, val: unknown) => {
    if (!pageData) return;
    const newSections = [...pageData.sections];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (newSections[index] as any)[field] = val;
    setPageData({ ...pageData, sections: newSections });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
          Website Content Manager
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Edit public page headlines, body text, buttons, and section visibility without code changes.
        </p>
      </div>

      {/* Page Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 text-xs font-semibold">
        {PAGE_KEYS.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setSelectedPage(p.key)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors ${
              selectedPage === p.key
                ? 'bg-[#0a1c3d] text-white font-bold shadow-sm'
                : 'bg-white text-slate-700 hover:bg-stone-200 border border-slate-200/80'
            }`}
          >
            {p.label}
          </button>
        ))}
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
        <div className="p-12 text-center text-xs text-slate-500">Loading page content...</div>
      ) : pageData ? (
        <form onSubmit={handleSave} className="space-y-6">
          {/* SEO Block */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
              Page SEO & Meta Settings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Meta Title (English)
                </label>
                <input
                  type="text"
                  value={pageData.seoTitle?.en || ''}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      seoTitle: { ...pageData.seoTitle, en: e.target.value, ar: pageData.seoTitle?.ar || '' },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  عنوان الصفحة للمحركات (العربية)
                </label>
                <input
                  type="text"
                  value={pageData.seoTitle?.ar || ''}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      seoTitle: { ...pageData.seoTitle, ar: e.target.value, en: pageData.seoTitle?.en || '' },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Meta Description (English)
                </label>
                <textarea
                  rows={2}
                  value={pageData.seoDescription?.en || ''}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      seoDescription: { ...pageData.seoDescription, en: e.target.value, ar: pageData.seoDescription?.ar || '' },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  وصف الصفحة للمحركات (العربية)
                </label>
                <textarea
                  rows={2}
                  value={pageData.seoDescription?.ar || ''}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      seoDescription: { ...pageData.seoDescription, ar: e.target.value, en: pageData.seoDescription?.en || '' },
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          {/* Section Blocks */}
          <div className="space-y-6">
            {pageData.sections.map((section, idx) => (
              <div
                key={section.sectionKey || idx}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4"
              >
                <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                      Section: {section.sectionKey}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-slate-900 mt-1">
                      {section.title.en || 'Untitled Section'}
                    </h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleSectionChange(idx, 'isVisible', !section.isVisible)}
                      className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold border ${
                        section.isVisible
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-stone-100 text-slate-500 border-slate-200/80'
                      }`}
                    >
                      {section.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{section.isVisible ? 'Visible' : 'Hidden'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {/* Titles */}
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Headline (English)
                    </label>
                    <input
                      type="text"
                      value={section.title.en}
                      onChange={(e) =>
                        handleSectionChange(idx, 'title', { ...section.title, en: e.target.value })
                      }
                      className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      العنوان الرئيسي (العربية)
                    </label>
                    <input
                      type="text"
                      value={section.title.ar}
                      onChange={(e) =>
                        handleSectionChange(idx, 'title', { ...section.title, ar: e.target.value })
                      }
                      className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      dir="rtl"
                    />
                  </div>

                  {/* Subtitles */}
                  {section.subtitle && (
                    <>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Subtitle (English)
                        </label>
                        <input
                          type="text"
                          value={section.subtitle.en}
                          onChange={(e) =>
                            handleSectionChange(idx, 'subtitle', {
                              ...section.subtitle,
                              en: e.target.value,
                            })
                          }
                          className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          العنوان الفرعي (العربية)
                        </label>
                        <input
                          type="text"
                          value={section.subtitle.ar}
                          onChange={(e) =>
                            handleSectionChange(idx, 'subtitle', {
                              ...section.subtitle,
                              ar: e.target.value,
                            })
                          }
                          className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                          dir="rtl"
                        />
                      </div>
                    </>
                  )}

                  {/* Body text */}
                  {section.body !== undefined && (
                    <>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Body Content (English)
                        </label>
                        <textarea
                          rows={4}
                          value={section.body.en}
                          onChange={(e) =>
                            handleSectionChange(idx, 'body', { ...section.body, en: e.target.value })
                          }
                          className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          نص المحتوى (العربية)
                        </label>
                        <textarea
                          rows={4}
                          value={section.body.ar}
                          onChange={(e) =>
                            handleSectionChange(idx, 'body', { ...section.body, ar: e.target.value })
                          }
                          className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                          dir="rtl"
                        />
                      </div>
                    </>
                  )}

                  {/* Primary CTA */}
                  {section.primaryCtaLabel && (
                    <>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Button Label (English)
                        </label>
                        <input
                          type="text"
                          value={section.primaryCtaLabel.en}
                          onChange={(e) =>
                            handleSectionChange(idx, 'primaryCtaLabel', {
                              ...section.primaryCtaLabel,
                              en: e.target.value,
                            })
                          }
                          className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                          نص الزر (العربية)
                        </label>
                        <input
                          type="text"
                          value={section.primaryCtaLabel.ar}
                          onChange={(e) =>
                            handleSectionChange(idx, 'primaryCtaLabel', {
                              ...section.primaryCtaLabel,
                              ar: e.target.value,
                            })
                          }
                          className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                          dir="rtl"
                        />
                      </div>
                    </>
                  )}

                  {/* Image URL */}
                  {section.imageUrl !== undefined && (
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Section Background or Feature Image URL
                      </label>
                      <input
                        type="text"
                        value={section.imageUrl || ''}
                        onChange={(e) => handleSectionChange(idx, 'imageUrl', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        placeholder="https://..."
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Save Bar */}
          <div className="sticky bottom-4 bg-stone-900 text-white p-4 rounded-xl shadow-xl flex justify-between items-center">
            <span className="text-xs text-stone-300">
              Editing: <strong>{PAGE_KEYS.find((p) => p.key === selectedPage)?.label}</strong>
            </span>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-lg text-xs font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white transition-colors shadow disabled:opacity-50 flex items-center space-x-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publishing Changes...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Publish Page Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
