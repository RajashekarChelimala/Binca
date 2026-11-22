'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
      <div className="md:hidden bg-[#050f24] text-white p-4 flex items-center justify-between border-b border-[#132c5e]">
        <div className="flex items-center space-x-3">
          <div className="h-9 px-2 py-1 bg-white rounded-lg flex items-center shadow-sm">
            <Image
              src="/images/brand/binca-logo.png"
              alt="Binca International"
              width={160}
              height={88}
              className="h-7 w-auto object-contain"
            />
          </div>
          <span className="font-serif font-black tracking-wider text-xs uppercase text-stone-300">
            CMS Portal
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded text-stone-300 hover:text-white hover:bg-[#0a1c3d]"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Admin Sidebar Navigation */}
      <aside
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-[#050f24] text-stone-200 border-r border-[#132c5e] shrink-0 flex flex-col justify-between`}
      >
        <div>
          {/* Brand header */}
          <div className="p-6 border-b border-[#132c5e] hidden md:block">
            <div className="bg-white rounded-xl p-3 inline-block shadow-sm">
              <Image
                src="/images/brand/binca-logo.png"
                alt="Binca International — Enjoy Our Service"
                width={220}
                height={121}
                className="h-10 w-auto object-contain"
                priority
              />
            </div>
            <div className="mt-3 flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-[#0e683d] animate-pulse"></div>
              <span className="text-[11px] text-[#0e683d] font-bold tracking-wider uppercase">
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
                      ? 'bg-[#c84824] text-white shadow-md font-bold'
                      : 'text-stone-300 hover:text-white hover:bg-[#0a1c3d]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#0e683d]'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User profile & actions */}
        <div className="p-4 border-t border-[#132c5e] space-y-3">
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
              className="flex items-center space-x-2 px-2.5 py-2 rounded text-xs text-stone-300 hover:text-white hover:bg-[#0a1c3d]"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#c84824]" />
              <span>View Public Website</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-2.5 py-2 rounded text-xs text-red-300 hover:text-red-100 hover:bg-red-950/40 transition-colors cursor-pointer"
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
