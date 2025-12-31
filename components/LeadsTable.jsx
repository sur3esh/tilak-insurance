// components/LeadsTable.jsx
"use client"; // Agar App Router use kar rahe hain to yeh zaroori hai
import React from 'react';
import { Phone, Mail, Edit, Trash } from 'lucide-react';

// Status ke hisaab se badge ka rang set karne wala function
const getStatusBadge = (status) => {
  const styles = {
    New: "bg-blue-100 text-blue-700 border-blue-200",
    Contacted: "bg-yellow-100 text-yellow-700 border-yellow-200",
    Converted: "bg-green-100 text-green-700 border-green-200",
    Rejected: "bg-red-100 text-red-700 border-red-200",
  };

  // Agar status match na kare to default "New" style use karega
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.New}`}>
      {status || "New"}
    </span>
  );
};

export default function LeadsTable({ leads }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-100">
      <table className="w-full text-left border-collapse">
        {/* --- Header --- */}
        <thead>
          <tr className="text-gray-500 border-b border-gray-100 text-sm bg-gray-50">
            <th className="p-4 font-medium">ID</th>
            <th className="p-4 font-medium">Customer Name</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 font-medium">Contact Details</th>
            <th className="p-4 font-medium text-right">Actions</th>
          </tr>
        </thead>

        {/* --- Body --- */}
        <tbody>
          {leads.map((lead, index) => (
            <tr key={index} className="hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
              
              {/* ID Column */}
              <td className="p-4 text-gray-400 text-sm font-mono" title={lead.id}>
                {lead.id ? lead.id.substring(0, 8) + "..." : "#UNKNOWN"}
              </td>

              {/* Name & Avatar Column */}
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold shadow-sm">
                    {lead.name ? lead.name.charAt(0).toUpperCase() : "?"}
                  </div>
                  <span className="font-medium text-gray-800">{lead.name}</span>
                </div>
              </td>

              {/* Status Column */}
              <td className="p-4">
                {getStatusBadge(lead.status)}
              </td>

              {/* Contact Column */}
              <td className="p-4">
                <div className="flex flex-col gap-1">
                  <a href={`mailto:${lead.email}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition">
                    <Mail size={14} /> {lead.email}
                  </a>
                  <a href={`tel:${lead.phone}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition">
                    <Phone size={14} /> {lead.phone}
                  </a>
                </div>
              </td>

              {/* Actions Column */}
              <td className="p-4 text-right">
                <div className="flex justify-end gap-2">
                  <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                    <Edit size={18} />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                    <Trash size={18} />
                  </button>
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}