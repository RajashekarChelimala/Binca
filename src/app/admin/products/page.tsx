'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Package,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Star,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface ProductItem {
  _id: string;
  name: { en: string; ar: string };
  slug: { en: string; ar: string };
  categoryId?: { _id: string; name?: { en: string; ar: string } };
  images?: Array<{ url: string; isPrimary?: boolean }>;
  availabilityStatus: string;
  isFeatured: boolean;
  isPublished: boolean;
  cutForm?: { en: string; ar: string };
  originCountry?: { en: string; ar: string };
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchProducts = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (search) params.set('search', search);

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.products) setProducts(data.products);
      })
      .catch((err) => console.error('Failed to load products:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [statusFilter]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete product "${name}"?`)) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Delete failed');
      }
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error deleting product');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-stone-900 tracking-tight">
            Commercial Products Catalog
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Manage raw meat cuts, specifications, bilingual content, and publication status.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-bold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        <div className="flex items-center space-x-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              statusFilter === 'all'
                ? 'bg-[#0a1c3d] text-white shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            All Products
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('published')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              statusFilter === 'published'
                ? 'bg-[#0a1c3d] text-white shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Published
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('draft')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              statusFilter === 'draft'
                ? 'bg-[#0a1c3d] text-white shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Drafts
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchProducts();
          }}
          className="relative min-w-[280px]"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name or cut..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-stone-500">Loading catalog...</div>
        ) : products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 uppercase font-semibold border-b border-stone-200">
                <tr>
                  <th className="px-6 py-3.5">Product</th>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">Cut / Origin</th>
                  <th className="px-6 py-3.5">Availability</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((prod) => {
                  const imgUrl =
                    prod.images?.[0]?.url ||
                    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=200&q=80';
                  return (
                    <tr key={prod._id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                            <Image src={imgUrl} alt={prod.name.en} fill className="object-cover" />
                          </div>
                          <div>
                            <div className="font-bold text-stone-900 flex items-center space-x-1.5">
                              <span>{prod.name.en}</span>
                              {prod.isFeatured && (
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                              )}
                            </div>
                            <div className="text-[11px] text-stone-500 font-medium" dir="rtl">
                              {prod.name.ar}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-stone-700">
                        {prod.categoryId?.name?.en || 'Uncategorized'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-stone-800 font-medium">{prod.cutForm?.en || 'Standard'}</div>
                        <div className="text-[11px] text-stone-500">{prod.originCountry?.en || 'Imported'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-stone-100 text-stone-800 border border-stone-200">
                          {prod.availabilityStatus.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {prod.isPublished ? (
                          <span className="inline-flex items-center space-x-1 text-emerald-700 font-bold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Published</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 text-amber-700 font-bold text-[11px]">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Draft</span>
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <Link
                          href={`/en/products/${prod.slug.en}`}
                          target="_blank"
                          className="p-1.5 text-stone-400 hover:text-stone-700 inline-block"
                          title="View on public site"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/admin/products/${prod._id}`}
                          className="p-1.5 text-stone-600 hover:text-[#c84824] inline-block"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(prod._id, prod.name.en)}
                          className="p-1.5 text-stone-400 hover:text-red-600 inline-block"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-stone-500">
            No products found. Click "+ Add New Product" to create your first catalog entry.
          </div>
        )}
      </div>
    </div>
  );
}
