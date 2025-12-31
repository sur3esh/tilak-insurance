'use client';

import PageShell from "@/components/PageShell";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // 🟢 यहाँ अपना actual login logic डालो (Supabase, Firebase, custom API etc.)
    // Example: simple demo check
    if (email === "admin@tilaklife.com" && password === "admin123") {
      // Admin login → admin dashboard
      localStorage.setItem("isAdmin", "true");
      router.push("/admin");
    } else if (email && password) {
      // Normal user login
      localStorage.setItem("isLoggedIn", "true");
      router.push("/dashboard"); // या home
    } else {
      setError("Invalid credentials");
    }

    setLoading(false);
  };

  return (
    <PageShell
      title="Login"
      subtitle="Secure access to your account—classic, minimal, and fast."
      ctaLabel="Create Account"
      ctaHref="/register"
    >
      <div className="max-w-xl">
        <div className="rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl font-serif font-bold text-[#0A1128]">Welcome Back</h2>
          
          <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="email"
                className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 transition"
                placeholder="you@example.com"
                name="email"
                type="email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                id="password"
                className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 transition"
                placeholder="••••••••"
                name="password"
                type="password"
                required
              />
            </div>

            {error && <p className="text-red-600 text-sm font-medium">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-blue-600 text-white px-10 py-4 font-bold shadow hover:bg-blue-700 disabled:opacity-70 transition flex items-center justify-center gap-2"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-slate-500">
            <p>
              New here?{" "}
              <Link href="/register" className="font-bold text-blue-600 hover:text-blue-700">
                Create an account
              </Link>
            </p>
            <Link href="/forgot-password" className="text-blue-600 hover:text-blue-700 font-medium">
              Forgot Password?
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}