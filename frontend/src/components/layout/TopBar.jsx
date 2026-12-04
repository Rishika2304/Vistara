import React from 'react';
import { LogOut } from 'lucide-react';

export default function TopBar({ title, onLogout }) {
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper/95 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">
        <div className="flex items-baseline gap-3">
          <h1 className="font-serif text-xl text-ink">{title}</h1>
          <span className="hidden text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:inline">
            Vistara
          </span>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-white px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-paper hover:text-ink"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>
    </header>
  );
}