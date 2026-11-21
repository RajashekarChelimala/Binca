'use client';

import { useState } from 'react';
import { Locale, getDictionary } from '@/lib/i18n';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';

interface QuoteFormProps {
  locale: Locale;
  defaultProductId?: string;
  defaultProductName?: string;
}

export function QuoteForm({
  locale,
  defaultProductId = '',
  defaultProductName = '',
}: QuoteFormProps) {
  const dict = getDictionary(locale);

  const [formData, setFormData] = useState({
    customerName: '',
    companyName: '',
    email: '',
    phone: '',
    countryOrArea: 'Oman',
    productOrCategoryInterest: defaultProductName,
    productId: defaultProductId,
    estimatedQuantity: '',
    preferredPackaging: '',
    message: defaultProductName
      ? locale === 'ar'
        ? `نطلب عرض أسعار بخصوص منتج: ${defaultProductName}`
        : `Requesting wholesale quotation for: ${defaultProductName}`
      : '',
    consentPrivacy: true,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || dict.quoteForm.errorMessage);
      }

      setSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : dict.quoteForm.errorMessage;
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center shadow-sm">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold font-serif text-emerald-950 mb-2">
          {dict.quoteForm.successMessage}
        </h3>
        <p className="text-sm text-emerald-800 leading-relaxed max-w-lg mx-auto mb-6">
          {dict.quoteForm.successSub}
        </p>
        <button
          type="button"
          onClick={() => {
            setSuccess(false);
            setFormData({
              customerName: '',
              companyName: '',
              email: '',
              phone: '',
              countryOrArea: 'Oman',
              productOrCategoryInterest: '',
              productId: '',
              estimatedQuantity: '',
              preferredPackaging: '',
              message: '',
              consentPrivacy: true,
            });
          }}
          className="px-6 py-2.5 rounded-md text-sm font-semibold bg-emerald-800 text-white hover:bg-emerald-900 transition-colors"
        >
          {locale === 'ar' ? 'إرسال طلب استفسار آخر' : 'Submit Another Request'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 sm:p-8 space-y-6">
      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3 rtl:space-x-reverse text-red-800 text-sm">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.fullName} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.customerName}
            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder={locale === 'ar' ? 'مثال: أحمد المعمري' : 'e.g. John Smith'}
          />
        </div>

        {/* Company / Restaurant Name */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.companyName} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder={locale === 'ar' ? 'اسم المطعم أو المنشأة' : 'e.g. Grand Muscat Hotel & Kitchen'}
          />
        </div>

        {/* Business Email */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.businessEmail} <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder="procurement@company.com"
          />
        </div>

        {/* Telephone / WhatsApp */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.phone} <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder="+968 9XXXXXXX"
            dir="ltr"
          />
        </div>

        {/* Area / City */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.area}
          </label>
          <input
            type="text"
            value={formData.countryOrArea}
            onChange={(e) => setFormData({ ...formData, countryOrArea: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder={locale === 'ar' ? 'مسقط، صحار، صلالة، إلخ' : 'Muscat, Sohar, Salalah, etc.'}
          />
        </div>

        {/* Product / Category Interest */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.productInterest}
          </label>
          <input
            type="text"
            value={formData.productOrCategoryInterest}
            onChange={(e) => setFormData({ ...formData, productOrCategoryInterest: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder={locale === 'ar' ? 'لحوم بقر، ضأن، دواجن، مأكولات بحرية' : 'Beef Ribeye, Lamb Carcass, Poultry, etc.'}
          />
        </div>

        {/* Estimated Volume */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.quantity}
          </label>
          <input
            type="text"
            value={formData.estimatedQuantity}
            onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder={dict.quoteForm.quantityPlaceholder}
          />
        </div>

        {/* Preferred Packaging */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
            {dict.quoteForm.packaging}
          </label>
          <input
            type="text"
            value={formData.preferredPackaging}
            onChange={(e) => setFormData({ ...formData, preferredPackaging: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder={dict.quoteForm.packagingPlaceholder}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
          {dict.quoteForm.message} <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          placeholder={dict.quoteForm.messagePlaceholder}
        />
      </div>

      {/* Privacy Consent */}
      <div className="flex items-start space-x-3 rtl:space-x-reverse text-xs text-stone-600">
        <input
          type="checkbox"
          id="consentPrivacy"
          required
          checked={formData.consentPrivacy}
          onChange={(e) => setFormData({ ...formData, consentPrivacy: e.target.checked })}
          className="mt-0.5 rounded border-stone-300 text-emerald-800 focus:ring-amber-500 h-4 w-4"
        />
        <label htmlFor="consentPrivacy">
          {dict.quoteForm.privacyConsent}
        </label>
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-bold bg-emerald-800 hover:bg-emerald-900 text-white shadow-md hover:shadow-lg transition-all disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin ml-2 mr-2" />
              <span>{dict.common.submitting}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 ml-2 mr-2" />
              <span>{dict.quoteForm.submitButton}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
