"use client";

import { useMemo, useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { Users, FileText, TrendingUp, Plus, Pencil, Trash2, RefreshCw, Phone } from "lucide-react";
import { supabase } from "@/lib/supabase"; // Apni supabase file import ki

// Types define kiye database ke hisab se
type PolicyRequest = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  created_at?: string;
};

type AuthUser = {
  id: string;
  email: string;
  created_at: string;
};

export default function AdminDashboard() {
  const [requests, setRequests] = useState<PolicyRequest[]>([]);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [editId, setEditId] = useState<number | null>(null);

  // --- 1. DATA FETCHING FUNCTION ---
  const fetchData = async () => {
    setLoading(true);
    
    // Table 1: Policy Requests
    const { data: reqData } = await supabase
      .from('policy_requests')
      .select('*')
      .order('id', { ascending: false });

    // Table 2: Registered Users
    const { data: userData } = await supabase
      .from('User') // Table name check karlena 'User' ya 'users'
      .select('*');

    if (reqData) setRequests(reqData);
    if (userData) setUsers(userData);
    
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- 2. FORM HANDLING (CRUD) ---
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (editId) {
      // UPDATE Logic
      await supabase
        .from('policy_requests')
        .update({ name: formData.name, email: formData.email, phone: formData.phone })
        .eq('id', editId);
      
      setEditId(null);
    } else {
      // INSERT Logic
      await supabase
        .from('policy_requests')
        .insert([{ name: formData.name, email: formData.email, phone: formData.phone }]);
    }

    // Reset & Refresh
    setFormData({ name: "", email: "", phone: "" });
    fetchData();
  };

  const handleDelete = async (id: number) => {
    if(!confirm("Are you sure you want to delete this?")) return;
    
    await supabase.from('policy_requests').delete().eq('id', id);
    setRequests(prev => prev.filter(m => m.id !== id));
  };

  const handleEdit = (item: PolicyRequest) => {
    setFormData({ name: item.name, email: item.email, phone: item.phone || "" });
    setEditId(item.id);
  };

  // --- 3. STATS CALCULATION ---
  const stats = useMemo(() => {
    return {
      totalRequests: requests.length,
      totalUsers: users.length,
      combinedData: requests.length + users.length,
      conversion: users.length > 0 ? Math.round((users.length / (requests.length || 1)) * 100) + "%" : "0%",
    };
  }, [requests.length, users.length]);

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">Admin Dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">Overview of Policy Requests & Registered Users.</p>
        </div>
        <div className="flex gap-3">
            <button 
            onClick={fetchData}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
            >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
            </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Card 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">Policy Leads</p>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <FileText size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A1128]">{stats.totalRequests}</p>
          <p className="mt-1 text-xs text-slate-500">From Policy Requests</p>
        </div>

        {/* Card 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">Registered Users</p>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Users size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A1128]">{stats.totalUsers}</p>
          <p className="mt-1 text-xs text-slate-500">Signed up via Auth</p>
        </div>

        {/* Card 3 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">Total Database</p>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-amber-800">
              <Users size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A1128]">{stats.combinedData}</p>
          <p className="mt-1 text-xs text-slate-500">All Records</p>
        </div>

        {/* Card 4 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">Ratio</p>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-slate-700">
              <TrendingUp size={18} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A1128]">{stats.conversion}</p>
          <p className="mt-1 text-xs text-slate-500">Users vs Leads</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* --- MAIN TABLE: POLICY REQUESTS --- */}
        <div className="lg:col-span-2 space-y-8">
            {/* Table 1: Requests */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
                <div>
                <h2 className="text-xl font-serif font-bold text-[#0A1128]">Policy Requests</h2>
                <p className="mt-1 text-sm text-slate-600">Leads from 'policy_requests' table</p>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-left">
                <thead className="bg-slate-50">
                    <tr className="text-xs font-bold uppercase tracking-widest text-slate-600">
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Phone / Email</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                    {requests.slice(0, 8).map((req) => (
                    <tr key={req.id} className="bg-white hover:bg-slate-50">
                        <td className="px-5 py-4">
                        <p className="font-semibold text-[#0A1128]">{req.name}</p>
                        <p className="text-xs text-slate-500">ID: {req.id}</p>
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-600">
                            <div className="flex flex-col">
                                <span>{req.email}</span>
                                <span className="text-xs text-slate-400">{req.phone}</span>
                            </div>
                        </td>
                        <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                            <button onClick={() => handleEdit(req)} className="p-2 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"><Pencil size={14} /></button>
                            <button onClick={() => handleDelete(req.id)} className="p-2 rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50"><Trash2 size={14} /></button>
                        </div>
                        </td>
                    </tr>
                    ))}
                    {requests.length === 0 && (
                        <tr><td colSpan={3} className="p-6 text-center text-slate-500">No requests found</td></tr>
                    )}
                </tbody>
                </table>
            </div>
            </div>

            {/* Table 2: Registered Users (Read Only) */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-serif font-bold text-[#0A1128]">Registered Users</h2>
                        <p className="mt-1 text-sm text-slate-600">Users from Supabase Auth ('User' table)</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">Read Only</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                    <table className="w-full text-left">
                    <thead className="bg-slate-50">
                        <tr className="text-xs font-bold uppercase tracking-widest text-slate-600">
                        <th className="px-5 py-3">Email</th>
                        <th className="px-5 py-3 text-right">Joined Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {users.slice(0, 5).map((u) => (
                        <tr key={u.id} className="bg-white">
                            <td className="px-5 py-3 font-medium text-slate-800">{u.email}</td>
                            <td className="px-5 py-3 text-right text-xs text-slate-500">
                                {u.created_at ? new Date(u.created_at).toLocaleDateString() : '-'}
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    </table>
                </div>
            </div>
        </div>

        {/* --- ADD / EDIT FORM --- */}
        <div className="lg:col-span-1 h-fit rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sticky top-24">
          <h2 className="text-xl font-serif font-bold text-[#0A1128]">{editId ? "Update Lead" : "Add New Lead"}</h2>
          <p className="mt-1 text-sm text-slate-600">Add to 'policy_requests' table</p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <input
              type="text" name="name" placeholder="Name"
              value={formData.name} onChange={handleChange} required
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="email" name="email" placeholder="Email"
              value={formData.email} onChange={handleChange} required
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
            <div className="relative">
                <input
                type="text" name="phone" placeholder="Phone Number"
                value={formData.phone} onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-5 py-4 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                />
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
            </div>

            <button
              type="submit"
              className="rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 px-6 py-4 text-sm font-extrabold text-[#0A1128] shadow-xl hover:scale-[1.02] active:scale-[0.99] transition"
            >
              {editId ? "Update Lead" : "Add Lead"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={() => { setEditId(null); setFormData({ name: "", email: "", phone: "" }); }}
                className="rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}