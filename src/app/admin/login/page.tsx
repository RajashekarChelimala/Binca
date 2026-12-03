'use client';

import { Suspense, useEffect, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  ShieldCheck,
  Lock,
  Mail,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  Users,
  TrendingUp,
  Globe,
  Sparkles,
} from 'lucide-react';

interface VisitorSummary {
  todayPageViews: number;
  todayUniqueVisitors: number;
  thisMonthViews: number;
  lastMonthViews: number;
  monthlyGrowthPct: number;
  totalPageViews: number;
  totalUniqueVisitors: number;
}

function LoginForm() {
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      window.location.href = redirectUrl;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid credentials';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errorMsg && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-xl p-3.5 flex items-start space-x-2.5 text-xs font-medium text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="admin-email"
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
        >
          Administrator Email
        </label>
        <div className="relative">
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-3.5 py-3 text-sm rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0a1c3d]/20 focus:border-[#0a1c3d] transition-all"
            placeholder="admin@bincainternational.com"
          />
          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
        </div>
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="admin-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-10 py-3 text-sm rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0a1c3d]/20 focus:border-[#0a1c3d] transition-all"
            placeholder="Enter your password"
          />
          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-3 p-0.5 text-slate-400 hover:text-slate-800 focus:outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#c84824] to-[#b03c1b] hover:from-[#d95b36] hover:to-[#c84824] text-white transition-all shadow-lg shadow-[#c84824]/25 hover:shadow-[#c84824]/40 disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying Session...</span>
            </>
          ) : (
            <span>Sign In to CMS Portal</span>
          )}
        </button>
      </div>

      <div className="pt-5 text-center border-t border-slate-100 flex items-center justify-center space-x-2 text-xs font-medium text-slate-600">
        <ShieldCheck className="w-4 h-4 text-[#0e683d]" />
        <span>Encrypted HTTP-Only JWT Session Auth</span>
      </div>
    </form>
  );
}

export default function AdminLoginPage() {
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [visitors, setVisitors] = useState<VisitorSummary | null>(null);

  useEffect(() => {
    fetch('/api/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        setLogoUrl(data?.settings?.branding?.logoUrl || '/icon-192.png');
      })
      .catch(() => setLogoUrl('/icon-192.png'));

    fetch('/api/analytics/visit', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data?.summary) setVisitors(data.summary);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#030b1e] relative overflow-hidden flex items-center justify-center p-4 sm:p-8">
      {/* Ambient Radial Glows */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[#0e683d]/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-[#c84824]/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#050f24]/90 backdrop-blur-xl">
        {/* Left Brand & Live Traffic Showcase */}
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between text-white border-b lg:border-b-0 lg:border-r border-white/10 space-y-8">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Binca International SPC</span>
            </div>

            <h1 className="font-serif font-bold text-3xl sm:text-4xl leading-tight text-white tracking-tight">
              Commercial Operations &amp; Content Portal
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Manage wholesale product catalogs, Cloudinary media assets, bilingual English &amp; Arabic content, and B2B restaurant inquiries from one secure workspace.
            </p>
          </div>

          {/* Live Visitors Counter Card */}
          <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Globe className="w-4 h-4 text-emerald-400" />
                <span>Live Storefront Traffic</span>
              </div>
              <span className="inline-flex items-center space-x-1.5 text-[11px] font-semibold text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Active</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#030b1e]/70 border border-white/10 p-3">
                <div className="text-[11px] text-slate-400 font-medium">Today</div>
                <div className="text-xl font-bold text-white mt-0.5">
                  {visitors ? visitors.todayPageViews.toLocaleString() : '—'}
                </div>
              </div>
              <div className="rounded-xl bg-[#030b1e]/70 border border-white/10 p-3">
                <div className="text-[11px] text-slate-400 font-medium">This Month</div>
                <div className="text-xl font-bold text-white mt-0.5">
                  {visitors ? visitors.thisMonthViews.toLocaleString() : '—'}
                </div>
              </div>
              <div className="rounded-xl bg-[#030b1e]/70 border border-white/10 p-3">
                <div className="text-[11px] text-slate-400 font-medium">Total Visits</div>
                <div className="text-xl font-bold text-white mt-0.5">
                  {visitors ? visitors.totalPageViews.toLocaleString() : '—'}
                </div>
              </div>
            </div>

            {visitors && (
              <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                <span className="inline-flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{visitors.totalUniqueVisitors.toLocaleString()} unique daily visitors</span>
                </span>
                <span className="inline-flex items-center space-x-1 text-emerald-300 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>
                    {visitors.monthlyGrowthPct >= 0 ? '+' : ''}
                    {visitors.monthlyGrowthPct}% vs last mo
                  </span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Sign-In Card */}
        <div className="lg:col-span-6 bg-white p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-7">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center min-h-[56px] min-w-[140px]">
                {logoUrl ? (
                  <Image
                    src={logoUrl}
                    alt="Binca International — Enjoy Our Service"
                    width={220}
                    height={121}
                    className="h-12 w-auto object-contain"
                    priority
                  />
                ) : (
                  <div className="h-10 w-32 bg-slate-100 animate-pulse rounded-lg" />
                )}
              </div>
              <div>
                <h2 className="font-serif font-bold text-2xl text-slate-900">Welcome Back</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Sign in with your Superadmin or Owner credentials
                </p>
              </div>
            </div>

            <Suspense
              fallback={
                <div className="p-6 text-center text-xs font-medium text-slate-600">
                  Loading portal...
                </div>
              }
            >
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
