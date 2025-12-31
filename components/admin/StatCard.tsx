"use client"; // Client component hona zaruri hai navigation ke liye

import React from 'react';
import Link from 'next/link'; // Next.js Link use karein
import { usePathname } from 'next/navigation'; // useLocation ki jagah usePathname

// Agar constants file nahi hai toh hum yahan dummy items define kar rahe hain
const NAVIGATION_ITEMS = [
  { name: 'Dashboard', path: '/admin', icon: <span className="text-xl">📊</span> },
  { name: 'Users', path: '/admin/users', icon: <span className="text-xl">👥</span> },
  { name: 'Settings', path: '/admin/settings', icon: <span className="text-xl">⚙️</span> },
];

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const pathname = usePathname(); // Ab ye Next.js ke hisaab se path check karega

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden" 
          onClick={onClose}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out z-30 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight uppercase">Tilak Policy</h1>
          </div>

          <nav className="space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.path} // 'to' ki jagah 'href'
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  pathname === item.path 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
                onClick={() => { if (window.innerWidth < 1024) onClose(); }}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Admin Profile Section */}
        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800 bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center border-2 border-slate-600">
                👤
            </div>
            <div>
              <p className="text-sm font-semibold">Rohan Kumar</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;