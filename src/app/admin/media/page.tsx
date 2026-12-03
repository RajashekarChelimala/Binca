'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Check,
  Trash2,
  Loader2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface MediaItem {
  _id: string;
  publicId: string;
  secureUrl: string;
  format: string;
  bytes: number;
  width: number;
  height: number;
  altEn?: string;
  altAr?: string;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [cloudinaryConfigured, setCloudinaryConfigured] = useState(false);

  const [altEn, setAltEn] = useState('');
  const [altAr, setAltAr] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = () => {
    setLoading(true);
    fetch('/api/media')
      .then((res) => res.json())
      .then((data) => {
        if (data.assets) setAssets(data.assets);
        setCloudinaryConfigured(Boolean(data.cloudinaryConfigured));
      })
      .catch((err) => console.error('Error fetching media:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMsg(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('altEn', altEn);
    formData.append('altAr', altAr);
    formData.append('folder', 'binca/products');

    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setAssets((prev) => [data.asset, ...prev]);
      setAltEn('');
      setAltAr('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload error');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (
      !confirm(
        'Delete this image from Cloudinary and the Media Library? (Your products and categories will NOT be deleted, though any item still using this image URL will need a new image.)'
      )
    )
      return;

    try {
      const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Delete failed');
      }
      setAssets((prev) => prev.filter((a) => a._id !== id));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Delete error');
    }
  };

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Cloudinary Media Library
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Store, optimize, and organize high-resolution food and cold-chain photography.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <span
            className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full font-bold border ${
              cloudinaryConfigured
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {cloudinaryConfigured ? 'Cloudinary Connected' : 'Cloudinary Mock / Dev Mode'}
            </span>
          </span>
        </div>
      </div>

      {/* Upload Box */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="font-serif font-bold text-base text-slate-900">
          Upload New Image Asset
        </h2>

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-800 text-xs">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Alt Text (English)
            </label>
            <input
              type="text"
              value={altEn}
              onChange={(e) => setAltEn(e.target.value)}
              placeholder="e.g. Chilled beef ribeye vacuum pack"
              className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              النص البديل (العربية)
            </label>
            <input
              type="text"
              value={altAr}
              onChange={(e) => setAltAr(e.target.value)}
              placeholder="مثال: لحم ريب آي بقري مبرد مفرغ من الهواء"
              className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              dir="rtl"
            />
          </div>
        </div>

        <div className="pt-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={uploading}
            className="block w-full text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#0a1c3d] file:text-white hover:file:bg-[#132c5e] cursor-pointer disabled:opacity-50"
          />
          {uploading && (
            <div className="flex items-center space-x-2 text-xs text-emerald-800 font-bold mt-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Uploading to Cloudinary CDN & generating responsive formats...</span>
            </div>
          )}
        </div>
      </div>

      {/* Asset Grid */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
        <h2 className="font-serif font-bold text-lg text-slate-900 mb-6">
          Managed Media Library ({assets.length} items)
        </h2>

        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">Loading media...</div>
        ) : assets.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {assets.map((asset) => (
              <div
                key={asset._id}
                className="group bg-stone-50 rounded-xl border border-slate-200/80 overflow-hidden shadow-sm hover:border-amber-400 transition-all flex flex-col justify-between"
              >
                <div className="relative h-44 w-full bg-stone-100 overflow-hidden">
                  <Image
                    src={asset.secureUrl}
                    alt={asset.altEn || 'Media asset'}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>

                <div className="p-3.5 space-y-2 text-xs">
                  <div className="text-[11px] font-mono text-slate-500 truncate" title={asset.publicId}>
                    {asset.publicId}
                  </div>
                  <div className="flex justify-between text-[10px] text-stone-400">
                    <span>{asset.format.toUpperCase()}</span>
                    <span>{asset.width}x{asset.height}</span>
                    <span>{Math.round(asset.bytes / 1024)} KB</span>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(asset.secureUrl, asset._id)}
                      className="inline-flex items-center space-x-1 text-emerald-800 hover:text-emerald-950 font-bold text-[11px]"
                    >
                      {copiedId === asset._id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(asset._id)}
                      className="p-1 text-stone-400 hover:text-red-600 rounded"
                      title="Delete asset"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-slate-500">
            No media assets uploaded yet. Upload your first product photograph above.
          </div>
        )}
      </div>
    </div>
  );
}
