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
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Policy Holders", href: "/admin/clients", icon: Users },
  { name: "Insurance Plans", href: "/admin/policies", icon: Shield }, // Links aapke routes ke hisab se adjust kiye
  { name: "Records", href: "/admin/records", icon: Database },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  
  // ✅ FIX 1: Ref ka type sahi kiya
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- STATE VARIABLES ---
  const [showModal, setShowModal] = useState(false);
  
  // ✅ FIX 2: Type bataya ki ye String bhi ho sakta hai aur Null bhi
  const [adminName, setAdminName] = useState<string>("Super Admin");
  const [adminImage, setAdminImage] = useState<string | null>(null);
  
  // Edit temporary states
  const [tempName, setTempName] = useState("");
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load Data from LocalStorage
  useEffect(() => {
    // Browser check zaroori hai Next.js me
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("adminName");
      const savedImage = localStorage.getItem("adminImage");
      if (savedName) setAdminName(savedName);
      if (savedImage) setAdminImage(savedImage);
    }
  }, []);

  // --- HANDLERS ---
  
  const openEditModal = () => {
    setTempName(adminName);
    setTempImage(adminImage);
    setPassword("");
    setError("");
    setShowModal(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setTempImage(imageUrl);
    }
  };

  const handleSaveChanges = () => {
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (password === "12345") {
        setAdminName(tempName);
        setAdminImage(tempImage);
        
        localStorage.setItem("adminName", tempName);
        if (tempImage) localStorage.setItem("adminImage", tempImage);

        setShowModal(false);
      } else {
        setError("Wrong Password! Try '12345'");
      }
      setLoading(false);
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/login"); // Route sahi kiya
  };

  return (
    <>
      <aside className="sticky top-0 h-screen w-64 shrink-0 bg-[#0B1220] text-white flex flex-col border-r border-white/10 overflow-y-auto">

        {/* 🟢 1. PROFILE SECTION */}
        <div 
          onClick={openEditModal}
          className="px-6 py-6 border-b border-white/10 cursor-pointer hover:bg-white/5 transition-colors group relative"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg overflow-hidden border-2 border-transparent group-hover:border-blue-400 transition-all">
              {adminImage ? (
                <img src={adminImage} alt="Admin" className="w-full h-full object-cover" />
              ) : (
                adminName.charAt(0)
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate group-hover:text-blue-300 transition-colors">
                {adminName}
              </p>
              <p className="text-xs text-white/50 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full inline-block animate-pulse"></span>
                Online
              </p>
            </div>
          </div>
          
           {/* Mobile Close Button (Agar mobile view me ho) */}
           {onClose && (
            <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="absolute top-2 right-2 lg:hidden text-white/50 hover:text-white">
              <X size={16} />
            </button>
          )}
        </div>

        {/* 🟢 2. MENU */}
        <nav className="flex-1 px-3 py-5">
          <ul className="space-y-1">
            {menu.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link 
                    href={item.href} 
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${active ? "bg-white text-[#0B1220] shadow-md" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 🟢 3. LOGOUT */}
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition text-sm"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* --- EDIT MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-2xl w-full max-w-sm shadow-2xl animate-in zoom-in-95 overflow-hidden">
            
            <div className="px-5 py-4 border-b bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-lg text-gray-800">Edit Profile</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-red-500 transition">
                <X size={20}/>
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex justify-center">
                <div 
                  className="relative cursor-pointer group w-24 h-24"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="w-full h-full rounded-full bg-gray-100 border-2 border-dashed border-blue-400 flex items-center justify-center overflow-hidden">
                    {tempImage ? (
                      <img src={tempImage} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                      <Camera className="text-gray-400" size={30} />
                    )}
                  </div>
                  <input type="file" ref={fileInputRef} onChange={handleImageChange} hidden accept="image/*" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Display Name</label>
                <input 
                  type="text" 
                  value={tempName} 
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full mt-1 border-b-2 border-gray-200 py-2 focus:border-blue-600 outline-none font-semibold text-lg transition-colors"
                />
              </div>

              <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                <label className="text-xs font-bold text-red-600 uppercase flex items-center gap-1 mb-2">
                  <Lock size={12}/> Confirm Password
                </label>
                <input 
                  type="password" 
                  placeholder="Enter 12345"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-red-200 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                />
                {error && <p className="text-xs text-red-600 mt-2 font-bold animate-pulse">{error}</p>}
              </div>
            </div>

            <div className="px-5 py-4 bg-gray-50 flex gap-3 justify-end border-t">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition">Cancel</button>
              <button 
                onClick={handleSaveChanges} 
                disabled={loading || !password}
                className="px-5 py-2 text-sm font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2 shadow-lg"
              >
                {loading ? <Loader2 className="animate-spin" size={16}/> : "Save"}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}