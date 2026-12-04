import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileCheck2, MessageSquareCode } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/match', label: 'Resume & Drives', icon: FileCheck2 },
  { to: '/interview', label: 'Mock Interview', icon: MessageSquareCode },
];

export default function Sidebar({ user }) {
  return (
    <aside className="flex shrink-0 flex-col border-rule bg-white md:min-h-screen md:w-60 md:border-r">
      <div className="hidden px-5 pb-4 pt-6 md:block">
        <p className="font-serif text-2xl leading-none text-accent">Vistara</p>
        <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          GLA · Placement Prep
        </p>
      </div>

      <nav className="flex flex-1 gap-1 overflow-x-auto border-t border-rule p-3 md:flex-col md:overflow-visible md:border-t-0">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-accent-soft text-accent'
                  : 'text-ink-soft hover:bg-paper hover:text-ink'
              }`
            }
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="hidden border-t border-rule px-5 py-4 md:block">
        <p className="text-xs font-medium text-ink">{user?.name || 'Student'}</p>
        <p className="mt-0.5 text-[11px] text-ink-soft">{user?.branch || 'B.Tech CSE'}</p>
        <p className="mt-1 font-mono text-[10px] text-ink-faint">
          {user?.rollNo || '2315000771'}
        </p>
      </div>
    </aside>
  );
}