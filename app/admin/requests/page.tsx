"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Search, RefreshCw, Eye, Trash2, Loader2 } from "lucide-react";

// ✅ Type Definition (Supabase Column names ke hisaab se)
type PolicyRequest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  policy_type: string; // DB me ye naam hai
  created_at: string;  // DB me ye naam hai
  status: string;
};

export default function PolicyRequestsPage() {
  const [requests, setRequests] = useState<PolicyRequest[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Database se Data Fetching (Supabase Logic)
  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("policy_requests") // ✅ Sahi table name
      .select("*")
      .order("id", { ascending: false }); // Newest first

    if (error) {
      console.error("Error fetching requests:", error);
    } else {
      setRequests(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="p-6 text-gray-800 min-h-screen bg-slate-50"> {/* 👈 MAIN FIX: Text color dark gray */}
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Policy Quote Requests</h1>
          <p className="text-sm text-gray-500">Real-time database records from customers.</p>
        </div>
        
        {/* Search & Actions (Visual Only) */}
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search requests..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-gray-900"
            />
          </div>
          <button onClick={fetchRequests} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 bg-white text-gray-600 transition-colors">
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        
        {requests.length === 0 ? (
          <div className="p-10 text-center flex flex-col items-center justify-center text-gray-500">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Search className="text-gray-400" size={32} />
             </div>
             <p className="text-lg font-medium text-gray-900">No requests found</p>
             <p className="text-sm">New policy requests will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {/* Table Head */}
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Policy Type</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{req.name}</td>
                    <td className="px-6 py-4 text-gray-600 font-mono text-sm">{req.phone}</td>
                    <td className="px-6 py-4 text-blue-600 text-sm hover:underline cursor-pointer">{req.email}</td>
                    
                    {/* Policy Type Badge */}
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        req.policy_type?.includes("Health") 
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-blue-100 text-blue-700 border-blue-200"
                      }`}>
                        {req.policy_type || "General"}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4">
                         <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-bold border border-yellow-200">
                             {req.status}
                         </span>
                    </td>

                    <td className="px-6 py-4 text-gray-500 text-xs">
                      {new Date(req.created_at).toLocaleDateString("en-IN", {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </td>
                    
                    {/* Action Buttons */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View Details">
                          <Eye size={18} />
                        </button>
                        <button className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Delete">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Footer / Pagination */}
      {requests.length > 0 && (
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500 px-2">
          <p>Showing latest {requests.length} records</p>
        </div>
      )}

    </div>
  );
}