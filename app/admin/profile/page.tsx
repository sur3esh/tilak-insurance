"use client";

import { useState, useEffect, useRef } from "react";
import { 
  User, Camera, Save, X, Loader2, CheckCircle, ShieldCheck, Mail 
} from "lucide-react";
import { supabase } from "@/lib/supabase"; // ✅ Supabase Connection

export default function AdminProfile() {
  // --- States ---
  const [admin, setAdmin] = useState({
    id: "",
    name: "",
    role: "Super Admin",
    email: "",
    avatar: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState({ ...admin });
  const [loading, setLoading] = useState(false); // Save loading
  const [pageLoading, setPageLoading] = useState(true); // Initial fetch loading
  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- 1. Fetch Admin Data on Load ---
  useEffect(() => {
    const fetchUser = async () => {
      try {
        // 1. Get Current Logged In User
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          // 2. Check if extra details exist in a custom table (Optional)
          // For now, getting data from Auth Metadata
          setAdmin({
            id: user.id,
            name: user.user_metadata?.full_name || "Admin User",
            email: user.email || "",
            role: "Super Admin",
            avatar: user.user_metadata?.avatar_url || "",
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setPageLoading(false);
      }
    };

    fetchUser();
  }, []);

  // --- Handlers ---

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempData({ ...tempData, [e.target.name]: e.target.value });
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => e.target.select();

  // --- 2. Image Upload Logic ---
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${admin.id}-${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    setUploading(true);
    
    // Local Preview immediately
    const previewUrl = URL.createObjectURL(file);
    setTempData({ ...tempData, avatar: previewUrl });

    try {
      // Upload to Supabase Storage ('avatars' bucket)
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get Public URL
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      
      // Update tempData with real URL
      setTempData((prev) => ({ ...prev, avatar: data.publicUrl }));

    } catch (error) {
      console.error("Upload Error:", error);
      alert("Error uploading image. Make sure 'avatars' bucket exists in Supabase.");
    } finally {
      setUploading(false);
    }
  };

  // --- 3. Save Changes ---
  const handleSave = async () => {
    setLoading(true);

    try {
      // 1. Update Supabase Auth Metadata (Name & Avatar)
      const { error } = await supabase.auth.updateUser({
        data: { 
            full_name: tempData.name,
            avatar_url: tempData.avatar 
        }
      });

      if (error) throw error;

      // 2. Update Local State
      setAdmin(tempData);
      
      // 3. UI Feedback
      setIsEditing(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

    } catch (error) {
      console.error("Update Error:", error);
      alert("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" size={40} /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      
      {/* Success Toast */}
      {success && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 z-50 animate-bounce">
          <CheckCircle size={20} />
          Profile Updated Successfully!
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Admin Profile</h1>
        <p className="text-gray-500">Manage your super admin identity.</p>
      </div>

      {/* --- Main Profile Card --- */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Cover Background */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-800"></div>

        <div className="px-8 pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end -mt-12 gap-6">
            
            {/* Admin Image (Display) */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center overflow-hidden shadow-md">
                {admin.avatar ? (
                  <img src={admin.avatar} alt="Admin" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl font-bold text-gray-400">{admin.name.charAt(0)}</span>
                )}
              </div>
              <div className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white" title="Online"></div>
            </div>

            {/* Admin Details */}
            <div className="flex-1 mb-2">
              <h2 className="text-2xl font-bold text-gray-900">{admin.name}</h2>
              <div className="flex items-center gap-2 text-gray-500 text-sm font-medium mt-1">
                <ShieldCheck size={16} className="text-blue-600" />
                {admin.role}
              </div>
              <p className="text-gray-400 text-sm flex items-center gap-1 mt-1">
                 <Mail size={14}/> {admin.email}
              </p>
            </div>

            {/* Edit Button */}
            <button 
              onClick={() => {
                setTempData(admin);
                setIsEditing(true);
              }}
              className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition shadow-lg active:scale-95 mb-2"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* --- EDIT MODAL (Popup) --- */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-lg text-gray-800">Update Profile</h3>
              <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-red-500 transition">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              
              {/* Image Upload */}
              <div className="flex justify-center">
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    {tempData.avatar ? (
                      <img src={tempData.avatar} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="text-gray-400" size={30} />
                    )}
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-white text-xs font-medium">
                     {uploading ? "Uploading..." : "Change"}
                  </div>
                  <input type="file" ref={fileInputRef} onChange={handleImageChange} hidden accept="image/*" />
                </div>
              </div>

              {/* Input Fields */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Display Name</label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      name="name"
                      value={tempData.name}
                      onChange={handleChange}
                      onFocus={handleFocus}
                      className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">Email (Read Only)</label>
                  <div className="relative mt-1">
                     <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input 
                        type="email" 
                        value={tempData.email}
                        disabled
                        className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed for security reasons.</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3 border-t">
              <button 
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg font-medium transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={loading || uploading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}