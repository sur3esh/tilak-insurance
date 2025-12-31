"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Plus, Search, Pencil, Trash2, ShieldAlert } from "lucide-react";

type PolicyStatus = "Active" | "Draft" | "Archived";

type Policy = {
  id: number;
  name: string;
  type: string;
  status: PolicyStatus;
};

const DEFAULT_POLICIES: Policy[] = [
  { id: 1, name: "Elite Term Protect", type: "Term Insurance", status: "Active" },
  { id: 2, name: "Legacy Whole Life", type: "Whole Life", status: "Active" },
  { id: 3, name: "Classic Endowment", type: "Endowment", status: "Draft" },
  { id: 4, name: "Retire Pension Plus", type: "Pension", status: "Archived" },
];

const STORAGE_KEY = "tilaklife_admin_policies_v1";

export default function PoliciesPage() {
  // Hydration mismatch avoid karne ke liye initial render me default dikhayenge
  const [policies, setPolicies] = useState<Policy[]>(DEFAULT_POLICIES);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [form, setForm] = useState<{ name: string; type: string; status: PolicyStatus }>({
    name: "",
    type: "",
    status: "Draft",
  });

  // 1. Load from LocalStorage (Client Side Only)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setPolicies(parsed);
      }
    } catch (error) {
      console.error("Failed to load policies", error);
    }
  }, []);

  // 2. Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(policies));
    } catch (error) {
      console.error("Failed to save policies", error);
    }
  }, [policies]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return policies;
    return policies.filter((p) => 
      (p.name + " " + p.type + " " + p.status).toLowerCase().includes(q)
    );
  }, [policies, query]);

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: "", type: "", status: "Draft" });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.type.trim()) return;

    if (editingId) {
      // Update Mode
      setPolicies((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)));
    } else {
      // Create Mode (FIXED ID LOGIC)
      const nextId = policies.length > 0 
        ? Math.max(...policies.map((p) => p.id)) + 1 
        : 1; 
      setPolicies((prev) => [{ id: nextId, ...form }, ...prev]);
    }
    resetForm();
  };

  const startEdit = (p: Policy) => {
    setEditingId(p.id);
    setForm({ name: p.name, type: p.type, status: p.status });
  };

  const removePolicy = (id: number) => {
    if(confirm("Are you sure you want to delete this policy?")) {
      setPolicies((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) resetForm();
    }
  };

  const badge = (status: PolicyStatus) => {
    if (status === "Active") return "bg-emerald-100 text-emerald-700 border-emerald-200";
    if (status === "Draft") return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">Policy Management</h1>
          <p className="mt-2 text-sm text-slate-600">Create, edit and manage insurance products.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setForm((f) => ({ ...f, status: "Draft" }));
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-700 transition-all active:scale-95"
        >
          <Plus size={18} />
          Add New Policy
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        
        {/* LEFT COLUMN: LIST */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Search Bar */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
             <div className="flex w-full items-center gap-2 px-4">
                <Search size={20} className="text-slate-400" />
                <input
                  value={query}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
                  placeholder="Search by name, type or status..."
                />
             </div>
             <div className="hidden sm:block px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider border-l border-slate-100">
                {filtered.length} Items
             </div>
          </div>

          {/* Table Container */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  <th className="px-6 py-4">Policy Name</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="group hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                         <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg">
                            {p.name.charAt(0)}
                         </div>
                         <div>
                            <p className="font-semibold text-[#0A1128]">{p.name}</p>
                            <p className="text-xs text-slate-400 font-mono">ID: #{p.id}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{p.type}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-bold border ${badge(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => startEdit(p)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={() => removePolicy(p.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3 text-slate-400">
                        <div className="p-4 bg-slate-50 rounded-full">
                           <ShieldAlert size={32} />
                        </div>
                        <p className="text-sm">No policies found matching your search.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT COLUMN: FORM */}
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sticky top-6">
          <div className="mb-6 flex items-center justify-between">
             <div>
                <h2 className="text-lg font-bold text-[#0A1128]">{editingId ? "Edit Policy" : "Create New Policy"}</h2>
                <p className="text-xs text-slate-500">Fill details to update catalogue</p>
             </div>
             {editingId && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-bold">
                    Editing #{editingId}
                </span>
             )}
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Policy Name</label>
                <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all"
                placeholder="e.g. Jeevan Anand"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
            </div>
            
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Policy Type</label>
                <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all"
                placeholder="e.g. Term / Endowment"
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Status</label>
                <div className="relative">
                    <select
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer"
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as PolicyStatus }))}
                    >
                    <option value="Active">Active (Visible)</option>
                    <option value="Draft">Draft (Hidden)</option>
                    <option value="Archived">Archived</option>
                    </select>
                </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
                <button
                type="submit"
                className="w-full rounded-xl bg-[#0A1128] py-3.5 text-sm font-bold text-white shadow-lg hover:bg-blue-900 active:scale-95 transition-all"
                >
                {editingId ? "Update Policy" : "Create Policy"}
                </button>

                {editingId && (
                <button
                    type="button"
                    onClick={resetForm}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 active:scale-95 transition-all"
                >
                    Cancel Editing
                </button>
                )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}