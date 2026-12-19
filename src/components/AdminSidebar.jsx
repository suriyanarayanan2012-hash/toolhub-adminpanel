import React from 'react';
import {
  Activity,
  Coins,
  FileText,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LogOut,
  Megaphone,
  MessageSquare,
  Search,
  Wrench,
} from 'lucide-react';

const navigation = [
  ['dashboard', 'Dashboard', LayoutDashboard],
  ['tools', 'Tools', Wrench],
  ['categories', 'Categories', FolderKanban],
  ['articles', 'Blog & Content', FileText],
  ['seo', 'SEO', Search],
  ['rates', 'Currency Rates', Coins],
  ['site', 'Website Settings', Globe],
  ['settings', 'Ad Management', Megaphone],
  ['analytics', 'Analytics', Activity],
  ['feedback', 'Feedback', MessageSquare],
];

export default function AdminSidebar({ user, section, onSelect, onLogout }) {
  return (
    <aside className="flex flex-col bg-slate-900 px-4 py-5 text-slate-200 lg:min-h-screen lg:w-64 lg:shrink-0 lg:px-4 lg:py-6">
      <div className="flex items-center justify-between px-2 pb-4 lg:pb-7">
        <span className="text-lg font-bold tracking-tight text-white">
          DailyTools <span className="text-blue-400">Admin</span>
        </span>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:hidden"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>

      <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {navigation.map(([id, label, Icon]) => {
          const active = section === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden border-t border-slate-800 pt-4 lg:block">
        <div className="truncate px-1 text-xs text-slate-400">{user.email}</div>
        <button
          onClick={onLogout}
          className="mt-2.5 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>
    </aside>
  );
}

export function AdminHeader({ section, role }) {
  const current = navigation.find(([id]) => id === section);
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          WORKSPACE / {current?.[1]?.toUpperCase()}
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          {current?.[1]}
        </h1>
      </div>
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
        {role}
      </span>
    </header>
  );
}
