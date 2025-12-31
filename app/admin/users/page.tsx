"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Search, Plus, Pencil, Trash2, UserCircle } from "lucide-react";

type Member = {
  id: number;
  name: string;
  email: string;
};

const STORAGE_KEY = "tilaklife_admin_members_v1";

const DEFAULT_MEMBERS: Member[] = [
  { id: 1, name: "Rajesh Kumar", email: "rajesh@example.com" },
  { id: 2, name: "Priya Sharma", email: "priya@example.com" },
  { id: 3, name: "Amit Patel", email: "amit@example.com" },
];

export default function UsersPage() {
  const [members, setMembers] = useState<Member[]>(DEFAULT_MEMBERS);
  const [query, setQuery] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<{ name: string; email: string }>({ name: "", email: "" });
  const [isMounted, setIsMounted] = useState(false); // Hydration mismatch fix

  // 1. Load Data on Mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMembers(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load members", e);
    }
  }, []);

  // 2. Save Data on Change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    }
  }, [members, isMounted]);

  // 3. Filter Logic
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter((m) => (m.name + " " + m.email).toLowerCase().includes(q));
  }, [members, query]);

  // --- Actions ---

  const startEdit = (m: Member) => {
    setEditId(m.id);
    setForm({ name: m.name, email: m.email });
  };

  const resetForm = () => {
    setEditId(null);
    setForm({ name: "", email: "" });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    if (editId) {
      // Update existing
      setMembers((prev) => prev.map((m) => (m.id === editId ? { ...m, ...form } : m)));
    } else {
      // Add new
      const nextId = members.length ? Math.max(...members.map((m) => m.id)) + 1 : 1;
      setMembers((prev) => [{ id: nextId, ...form }, ...prev]);
    }
    resetForm();
  };

  const removeMember = (id: number) => {
    // 🔒 Safety Check Added
    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      setMembers((prev) => prev.filter((m) => m.id !== id));
      if (editId === id) resetForm();
    }
  };

  // Prevent Hydration Error
  if (!isMounted) return null;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#0A1128]">Leads & Users</h1>
          <p className="mt-2 text-sm text-slate-600">Manage your digital leads and registered members.</p>
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-blue-700 hover:shadow-blue-200 transition-all"
        >
          <Plus size={18} />
          Add New User
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3 items-start">
        
        {/* Left Side: Table List */}
        <div className="lg:col-span-2 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          
          {/* Search Bar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                className="w-full rounded-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                placeholder="Search by name or email..."
              />
            </div>
            <p className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg whitespace-nowrap">
              {filtered.length} Records
            </p>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr className="text-xs font-bold uppercase tracking-widest text-slate-600">
                  <th className="px-6 py-4">User Details</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((m) => (
                  <tr key={m.id} className="bg-white hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <UserCircle size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-[#0A1128]">{m.name}</p>
                            <p className="text-xs text-slate-500">{m.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => startEdit(m)}
                          className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeMember(m.id)}
                          className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-400">
                        <Search size={40} className="mb-3 opacity-20" />
                        <p className="text-sm">No matching records found.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-1 sticky top-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
            <h2 className="text-xl font-serif font-bold text-[#0A1128] mb-1">
                {editId ? "Edit User" : "Add User"}
            </h2>
            <p className="text-sm text-slate-500 mb-6">
                {editId ? "Update existing user details below." : "Enter details to create a new record."}
            </p>

            <form onSubmit={handleSubmit} className="grid gap-5">
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Full Name</label>
                    <input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                    />
                </div>
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Email Address</label>
                    <input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    {editId && (
                        <button
                        type="button"
                        onClick={resetForm}
                        className="flex-1 rounded-xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition"
                        >
                        Cancel
                        </button>
                    )}
                    <button
                    type="submit"
                    className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-3 text-sm font-bold text-white shadow-lg hover:shadow-blue-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                    {editId ? "Update User" : "Save User"}
                    </button>
                </div>
            </form>
            </div>
        </div>
      </div>
    </div>
  );
}