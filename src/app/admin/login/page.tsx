'use client';

import { Suspense, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, Lock, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';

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

      // Hard redirect to ensure HTTP-only session cookie is re-transmitted on full GET
      window.location.href = redirectUrl;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid credentials';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@bincainternational.com');
    setPassword('BincaOman2026!Secure');
    setErrorMsg(null);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 sm:p-9 space-y-5 bg-white">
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
            className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0a1c3d]/20 focus:border-[#0a1c3d] transition-colors"
            placeholder="admin@bincainternational.com"
          />
          <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3 pointer-events-none" />
        </div>
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
        >
          Master Password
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
            className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0a1c3d]/20 focus:border-[#0a1c3d] transition-colors"
            placeholder="Enter your password"
          />
          <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3 pointer-events-none" />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-2.5 p-0.5 text-slate-500 hover:text-slate-800 focus:outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl text-sm font-semibold bg-[#c84824] hover:bg-[#b03c1b] text-white transition-all shadow-sm hover:shadow disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying Session...</span>
            </>
          ) : (
            <span>Sign In to Dashboard</span>
          )}
        </button>
      </div>

      {/* Demo Credentials Quick-Fill Helper */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-slate-900">Sample Credentials</span>
          <button
            type="button"
            onClick={handleFillDemo}
            className="text-xs font-semibold text-[#0e683d] hover:text-[#0a4c2c] underline underline-offset-2 cursor-pointer"
          >
            Auto-fill
          </button>
        </div>
        <div className="font-mono text-[11px] text-slate-700 select-all space-y-0.5">
          <div>
            Email: <strong className="text-slate-900">admin@bincainternational.com</strong>
          </div>
          <div>
            Password: <strong className="text-slate-900">BincaOman2026!Secure</strong>
          </div>
        </div>
      </div>

      <div className="pt-4 text-center border-t border-slate-100 flex items-center justify-center space-x-2 text-xs font-medium text-slate-600">
        <ShieldCheck className="w-4 h-4 text-[#0e683d]" />
        <span>Encrypted Server-Side Session Auth</span>
      </div>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#030b1e] flex flex-col justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
        {/* Header */}
        <div className="bg-[#050f24] px-8 py-7 text-center text-white space-y-3 border-b border-white/10">
          <div className="bg-white rounded-xl px-4 py-2.5 inline-block shadow-sm">
            <Image
              src="/images/brand/binca-logo.png"
              alt="Binca International — Enjoy Our Service"
              width={220}
              height={121}
              className="h-10 w-auto object-contain"
              priority
            />
          </div>
          <p className="text-[11px] text-emerald-300 font-semibold uppercase tracking-[0.18em]">
            Commercial Admin CMS Portal
          </p>
        </div>

        <Suspense
          fallback={
            <div className="p-8 text-center text-xs font-medium text-slate-600 bg-white">
              Loading portal...
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
