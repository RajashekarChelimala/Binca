'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Inbox,
  Package,
  Layers,
  Image as ImageIcon,
  FileEdit,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';
  const [adminUser, setAdminUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
  ];

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row text-stone-900 font-sans">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#0d3826] text-white p-4 flex items-center justify-between border-b border-emerald-950">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded bg-amber-500 text-stone-950 font-bold flex items-center justify-center font-serif text-sm">
            B
          </div>
          <span className="font-serif font-black tracking-wider text-base uppercase">
            Binca CMS
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded text-stone-300 hover:text-white hover:bg-emerald-900"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Admin Sidebar Navigation */}
      <aside
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-[#0a261a] text-stone-200 border-r border-emerald-950 shrink-0 flex flex-col justify-between`}
      >
        <div>
          {/* Brand header */}
          <div className="p-6 border-b border-emerald-900/60 hidden md:flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 text-stone-950 font-black flex items-center justify-center font-serif text-lg shadow border border-amber-300">
              B
            </div>
            <div>
              <span className="font-serif font-black tracking-wider text-lg text-white uppercase block">
                Binca Admin
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-wider block">
                Oman CMS Portal
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="p-4 space-y-1.5">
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
                  className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-amber-500 text-stone-950 shadow-sm font-bold'
                      : 'text-stone-300 hover:text-white hover:bg-emerald-900/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-stone-950' : 'text-amber-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User profile & actions */}
        <div className="p-4 border-t border-emerald-900/60 space-y-3">
          {adminUser && (
            <div className="px-2">
              <span className="text-xs font-bold text-white block truncate">{adminUser.name}</span>
              <span className="text-[11px] text-stone-400 block truncate">{adminUser.email}</span>
            </div>
          )}

          <div className="pt-2 space-y-1">
            <Link
              href="/en"
              target="_blank"
              className="flex items-center space-x-2 px-2.5 py-2 rounded text-xs text-stone-300 hover:text-white hover:bg-emerald-900/50"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>View Public Website</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-2.5 py-2 rounded text-xs text-red-300 hover:text-red-100 hover:bg-red-950/40 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 text-red-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10">{children}</main>
    </div>
  );
}
