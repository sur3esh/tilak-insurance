"use client";

import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, Users, Plus, RefreshCw, Trash2, 
  Search, AlertCircle, Phone, Mail, User, CheckCircle 
} from 'lucide-react';
import { supabase } from "@/lib/supabase"; 

// --- Types ---
type PolicyRequest = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  created_at?: string;
};

// --- Stat Card Component (Chota Card Design) ---
const StatCard = ({ label, value, icon, colorClass }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-transform hover:scale-[1.02]">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${colorClass}`}>
        {icon}
      </div>
    </div>
    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{label}</p>
    <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
  </div>
);

// --- MAIN ADMIN PAGE COMPONENT ---
export default function AdminPage() {
  // --- States (Data Sambhalne ke liye) ---
  const [requests, setRequests] = useState<PolicyRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  // 1. DATA FETCHING (Supabase se data lana)
  const fetchData = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('policy_requests')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error("Error fetching data:", error);
    } else {
      setRequests(data || []);
    }
    setLoading(false);
  };

  // Page khulte hi data lao
  useEffect(() => {
    fetchData();
  }, []);

  // 2. ADD NEW LEAD (Form Submit)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const { error } = await supabase.from('policy_requests').insert([formData]);
    
    if (!error) {
      setFormData({ name: "", email: "", phone: "" }); // Form clear karo
      setShowForm(false); // Form band karo
      fetchData(); // List update karo
    } else {
      alert("Error saving data!");
    }
  };

  // 3. DELETE LEAD
  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this record permanently?")) {
      await supabase.from('policy_requests').delete().eq('id', id);
      // UI se hatane ke liye list filter karo (taaki refresh na karna pade)
      setRequests(prev => prev.filter(r => r.id !== id));
    }
  };

  // Stats Calculations
  const totalLeads = requests.length;
  const recentLeads = requests.slice(0, 5).length; 

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10 p-6 bg-slate-50 min-h-screen">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#0A1128]">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back! Here is your latest data.</p>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="text-sm bg-green-50 text-green-700 px-4 py-2 rounded-lg font-medium flex items-center gap-2 border border-green-100 shadow-sm">
             <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></div>
             Live Database
           </div>
           <button 
             onClick={fetchData} 
             className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 text-slate-600 transition shadow-sm"
             title="Refresh Data"
           >
             <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
           </button>
        </div>
      </div>

      {/* --- 1. STATS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          label="Total Policy Leads" 
          value={totalLeads} 
          colorClass="bg-blue-50 text-blue-600"
          icon={<Users size={24} />}
        />
        <StatCard 
          label="Recent Activity" 
          value={`+${recentLeads}`} 
          colorClass="bg-purple-50 text-purple-600"
          icon={<TrendingUp size={24} />}
        />
        <StatCard 
          label="Pending Actions" 
          value="0" 
          colorClass="bg-amber-50 text-amber-600"
          icon={<AlertCircle size={24} />}
        />
      </div>

      {/* --- 2. ADD FORM (Collapsible) --- */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">Quick Actions</h3>
            <button 
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl transition shadow-md hover:shadow-lg"
            >
                {showForm ? "Cancel" : <><Plus size={18} /> Add New Lead</>}
            </button>
        </div>

        {showForm && (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4 animate-in slide-in-from-top-2 pt-2">
                <div className="relative group">
                    <User className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-blue-500 transition" size={18} />
                    <input 
                        placeholder="Customer Name" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full p-3 pl-10 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition bg-slate-50 focus:bg-white"
                        required
                    />
                </div>
                <div className="relative group">
                    <Mail className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-blue-500 transition" size={18} />
                    <input 
                        placeholder="Email Address" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full p-3 pl-10 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition bg-slate-50 focus:bg-white"
                        required
                    />
                </div>
                <div className="flex gap-2">
                    <div className="relative flex-1 group">
                        <Phone className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-blue-500 transition" size={18} />
                        <input 
                            placeholder="Phone Number" 
                            value={formData.phone}
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                            className="w-full p-3 pl-10 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition bg-slate-50 focus:bg-white"
                        />
                    </div>
                    <button type="submit" className="bg-slate-900 text-white px-6 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg flex items-center gap-2">
                        <CheckCircle size={18} /> Save
                    </button>
                </div>
            </form>
        )}
      </div>

      {/* --- 3. DATA TABLE --- */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h3 className="font-bold text-lg text-slate-800">Recent Policy Requests</h3>
                <p className="text-sm text-slate-500">Real-time list of all leads generated from the website.</p>
            </div>
            
            {/* Search Bar (Visual) */}
            <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search records..." 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                />
            </div>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                    <tr>
                        <th className="px-6 py-4">Customer Name</th>
                        <th className="px-6 py-4">Contact Info</th>
                        <th className="px-6 py-4">Date Added</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {loading ? (
                        <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500 animate-pulse">Loading data from Supabase...</td></tr>
                    ) : requests.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="px-6 py-12 text-center flex flex-col items-center justify-center text-slate-500">
                                <div className="bg-slate-100 p-4 rounded-full mb-3">
                                    <Search size={32} className="text-slate-400" />
                                </div>
                                <p>No records found.</p>
                                <button onClick={() => setShowForm(true)} className="text-blue-600 font-bold hover:underline mt-1">Add your first lead</button>
                            </td>
                        </tr>
                    ) : (
                        requests.map((req) => (
                            <tr key={req.id} className="hover:bg-blue-50/40 transition group">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-slate-800">{req.name}</div>
                                    <div className="text-xs text-slate-400">ID: #{req.id}</div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <div className="flex items-center gap-2 text-slate-700">
                                        <Mail size={14} className="text-slate-400" /> {req.email}
                                    </div>
                                    {req.phone && (
                                        <div className="flex items-center gap-2 text-slate-500 mt-1">
                                            <Phone size={14} className="text-slate-400" /> {req.phone}
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                                    {req.created_at ? new Date(req.created_at).toLocaleDateString() : "-"}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                        onClick={() => handleDelete(req.id)}
                                        className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition"
                                        title="Delete Record"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
        {/* Footer */}
        {requests.length > 0 && (
            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-xs text-slate-500 flex justify-between font-medium">
                <span>Showing {requests.length} records</span>
                <span>Page 1 of 1</span>
            </div>
        )}
      </div>

    </div>
  );
}