'use client';

import { useEffect, useState } from 'react';
import {
  Database,
  Cloud,
  Mail,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Lock,
} from 'lucide-react';

interface SystemHealth {
  mongodbConnected: boolean;
  databaseName: string;
  cloudinaryConfigured: boolean;
  emailConfigured: boolean;
  superadminCount: number;
  adminCount: number;
  mediaAssetCount: number;
}

interface AuditEntry {
  _id: string;
  action: string;
  adminEmail: string;
  entityType: string;
  entityId?: string;
  createdAt: string;
}

export default function AdminSystemPage() {
  const [health, setHealth] = useState<SystemHealth | null>(null);
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/system');
      if (res.status === 403) {
        setForbidden(true);
        return;
      }
      const data = await res.json();
      if (data.health) setHealth(data.health);
      if (data.auditLogs) setLogs(data.auditLogs);
    } catch (err) {
      console.error('Failed to load system status:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInitializeDatabase = async () => {
    setSeeding(true);
    try {
      const res = await fetch('/api/admin/system', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Initialization failed');
      alert(data.message || 'Database initialized');
      loadData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error');
    } finally {
      setSeeding(false);
    }
  };

  if (forbidden) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-12 text-center space-y-3">
        <Lock className="w-10 h-10 text-slate-400 mx-auto" />
        <h1 className="font-serif font-bold text-xl text-slate-900">
          Superadmin Access Required
        </h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          System diagnostics and audit logs are restricted to the Developer Superadmin role.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            System Diagnostics &amp; Audit Logs
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Developer controls for MongoDB Atlas, Cloudinary media integration, and admin activity.
          </p>
        </div>
        <button
          type="button"
          onClick={handleInitializeDatabase}
          disabled={seeding}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#0a1c3d] hover:bg-[#132c5e] text-white shadow-sm transition-colors disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${seeding ? 'animate-spin' : ''}`} />
          <span>{seeding ? 'Initializing...' : 'Run Safe DB Seed'}</span>
        </button>
      </div>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>MongoDB Atlas</span>
            <Database className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
            {health?.mongodbConnected ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Connected ({health.databaseName})</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>{loading ? 'Checking...' : 'Disconnected'}</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Cloudinary</span>
            <Cloud className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
            {health?.cloudinaryConfigured ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Configured ({health.mediaAssetCount} assets)</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Not Configured</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Email Provider</span>
            <Mail className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
            {health?.emailConfigured ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Configured</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>DB-Only (No SMTP/Resend)</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Admin Accounts</span>
            <ShieldCheck className="w-4 h-4 text-[#0a1c3d]" />
          </div>
          <div className="text-sm font-bold text-slate-900">
            {loading ? '...' : `${health?.superadminCount ?? 0} Superadmin · ${health?.adminCount ?? 0} Owner`}
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/80">
          <h2 className="font-serif font-bold text-lg text-slate-900">Recent Admin Audit Logs</h2>
        </div>
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">Loading audit logs...</div>
        ) : logs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                <tr>
                  <th className="px-6 py-3.5">Action</th>
                  <th className="px-6 py-3.5">Actor</th>
                  <th className="px-6 py-3.5">Entity</th>
                  <th className="px-6 py-3.5">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-3.5 font-mono font-semibold text-slate-900">
                      {log.action}
                    </td>
                    <td className="px-6 py-3.5 text-slate-700">{log.adminEmail}</td>
                    <td className="px-6 py-3.5 text-slate-600">{log.entityType}</td>
                    <td className="px-6 py-3.5 text-slate-500 whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-xs text-slate-500">No audit entries recorded yet.</div>
        )}
      </div>
    </div>
  );
}
