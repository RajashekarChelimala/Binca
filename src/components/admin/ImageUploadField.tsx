'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Upload, Image as ImageIcon, Loader2, X, Check } from 'lucide-react';

interface MediaAssetItem {
  _id: string;
  publicId: string;
  secureUrl: string;
  filename?: string;
  altText?: { en?: string; ar?: string };
}

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string, publicId?: string) => void;
  folder?: string;
  required?: boolean;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder = 'binca/products',
  required = false,
}: ImageUploadFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [library, setLibrary] = useState<MediaAssetItem[]>([]);
  const [loadingLib, setLoadingLib] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMsg(null);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);

    try {
      const res = await fetch('/api/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Image upload failed');
      onChange(data.asset.secureUrl, data.asset.publicId);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const openLibrary = async () => {
    setPickerOpen(true);
    setLoadingLib(true);
    try {
      const res = await fetch('/api/media');
      const data = await res.json();
      if (data.assets) setLibrary(data.assets);
    } catch {
      // Ignore
    } finally {
      setLoadingLib(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
        {label} {required && '*'}
      </label>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/60">
        {/* Thumbnail Preview */}
        <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-white border border-slate-200 shrink-0 flex items-center justify-center">
          {value ? (
            <Image src={value} alt="Preview" fill className="object-cover" />
          ) : (
            <ImageIcon className="w-7 h-7 text-slate-300" />
          )}
        </div>

        {/* Upload / Pick Actions */}
        <div className="flex-1 space-y-2.5 w-full">
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading to Cloudinary...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={openLibrary}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#0a1c3d]" />
              <span>Choose from Media Library</span>
            </button>
          </div>

          <input
            type="text"
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste hosted image URL (https://res.cloudinary.com/...)"
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />

          {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}
        </div>
      </div>

      {/* Media Library Picker Modal */}
      {pickerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[80vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Select Image from Media Library
              </h3>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              {loadingLib ? (
                <div className="py-12 text-center text-xs text-slate-500">Loading library...</div>
              ) : library.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-500">
                  No images in Media Library yet. Use &ldquo;Upload Image&rdquo; to upload one directly.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {library.map((asset) => {
                    const selected = value === asset.secureUrl;
                    return (
                      <button
                        key={asset._id}
                        type="button"
                        onClick={() => {
                          onChange(asset.secureUrl, asset.publicId);
                          setPickerOpen(false);
                        }}
                        className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          selected
                            ? 'border-[#0e683d] ring-2 ring-[#0e683d]/30'
                            : 'border-slate-200 hover:border-[#c84824]'
                        }`}
                      >
                        <Image
                          src={asset.secureUrl}
                          alt={asset.altText?.en || asset.filename || 'Media'}
                          fill
                          className="object-cover"
                        />
                        {selected && (
                          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#0e683d] text-white flex items-center justify-center shadow">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
