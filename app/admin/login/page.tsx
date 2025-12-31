"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Simple hardcoded credentials (Next.js-only)
    if (form.email === "admin@tilaklife.com" && form.password === "admin123") {
      localStorage.setItem("isAdmin", "true");
      router.replace("/admin/dashboard");
    } else {
      setError("Invalid credentials. Use admin@tilaklife.com / admin123");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-serif font-bold text-[#0A1128]">TilakLife Admin</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in to your admin panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="admin@tilaklife.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 px-6 py-4 text-sm font-extrabold text-[#0A1128] shadow-xl hover:scale-[1.02] active:scale-[0.99] transition"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-500">
          Demo: admin@tilaklife.com / admin123
        </div>
      </div>
    </div>
  );
}