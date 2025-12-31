"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";

type AdminShellProps = {
  children: ReactNode;
};

export default function AdminShell({ children }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminTopbar onMenuClick={() => setSidebarOpen(true)} />

      <div className="mx-auto flex w-full max-w-[1400px]">
        <div className="hidden lg:block">
          <Sidebar className="h-[calc(100vh-64px)] w-72 border-r border-slate-200 bg-white" />
        </div>

        {sidebarOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            />
            <div className="relative h-full w-80 max-w-[85vw]">
              <Sidebar
                className="h-full w-full border-r border-slate-200 bg-white"
                onNavigate={() => setSidebarOpen(false)}
              />
            </div>
          </div>
        ) : null}

        <main className="min-w-0 flex-1 p-4 md:p-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
