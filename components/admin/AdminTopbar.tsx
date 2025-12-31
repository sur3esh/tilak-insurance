"use client";

import Link from "next/link";
import { Menu, Search, Bell, ShieldCheck } from "lucide-react";

type AdminTopbarProps = {
  onMenuClick: () => void;
};

export default function AdminTopbar({ onMenuClick }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] shadow">
            <ShieldCheck size={18} />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-[#0A1128]">TilakLife</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Admin Panel</div>
          </div>
        </Link>

        <div className="ml-auto flex flex-1 items-center justify-end gap-3">
          <div className="hidden w-full max-w-md items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-slate-600 md:flex">
            <Search size={16} className="text-slate-400" />
            <input
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              placeholder="Search members, leads, policies..."
            />
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2">
            <div className="h-9 w-9 rounded-xl bg-[#0A1128]" />
            <div className="hidden md:block">
              <div className="text-sm font-bold text-[#0A1128]">Admin</div>
              <div className="text-[11px] text-slate-500">Dashboard</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
