'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Inbox,
  Package,
  Layers,
  Image as ImageIcon,
  FileEdit,
  Settings,
  Users,
  Activity,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';
  const [adminUser, setAdminUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        setLogoUrl(data?.settings?.branding?.logoUrl || '/icon-192.png');
      })
      .catch(() => setLogoUrl('/icon-192.png'));
  }, []);

  useEffect(() => {
    if (!isLoginPage) {
      fetch('/api/auth/me')
        .then((res) => {
          if (!res.ok) {
            window.location.href = '/admin/login';
          } else {
            return res.json();
          }
        })
        .then((data) => {
          if (data?.user) {
            setAdminUser(data.user);
          }
        })
        .catch(() => {
          window.location.href = '/admin/login';
        });
    }
  }, [pathname, isLoginPage]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/admin/login';
    } catch {
      window.location.href = '/admin/login';
    }
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/inquiries', label: 'Inquiries & CRM', icon: Inbox },
    { href: '/admin/products', label: 'Products Catalog', icon: Package },
    { href: '/admin/categories', label: 'Categories', icon: Layers },
    { href: '/admin/media', label: 'Media Library', icon: ImageIcon },
    { href: '/admin/content', label: 'Website Content', icon: FileEdit },
    { href: '/admin/settings', label: 'Site Settings & SEO', icon: Settings },
    ...(adminUser?.role === 'superadmin'
      ? [
          { href: '/admin/users', label: 'Team & Admins', icon: Users },
          { href: '/admin/system', label: 'System & Audit', icon: Activity },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row text-slate-900 font-sans">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#050f24] text-white px-4 py-3.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="h-9 px-2.5 py-1 bg-white rounded-lg flex items-center justify-center min-w-[72px] shadow-sm">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt="Binca International"
                width={160}
                height={88}
                className="h-7 w-auto object-contain"
              />
            ) : (
              <div className="h-5 w-14 bg-slate-100 animate-pulse rounded" />
            )}
          </div>
          <span className="font-semibold tracking-wider text-xs uppercase text-slate-200">
            CMS Portal
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle navigation menu"
          className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Admin Sidebar Navigation */}
      <aside
        className={`${
          sidebarOpen ? 'flex' : 'hidden'
        } md:flex w-full md:w-64 md:sticky md:top-0 md:h-screen bg-[#050f24] text-slate-200 border-r border-white/10 shrink-0 flex-col justify-between`}
      >
        <div className="overflow-y-auto">
          {/* Brand header */}
          <div className="px-6 py-6 border-b border-white/10 hidden md:block">
            <div className="bg-white rounded-xl px-3.5 py-2.5 inline-flex items-center justify-center min-h-[56px] min-w-[130px] shadow-sm">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt="Binca International — Enjoy Our Service"
                  width={220}
                  height={121}
                  className="h-10 w-auto object-contain"
                  priority
                />
              ) : (
                <div className="h-8 w-24 bg-slate-100 animate-pulse rounded" />
              )}
            </div>
            <div className="mt-3.5 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] text-emerald-300 font-semibold tracking-[0.14em] uppercase">
                CMS Portal
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-[#c84824] text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.07]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User profile & actions */}
        <div className="p-4 border-t border-white/10 space-y-3 bg-[#030b1e]/40">
          {adminUser && (
            <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white block truncate">
                  {adminUser.name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 shrink-0">
                  {adminUser.role === 'superadmin' ? 'Dev' : 'Owner'}
                </span>
              </div>
              <span className="text-[11px] text-slate-300 block truncate mt-0.5">
                {adminUser.email}
              </span>
            </div>
          )}

          <div className="space-y-1">
            <Link
              href="/en"
              target="_blank"
              className="flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.07] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span>View Public Website</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-medium text-red-300 hover:text-red-100 hover:bg-red-500/15 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 overflow-y-auto p-6 sm:p-8 lg:p-10">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
