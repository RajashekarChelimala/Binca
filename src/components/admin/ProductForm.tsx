'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, ArrowLeft, Loader2, AlertCircle, Save } from 'lucide-react';
import Link from 'next/link';

interface CategoryOption {
  _id: string;
  name: { en: string; ar: string };
}

interface ProductFormData {
  name: { en: string; ar: string };
  slug: { en: string; ar: string };
  categoryId: string;
  description: { en: string; ar: string };
  images: Array<{ url: string; publicId?: string; altEn?: string; altAr?: string; isPrimary?: boolean }>;
  originCountry: { en: string; ar: string };
  cutForm: { en: string; ar: string };
  packagingStorage: { en: string; ar: string };
  specifications: Array<{ labelEn: string; labelAr: string; valueEn: string; valueAr: string }>;
  availabilityStatus: 'in_stock' | 'upon_request' | 'seasonal' | 'out_of_stock';
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
}

interface ProductFormProps {
  initialData?: ProductFormData;
  productId?: string;
}

export function ProductForm({ initialData, productId }: ProductFormProps) {
  const router = useRouter();
  const isEdit = Boolean(productId);

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState<ProductFormData>(
    initialData || {
      name: { en: '', ar: '' },
      slug: { en: '', ar: '' },
      categoryId: '',
      description: { en: '', ar: '' },
      images: [
        {
          url: '/images/products/shumai.jpg',
          altEn: '',
          altAr: '',
          isPrimary: true,
        },
      ],
      originCountry: { en: '', ar: '' },
      cutForm: { en: '', ar: '' },
      packagingStorage: { en: '', ar: '' },
      specifications: [
        { labelEn: 'Average Weight', labelAr: 'متوسط الوزن', valueEn: '', valueAr: '' },
      ],
      availabilityStatus: 'upon_request',
      isFeatured: false,
      isPublished: true,
      sortOrder: 0,
    }
  );

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => {
        if (data.categories) {
          setCategories(data.categories);
          if (!formData.categoryId && data.categories.length > 0) {
            setFormData((prev) => ({ ...prev, categoryId: data.categories[0]._id }));
          }
        }
      })
      .catch((err) => console.error('Error fetching categories:', err));
  }, []);

  // Auto-generate slugs if empty
  const handleNameEnChange = (val: string) => {
    setFormData((prev) => ({
      ...prev,
      name: { ...prev.name, en: val },
      slug: {
        ...prev.slug,
        en: !isEdit && !prev.slug.en ? val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : prev.slug.en,
      },
    }));
  };

  const handleNameArChange = (val: string) => {
    setFormData((prev) => ({
      ...prev,
      name: { ...prev.name, ar: val },
      slug: {
        ...prev.slug,
        ar: !isEdit && !prev.slug.ar ? val.trim().replace(/\s+/g, '-') : prev.slug.ar,
      },
    }));
  };

  const handleAddSpecification = () => {
    setFormData((prev) => ({
      ...prev,
      specifications: [
        ...prev.specifications,
        { labelEn: '', labelAr: '', valueEn: '', valueAr: '' },
      ],
    }));
  };

  const handleRemoveSpecification = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const url = isEdit ? `/api/products/${productId}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');

      router.push('/admin/products');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error saving product';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      {/* Action Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-lg text-xs font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow transition-colors disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{isEdit ? 'Save Changes' : 'Create Product'}</span>
            </>
          )}
        </button>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3 text-red-800 text-xs">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 1. Basic Product Info & Category */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
          1. Names & Categorization (Bilingual)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Product Name (English) *
            </label>
            <input
              type="text"
              required
              value={formData.name.en}
              onChange={(e) => handleNameEnChange(e.target.value)}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="e.g. Premium Beef Ribeye"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              اسم المنتج (العربية) *
            </label>
            <input
              type="text"
              required
              value={formData.name.ar}
              onChange={(e) => handleNameArChange(e.target.value)}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="مثال: ريب آي بقري فاخر"
              dir="rtl"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              URL Slug (English) *
            </label>
            <input
              type="text"
              required
              value={formData.slug.en}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  slug: { ...prev.slug, en: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="premium-beef-ribeye"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              URL Slug (العربية)
            </label>
            <input
              type="text"
              value={formData.slug.ar}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  slug: { ...prev.slug, ar: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="ريب-آي-بقري-فاخر"
              dir="rtl"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Product Category *
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => setFormData((prev) => ({ ...prev, categoryId: e.target.value }))}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 font-semibold"
            >
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name.en} / {c.name.ar}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Availability Status
            </label>
            <select
              value={formData.availabilityStatus}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  availabilityStatus: e.target.value as ProductFormData['availabilityStatus'],
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 font-semibold"
            >
              <option value="in_stock">In Stock (موجود بالمخزن)</option>
              <option value="upon_request">Available Upon Request (متاح عند الطلب)</option>
              <option value="seasonal">Seasonal Supply (توريد موسمي)</option>
              <option value="out_of_stock">Temporarily Out of Stock (غير متوفر)</option>
            </select>
          </div>
        </div>

        {/* Descriptions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Description (English)
            </label>
            <textarea
              rows={4}
              value={formData.description.en}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: { ...prev.description, en: e.target.value },
                }))
              }
              className="w-full p-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="Commercial description for restaurant buyers and chefs..."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              الوصف (العربية)
            </label>
            <textarea
              rows={4}
              value={formData.description.ar}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: { ...prev.description, ar: e.target.value },
                }))
              }
              className="w-full p-3 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="وصف تجاري لمسؤولي المشتريات والطهاة..."
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* 2. Commercial Parameters (Cut, Origin, Packaging) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
          2. Cut, Sourcing & Packaging Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Cut / Form (English)
            </label>
            <input
              type="text"
              value={formData.cutForm.en}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  cutForm: { ...prev.cutForm, en: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="e.g. Whole Primal / Trimmed"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              نوع القطع / الشكل (العربية)
            </label>
            <input
              type="text"
              value={formData.cutForm.ar}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  cutForm: { ...prev.cutForm, ar: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="مثال: قطع رئيسية كاملة"
              dir="rtl"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Country of Origin (English)
            </label>
            <input
              type="text"
              value={formData.originCountry.en}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  originCountry: { ...prev.originCountry, en: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="e.g. Australia, Brazil, New Zealand"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              بلد المنشأ (العربية)
            </label>
            <input
              type="text"
              value={formData.originCountry.ar}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  originCountry: { ...prev.originCountry, ar: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="مثال: أستراليا، البرازيل، نيوزيلندا"
              dir="rtl"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
              Packaging & Cold Storage Specs (English)
            </label>
            <input
              type="text"
              value={formData.packagingStorage.en}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  packagingStorage: { ...prev.packagingStorage, en: e.target.value },
                }))
              }
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              placeholder="e.g. Vacuum packed, 18-20kg master carton, stored at 0°C to 2°C"
            />
          </div>
        </div>
      </div>

      {/* 3. Primary Image URL */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
          3. Product Imagery
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider tracking-wider mb-2">
            Primary Image URL (Cloudinary or Direct Hosted Image) *
          </label>
          <input
            type="text"
            required
            value={formData.images[0]?.url || ''}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                images: [{ ...prev.images[0], url: e.target.value, isPrimary: true }],
              }))
            }
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            placeholder="https://res.cloudinary.com/... or https://images.unsplash.com/..."
          />
        </div>
      </div>

      {/* 4. Specifications List Builder */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-stone-100 pb-3">
          <h2 className="font-serif font-bold text-lg text-slate-900">
            4. Detailed Specifications Table
          </h2>
          <button
            type="button"
            onClick={handleAddSpecification}
            className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0a1c3d] text-white hover:bg-[#132c5e]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>
        </div>

        <div className="space-y-4">
          {formData.specifications.map((spec, idx) => (
            <div
              key={idx}
              className="p-4 bg-stone-50 rounded-xl border border-slate-200/80 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Label (English)
                </label>
                <input
                  type="text"
                  value={spec.labelEn}
                  onChange={(e) => {
                    const newSpecs = [...formData.specifications];
                    newSpecs[idx].labelEn = e.target.value;
                    setFormData({ ...formData, specifications: newSpecs });
                  }}
                  className="w-full p-2 text-xs rounded border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="e.g. Storage"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Value (English)
                </label>
                <input
                  type="text"
                  value={spec.valueEn}
                  onChange={(e) => {
                    const newSpecs = [...formData.specifications];
                    newSpecs[idx].valueEn = e.target.value;
                    setFormData({ ...formData, specifications: newSpecs });
                  }}
                  className="w-full p-2 text-xs rounded border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="e.g. 0°C Chilled"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  المسمى (العربية)
                </label>
                <input
                  type="text"
                  value={spec.labelAr}
                  onChange={(e) => {
                    const newSpecs = [...formData.specifications];
                    newSpecs[idx].labelAr = e.target.value;
                    setFormData({ ...formData, specifications: newSpecs });
                  }}
                  className="w-full p-2 text-xs rounded border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="مثال: التخزين"
                  dir="rtl"
                />
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex-1">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    القيمة (العربية)
                  </label>
                  <input
                    type="text"
                    value={spec.valueAr}
                    onChange={(e) => {
                      const newSpecs = [...formData.specifications];
                      newSpecs[idx].valueAr = e.target.value;
                      setFormData({ ...formData, specifications: newSpecs });
                    }}
                    className="w-full p-2 text-xs rounded border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="مثال: 0° مئوية مبرد"
                    dir="rtl"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSpecification(idx)}
                  className="p-2 text-stone-400 hover:text-red-600 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Publishing Controls */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-4 shadow-sm">
        <h2 className="font-serif font-bold text-lg text-slate-900 border-b border-stone-100 pb-3">
          5. Publication & Visibility
        </h2>

        <div className="flex flex-col sm:flex-row gap-6">
          <label className="flex items-center space-x-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
              className="w-4 h-4 text-[#c84824] rounded border-stone-300 focus:ring-[#c84824]"
            />
            <span className="text-xs font-bold text-slate-800">
              Published to Public Website
            </span>
          </label>

          <label className="flex items-center space-x-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="w-4 h-4 text-[#c84824] rounded border-stone-300 focus:ring-[#c84824]"
            />
            <span className="text-xs font-bold text-slate-800">
              Featured on Homepage Showcase
            </span>
          </label>
        </div>
      </div>

      {/* Submit footer */}
      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3 rounded-lg text-sm font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-md transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
        </button>
      </div>
    </form>
  );
}
