"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Search, Users, RefreshCw, FileText } from "lucide-react";

// Components Import
import LeadsTable from "@/components/LeadsTable"; 
import UsersTable from "@/components/UsersTable";

// ✅ UPDATE: Type me 'policy_type' add kiya
type PolicyRequest = {
  id: number;
  name: string;
  email: string;
  phone?: string;
  created_at?: string;
  status?: string;
  policy_type?: string; // <--- NEW FIELD
};

type AuthUser = {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at?: string;
};

export default function RecordsPage() {
  const [requests, setRequests] = useState<PolicyRequest[]>([]);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    setLoading(true);
    
    // 1. Fetch Policy Requests from 'policy_requests' table
    const { data: reqData, error } = await supabase
      .from('policy_requests') // ✅ Table name sahi hai
      .select('*')
      .order('id', { ascending: false });

    if (error) console.error("Error fetching leads:", error);

    // 2. Fetch Users
    const { data: userData } = await supabase
      .from('User') // Agar aapka table 'users' (small) hai to change karein
      .select('*');

    if (reqData) setRequests(reqData);
    if (userData) setUsers(userData as any);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Search Logic
  const filteredRequests = requests.filter(r => 
    r.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.policy_type?.toLowerCase().includes(searchTerm.toLowerCase()) // ✅ Search me bhi policy type add kar diya
  );

  // Data Formatting for LeadsTable
  const formattedLeads = filteredRequests.map(req => ({
    ...req,
    id: req.id.toString(),
    status: req.status || 'New',
    policy_type: req.policy_type || 'General Inquiry' // ✅ Agar null ho to default value
  }));

  return (
    <div className="space-y-8 pb-10 animate-in fade-in duration-500">
      
      {/* --- HEADER & SEARCH --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#0A1128]">Data Records</h1>
          <p className="text-sm text-slate-500">Detailed view of all leads and users.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
                type="text" 
                placeholder="Search Name, Email or Policy..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition-all"
            />
            </div>
            <button onClick={fetchData} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 shadow-sm">
                <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            </button>
        </div>
      </div>

      {/* --- TABLE 1: RECENT LEADS --- */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-100 text-blue-600 rounded-md">
                    <FileText size={18} />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-[#0A1128]">Recent Leads</h2>
                </div>
            </div>
            <span className="text-sm font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                {formattedLeads.length} Records
            </span>
         </div>
         
         {/* LeadsTable ko naya formatted data pass kiya jisme policy_type hai */}
         <LeadsTable leads={formattedLeads} />
      </div>


      {/* --- TABLE 2: REGISTERED ACCOUNTS --- */}
      <div className="space-y-4 mt-8 pt-4 border-t border-slate-100">
         <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-md">
                    <Users size={18} />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-[#0A1128]">Registered Accounts</h2>
                </div>
            </div>
            <span className="text-sm font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                {users.length} Users
            </span>
         </div>
         <UsersTable users={users} />
      </div>

    </div>
  );
}