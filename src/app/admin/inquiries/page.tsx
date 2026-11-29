'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Inbox,
  Search,
  Download,
  Filter,
  Eye,
  CheckCircle2,
  Trash2,
  X,
  Clock,
  Phone,
  Mail,
  Building,
  User,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';

interface InquiryItem {
  _id: string;
  status: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  countryOrArea: string;
  productOrCategoryInterest?: string;
  estimatedQuantity?: string;
  preferredPackaging?: string;
  message: string;
  internalNotes?: string;
  assignedTo?: string;
  statusHistory?: Array<{ status: string; changedBy: string; note?: string; timestamp: string }>;
  emailNotificationSent?: boolean;
  createdAt: string;
}

function InquiriesManager() {
  const searchParams = useSearchParams();
  const initialViewId = searchParams.get('view');

  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [internalNotes, setInternalNotes] = useState('');

  const fetchInquiries = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (search) params.set('search', search);

    fetch(`/api/inquiries?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.inquiries) {
          setInquiries(data.inquiries);
          if (initialViewId) {
            const found = data.inquiries.find((i: InquiryItem) => i._id === initialViewId);
            if (found) {
              setSelectedInquiry(found);
              setNewStatus(found.status);
              setInternalNotes(found.internalNotes || '');
            }
          }
        }
      })
      .catch((err) => console.error('Failed to load inquiries:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchInquiries();
  };

  const handleOpenDetail = (inquiry: InquiryItem) => {
    setSelectedInquiry(inquiry);
    setNewStatus(inquiry.status);
    setInternalNotes(inquiry.internalNotes || '');
    setStatusNote('');
  };

  const handleUpdateInquiry = async () => {
    if (!selectedInquiry) return;
    setStatusUpdating(true);

    try {
      const res = await fetch(`/api/inquiries/${selectedInquiry._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          statusNote,
          internalNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update');

      // Update in local state
      setInquiries((prev) =>
        prev.map((i) => (i._id === selectedInquiry._id ? data.inquiry : i))
      );
      setSelectedInquiry(data.inquiry);
      setStatusNote('');
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error updating inquiry');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this inquiry?')) return;

    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Delete failed');
      }
      setInquiries((prev) => prev.filter((i) => i._id !== id));
      if (selectedInquiry?._id === id) {
        setSelectedInquiry(null);
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error deleting inquiry');
    }
  };

  const statusColors: Record<string, string> = {
    new: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    contacted: 'bg-blue-100 text-blue-800 border-blue-300',
    quotation_sent: 'bg-amber-100 text-amber-800 border-amber-300',
    converted: 'bg-purple-100 text-purple-800 border-purple-300',
    closed: 'bg-stone-200 text-slate-700 border-stone-300',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Commercial Inquiries CRM
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track quotation requests, assign customer statuses, and log internal notes.
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              window.location.href = '/api/inquiries/export';
            }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold bg-stone-900 hover:bg-stone-800 text-white shadow transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Status Tabs */}
        <div className="flex items-center space-x-1.5 overflow-x-auto text-xs font-semibold">
          {['all', 'new', 'contacted', 'quotation_sent', 'converted', 'closed'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors uppercase text-[11px] ${
                statusFilter === st
                  ? 'bg-[#0a1c3d] text-white font-bold'
                  : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative min-w-[280px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company, customer, phone..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
        </form>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">Loading inquiries...</div>
        ) : inquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                <tr>
                  <th className="px-6 py-3.5">Company / Customer</th>
                  <th className="px-6 py-3.5">Contact Details</th>
                  <th className="px-6 py-3.5">Product / Volume</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{inq.companyName}</div>
                      <div className="text-[11px] text-slate-500">{inq.customerName}</div>
                      <div className="text-[10px] text-emerald-800 font-medium">{inq.countryOrArea}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-800">{inq.phone}</div>
                      <div className="text-[11px] text-slate-500">{inq.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">
                        {inq.productOrCategoryInterest || 'General Inquiry'}
                      </div>
                      {inq.estimatedQuantity && (
                        <div className="text-[11px] text-slate-500">
                          Qty: {inq.estimatedQuantity}
                        </div>
                      )}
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
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(inq)}
                        className="px-3 py-1.5 rounded bg-[#0a1c3d] text-white font-bold text-[11px] hover:bg-[#132c5e] cursor-pointer"
                      >
                        Review
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq._id)}
                        className="p-1.5 text-stone-400 hover:text-red-600 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-slate-500">
            No inquiries match your criteria.
          </div>
        )}
      </div>

      {/* Inquiry Detail & Status Update Drawer/Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200/80 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800 block">
                  Inquiry Review
                </span>
                <h2 className="font-serif font-black text-xl text-slate-900">
                  {selectedInquiry.companyName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-slate-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Details Box */}
            <div className="bg-stone-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Contact Person:</span>
                <span className="font-bold text-slate-900">{selectedInquiry.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <a href={`mailto:${selectedInquiry.email}`} className="text-emerald-800 font-semibold hover:underline">
                  {selectedInquiry.email}
                </a>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Telephone / WhatsApp:</span>
                <a href={`tel:${selectedInquiry.phone}`} className="text-emerald-800 font-semibold hover:underline">
                  {selectedInquiry.phone}
                </a>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Area:</span>
                <span className="font-medium text-slate-800">{selectedInquiry.countryOrArea}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Submitted:</span>
                <span className="text-slate-600">{new Date(selectedInquiry.createdAt).toLocaleString()}</span>
              </div>
            </div>

            {/* Requested Product / Requirements */}
            <div className="space-y-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-700 block">
                Requirements & Request Body
              </span>
              <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2 text-slate-800">
                <p>
                  <strong>Product / Interest:</strong> {selectedInquiry.productOrCategoryInterest || 'None specified'}
                </p>
                {selectedInquiry.estimatedQuantity && (
                  <p>
                    <strong>Estimated Volume:</strong> {selectedInquiry.estimatedQuantity}
                  </p>
                )}
                {selectedInquiry.preferredPackaging && (
                  <p>
                    <strong>Packaging & Cut Specs:</strong> {selectedInquiry.preferredPackaging}
                  </p>
                )}
                <div className="pt-2 border-t border-amber-200/60">
                  <strong>Customer Message:</strong>
                  <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-700">
                    {selectedInquiry.message}
                  </p>
                </div>
              </div>
            </div>

            {/* CRM Status & Notes Editor */}
            <div className="space-y-4 pt-2 border-t border-slate-200/80 text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-800 block">
                Update Status & Record Audit Note
              </span>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Inquiry Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-xs font-semibold focus:ring-2 focus:ring-amber-500"
                >
                  <option value="new">NEW (Unreviewed)</option>
                  <option value="contacted">CONTACTED (Follow-up Initiated)</option>
                  <option value="quotation_sent">QUOTATION SENT (Pricing Issued)</option>
                  <option value="converted">CONVERTED (Active Contract / Supply)</option>
                  <option value="closed">CLOSED (Completed / Archived)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">
                  Status Change Note (Added to Audit Trail)
                </label>
                <input
                  type="text"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="e.g., Called restaurant manager, sent price sheet for 500kg Ribeye"
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">
                  Internal Notes & Account History
                </label>
                <textarea
                  rows={3}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Record customer preferences, target cuts, standing schedule notes..."
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <button
                type="button"
                disabled={statusUpdating}
                onClick={handleUpdateInquiry}
                className="w-full py-2.5 rounded-lg bg-[#c84824] hover:bg-[#b03c1b] text-white font-bold transition-colors disabled:opacity-50 cursor-pointer"
              >
                {statusUpdating ? 'Updating Record...' : 'Save Status & Notes'}
              </button>
            </div>

            {/* Audit Trail History */}
            {selectedInquiry.statusHistory && selectedInquiry.statusHistory.length > 0 && (
              <div className="pt-4 border-t border-slate-200/80 text-xs space-y-2">
                <span className="font-bold text-slate-700 block">Status Change History</span>
                <div className="space-y-2">
                  {selectedInquiry.statusHistory.map((h, i) => (
                    <div key={i} className="p-2.5 bg-stone-50 rounded-lg border border-stone-100 text-[11px]">
                      <div className="flex justify-between font-bold text-slate-800">
                        <span className="uppercase">{h.status.replace('_', ' ')}</span>
                        <span className="text-stone-400 font-normal">{new Date(h.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="text-slate-500 mt-0.5">By: {h.changedBy}</div>
                      {h.note && <div className="text-slate-700 italic mt-1">{h.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminInquiriesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading inquiries...</div>}>
      <InquiriesManager />
    </Suspense>
  );
}
