"use client";
import React from 'react';
import { Calendar, User } from 'lucide-react';

// Helper to format dates
const formatDate = (dateString?: string) => {
  if (!dateString) return 'Never';
  return new Date(dateString).toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

type AuthUser = {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at?: string;
};

export default function UsersTable({ users }: { users: AuthUser[] }) {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-100">
      <table className="w-full text-left border-collapse">
        {/* --- Header --- */}
        <thead>
          <tr className="text-gray-500 border-b border-gray-100 text-sm bg-gray-50">
            <th className="p-4 font-medium">User Email</th>
            <th className="p-4 font-medium">Joined Date</th>
            <th className="p-4 font-medium">Last Login</th>
          </tr>
        </thead>

        {/* --- Body --- */}
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
              
              {/* Email & Avatar Column */}
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-bold shadow-sm">
                    {user.email ? user.email.charAt(0).toUpperCase() : <User size={16}/>}
                  </div>
                  <span className="font-medium text-gray-800">{user.email}</span>
                </div>
              </td>

              {/* Joined Date Column */}
              <td className="p-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400" />
                  {formatDate(user.created_at)}
                </div>
              </td>

              {/* Last Login Column */}
              <td className="p-4 text-sm text-gray-600">
                 {formatDate(user.last_sign_in_at)}
              </td>

            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={3} className="p-6 text-center text-gray-500">
                No registered users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}