'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Inbox,
  Package,
  Layers,
  Image as ImageIcon,
  ArrowRight,
  Clock,
  Building,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

interface DashboardStats {
  totalInquiries: number;
  newInquiries: number;
  statusCounts: {
    new: number;
    contacted: number;
    quotation_sent: number;
    converted: number;
    closed: number;
  };
  totalProducts: number;
  publishedProducts: number;
  draftProducts: number;
  totalCategories: number;
  totalMediaAssets: number;
}

interface RecentInquiry {
  _id: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  status: string;
  productOrCategoryInterest?: string;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<RecentInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.stats) {
          setStats(data.stats);
        }
        if (data.recentInquiries) {
          setRecentInquiries(data.recentInquiries);
        }
      })
      .catch((err) => console.error('Failed to load stats:', err))
      .finally(() => setLoading(false));
  }, []);

  const statusColors: Record<string, string> = {
    new: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    contacted: 'bg-blue-100 text-blue-800 border-blue-300',
    quotation_sent: 'bg-amber-100 text-amber-800 border-amber-300',
    converted: 'bg-purple-100 text-purple-800 border-purple-300',
    closed: 'bg-stone-200 text-stone-700 border-stone-300',
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-slate-200/80">
        <div>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Commercial Overview &amp; Operations
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Real-time inquiries, catalog publication status, and operational metrics.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Link
            href="/admin/products/new"
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#0a1c3d] hover:bg-[#132c5e] text-white shadow-sm transition-colors"
          >
            + Add New Product
          </Link>
          <Link
            href="/admin/inquiries"
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#c84824] hover:bg-[#b03c1b] text-white shadow-sm transition-colors"
          >
            View All Inquiries
          </Link>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Total Inquiries</span>
            <Inbox className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="text-3xl font-serif font-bold text-slate-900">
            {loading ? '...' : stats?.totalInquiries ?? 0}
          </div>
          <div className="text-xs text-[#0e683d] font-semibold flex items-center space-x-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{stats?.newInquiries ?? 0} new waiting review</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Active Products</span>
            <Package className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="text-3xl font-serif font-bold text-slate-900">
            {loading ? '...' : stats?.publishedProducts ?? 0}
          </div>
          <div className="text-xs text-slate-600">
            {stats?.draftProducts ?? 0} drafts unpublished
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Product Categories</span>
            <Layers className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="text-3xl font-serif font-bold text-slate-900">
            {loading ? '...' : stats?.totalCategories ?? 0}
          </div>
          <div className="text-xs text-slate-600">B2B product classifications</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Media Library</span>
            <ImageIcon className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="text-3xl font-serif font-bold text-slate-900">
            {loading ? '...' : stats?.totalMediaAssets ?? 0}
          </div>
          <div className="text-xs text-slate-600">Cloudinary managed assets</div>
        </div>
      </div>

      {/* Inquiry Status Breakdown */}
      {stats && (
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <h2 className="font-serif font-bold text-base text-stone-900 mb-4">
            Inquiries Pipeline Breakdown
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
                New
              </span>
              <span className="text-xl font-black text-emerald-950 mt-1 block">
                {stats.statusCounts.new}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">
                Contacted
              </span>
              <span className="text-xl font-black text-blue-950 mt-1 block">
                {stats.statusCounts.contacted}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
                Quote Sent
              </span>
              <span className="text-xl font-black text-amber-950 mt-1 block">
                {stats.statusCounts.quotation_sent}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-purple-50 border border-purple-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-800 block">
                Converted
              </span>
              <span className="text-xl font-black text-purple-950 mt-1 block">
                {stats.statusCounts.converted}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-stone-100 border border-stone-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                Closed
              </span>
              <span className="text-xl font-black text-stone-900 mt-1 block">
                {stats.statusCounts.closed}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Recent Inquiries Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-200 flex justify-between items-center">
          <div>
            <h2 className="font-serif font-bold text-lg text-stone-900">
              Recent Commercial Inquiries
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Latest incoming restaurant and commercial quotation requests.
            </p>
          </div>
          <Link
            href="/admin/inquiries"
            className="text-xs font-semibold text-[#c84824] hover:text-[#b03c1b] flex items-center space-x-1"
          >
            <span>Manage All Inquiries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentInquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-600 uppercase font-semibold border-b border-stone-200">
                <tr>
                  <th className="px-6 py-3.5">Company / Restaurant</th>
                  <th className="px-6 py-3.5">Contact</th>
                  <th className="px-6 py-3.5">Interest</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentInquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-stone-900">{inq.companyName}</div>
                      <div className="text-[11px] text-stone-500">{inq.customerName}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-stone-800">{inq.phone}</div>
                      <div className="text-[11px] text-stone-500">{inq.email}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-stone-700">
                      {inq.productOrCategoryInterest || 'General Inquiry'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                          statusColors[inq.status] || statusColors.new
                        }`}
                      >
                        {inq.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-stone-500 whitespace-nowrap">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/inquiries?view=${inq._id}`}
                        className="text-[#0a1c3d] hover:text-[#c84824] font-bold"
                      >
                        Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-stone-500">
            No inquiries received yet. Test by submitting a quote on the public website.
          </div>
        )}
      </div>
    </div>
  );
}
