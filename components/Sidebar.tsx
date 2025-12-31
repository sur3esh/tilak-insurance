"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, Shield, BarChart3, Database, MessageSquare, Settings,
  Camera, X, Lock, Loader2, LogOut
} from "lucide-react";
import { useRouter } from "next/navigation";

// Menu Items
const menu = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Policy Holders", href: "/admin/policy-holders", icon: Users },
  { name: "Insurance Plans", href: "/admin/plans", icon: Shield },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Data Records", href: "/admin/records", icon: Database },
  { name: "Policy Requests", href: "/admin/requests", icon: MessageSquare },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

type SidebarProps = {
  className?: string;
  onNavigate?: () => void;
};

export default function Sidebar({ className, onNavigate }: SidebarProps) {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- STATE VARIABLES ---
  const [showModal, setShowModal] = useState(false); // Popup dikhana hai ya nahi
  const [adminName, setAdminName] = useState("Super Admin");
  const [adminImage, setAdminImage] = useState<string | null>(null);
  
  // Edit ke liye temporary states
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  // --- EFFECTS ---
  useEffect(() => {
    const saved = localStorage.getItem("adminName");
    if (saved) setAdminName(saved);
  }, []);

  // --- HANDLERS ---
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAdminImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = () => {
    setEditName(adminName);
    setEditEmail("admin@tilaklife.com");
    setIsEditing(true);
  };

  const handleSave = () => {
    setAdminName(editName);
    localStorage.setItem("adminName", editName);
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.replace("/admin/login");
  };

  const handleNav = (href: string) => {
    router.push(href);
    onNavigate?.();
  };

  return (
    <>
      <div className={`flex h-full w-64 flex-col bg-white border-r border-slate-200 ${className || ""}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="relative">
              {adminImage ? (
                <img src={adminImage} alt="Admin" className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 flex items-center justify-center text-white font-bold">
                  {adminName.charAt(0)}
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-blue-600 text-white flex items-center justify-center"
              >
                <Camera size={10} />
              </button>
            </div>
            <div>
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="rounded border border-slate-300 px-2 py-1 text-sm"
                  />
                  <button onClick={handleSave} className="text-blue-600 text-sm">Save</button>
                  <button onClick={() => setIsEditing(false)} className="text-slate-500 text-sm">Cancel</button>
                </div>
              ) : (
                <div>
                  <p className="font-semibold text-slate-800">{adminName}</p>
                  <p className="text-xs text-slate-500">Admin</p>
                </div>
              )}
            </div>
          </div>
          <button onClick={handleEdit} className="text-slate-400 hover:text-slate-600">
            <Settings size={16} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {menu.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => handleNav(item.href)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <item.icon size={18} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-200 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Admin Profile</h3>
              <button onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                onClick={handleSave}
                className="w-full rounded-xl bg-blue-600 py-2 text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
