'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShieldCheck, Lock, Mail, Loader2, AlertCircle } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    <form onSubmit={handleSubmit} className="p-8 space-y-5">
      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 flex items-start space-x-2.5 text-xs text-red-800">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
          Administrator Email
        </label>
        <div className="relative">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder="admin@bincainternational.com"
          />
          <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
          Master Password
        </label>
        <div className="relative">
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            placeholder="••••••••••••"
          />
          <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg text-sm font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 transition-colors shadow-md disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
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
      <div className="bg-stone-50 border border-stone-200 rounded-lg p-3 text-xs text-stone-600 space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="font-bold text-stone-800">Sample Credentials:</span>
          <button
            type="button"
            onClick={handleFillDemo}
            className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
          >
            Auto-fill
          </button>
        </div>
        <div className="font-mono text-[11px] text-stone-700 select-all">
          <div>Email: <strong>admin@bincainternational.com</strong></div>
          <div>Password: <strong>BincaOman2026!Secure</strong></div>
        </div>
      </div>

      <div className="pt-4 text-center border-t border-stone-100 flex items-center justify-center space-x-2 text-xs text-stone-400">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Encrypted Server-Side Session Auth</span>
      </div>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#081f15] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#0d3826] p-8 text-center text-white space-y-2 border-b border-emerald-950">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 mx-auto flex items-center justify-center font-serif text-stone-950 font-black text-2xl shadow-md border border-amber-300">
            B
          </div>
          <h1 className="font-serif font-black tracking-wider text-xl uppercase">
            Binca International
          </h1>
          <p className="text-xs text-emerald-300 font-medium tracking-wide">
            Commercial Admin CMS Portal
          </p>
        </div>

        <Suspense fallback={<div className="p-8 text-center text-xs text-stone-500">Loading portal...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
