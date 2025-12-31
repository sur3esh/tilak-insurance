"use client";

import { useState, useRef, useEffect } from "react";
import { 
  User, Bell, Globe, Save, Moon, Sun, Mail, Smartphone, CheckCircle, Loader2, Camera
} from "lucide-react";
import { supabase } from "@/lib/supabase"; // ✅ Supabase Connected

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  
  // Avatar Ref
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    emailNotif: true,
    smsNotif: false,
    darkMode: false,
    language: "English (US)"
  });

  // --- 1. Load Data from Supabase ---
  useEffect(() => {
    const fetchSettings = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Split Full Name if available
        const fullName = user.user_metadata?.full_name || "";
        const [first, ...rest] = fullName.split(" ");

        setFormData({
            firstName: first || "",
            lastName: rest.join(" ") || "",
            email: user.email || "",
            emailNotif: user.user_metadata?.emailNotif ?? true,
            smsNotif: user.user_metadata?.smsNotif ?? false,
            darkMode: user.user_metadata?.darkMode ?? false,
            language: user.user_metadata?.language || "English (US)"
        });
        setAvatar(user.user_metadata?.avatar_url || null);
      }
    };
    fetchSettings();
  }, []);

  // --- Handlers ---

  // ✅ FIXED: Added Type Definition to prevent Netlify Build Error
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (key: keyof typeof formData) => {
    setFormData(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // --- 2. Image Upload Logic (Real Supabase Storage) ---
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;
    
    const file = event.target.files[0];
    setUploading(true);

    // 1. Local Preview
    const previewUrl = URL.createObjectURL(file);
    setAvatar(previewUrl);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("No user found");

      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // 2. Upload to Supabase
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 3. Get Public URL
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      
      // Update state so handleSave uses the real URL
      setAvatar(data.publicUrl);

    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading image. Check if 'avatars' bucket exists.");
    } finally {
      setUploading(false);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => e.target.select();

  // --- 3. Save Settings to Database ---
  const handleSave = async () => {
    setIsLoading(true);
    setSuccessMessage("");

    try {
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();

      // Update Supabase Auth Metadata
      const { error } = await supabase.auth.updateUser({
        data: {
            full_name: fullName,
            avatar_url: avatar,
            emailNotif: formData.emailNotif,
            smsNotif: formData.smsNotif,
            darkMode: formData.darkMode,
            language: formData.language
        }
      });

      if (error) throw error;

      setSuccessMessage("Settings saved successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);

    } catch (error) {
        console.error("Save error:", error);
        alert("Failed to save settings.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Theme Logic ---
  const themeClasses = formData.darkMode 
    ? "bg-[#0B1220] text-white" 
    : "bg-gray-50 text-gray-900";

  const cardClasses = formData.darkMode
    ? "bg-[#152030] border-gray-700 text-white"
    : "bg-white border-gray-200 text-gray-900";

  const inputClasses = "w-full px-4 py-2 border rounded-lg outline-none transition text-black bg-white focus:ring-2 focus:ring-blue-500"; 

  return (
    <div className={`min-h-screen p-6 transition-colors duration-300 ${themeClasses}`}>
      
      {/* Success Toast */}
      {successMessage && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-top-2 z-50">
          <CheckCircle size={20} />
          {successMessage}
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className={`text-sm ${formData.darkMode ? "text-gray-400" : "text-gray-500"}`}>
          Manage your account settings and preferences.
        </p>
      </div>

      <div className="space-y-8 max-w-5xl mx-auto pb-10">

        {/* 1. Profile Settings */}
        <div className={`rounded-xl shadow-sm border overflow-hidden ${cardClasses}`}>
          <div className={`px-6 py-4 border-b flex items-center gap-3 ${formData.darkMode ? "border-gray-700 bg-[#1a2639]" : "border-gray-100 bg-gray-50"}`}>
            <User className="text-blue-500" size={20} />
            <h2 className="font-semibold">Profile Information</h2>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Avatar Upload Section */}
            <div className="flex items-center gap-6">
              <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                {avatar ? (
                  <img src={avatar} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm" />
                ) : (
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-3xl border-4 border-white shadow-sm">
                    {formData.firstName.charAt(0) || "U"}
                  </div>
                )}
                {/* Camera Overlay */}
                <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="text-white" size={24} />
                </div>
                {/* Hidden File Input */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  hidden 
                />
              </div>
              
              <div>
                <button 
                  onClick={handleAvatarClick}
                  disabled={uploading}
                  className={`text-sm border px-4 py-2 rounded-lg font-medium transition ${formData.darkMode ? "bg-gray-800 border-gray-600 hover:bg-gray-700 text-white" : "bg-white border-gray-300 hover:bg-gray-50 text-gray-700"}`}
                >
                  {uploading ? "Uploading..." : "Change Photo"}
                </button>
                <p className="text-xs text-gray-400 mt-2">JPG, GIF or PNG. Max 1MB.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 opacity-80">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  className={inputClasses} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 opacity-80">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  onFocus={handleFocus} 
                  className={inputClasses} 
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2 opacity-80">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 text-gray-500" size={18} />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    disabled // Email usually cannot be changed easily
                    className={`${inputClasses} pl-10 cursor-not-allowed bg-gray-100 opacity-70`} 
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
               <button 
                 onClick={handleSave}
                 disabled={isLoading || uploading}
                 className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm disabled:opacity-70"
               >
                 {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                 {isLoading ? "Saving..." : "Save Profile"}
               </button>
            </div>
          </div>
        </div>

        {/* 2. Notifications & Dark Mode Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Notifications */}
          <div className={`rounded-xl shadow-sm border ${cardClasses}`}>
            <div className={`px-6 py-4 border-b flex items-center gap-3 ${formData.darkMode ? "border-gray-700 bg-[#1a2639]" : "border-gray-100 bg-gray-50"}`}>
              <Bell className="text-blue-500" size={20} />
              <h2 className="font-semibold">Notifications</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <Mail className="text-gray-400" size={18} />
                   <div>
                     <p className="text-sm font-medium">Email Notifications</p>
                   </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={formData.emailNotif} onChange={() => handleToggle('emailNotif')} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <hr className={formData.darkMode ? "border-gray-700" : "border-gray-100"} />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <Smartphone className="text-gray-400" size={18} />
                   <div>
                     <p className="text-sm font-medium">SMS Alerts</p>
                   </div>
                </div>
                 <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={formData.smsNotif} onChange={() => handleToggle('smsNotif')} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Preferences (Dark Mode Here) */}
          <div className={`rounded-xl shadow-sm border ${cardClasses}`}>
            <div className={`px-6 py-4 border-b flex items-center gap-3 ${formData.darkMode ? "border-gray-700 bg-[#1a2639]" : "border-gray-100 bg-gray-50"}`}>
              <Globe className="text-blue-500" size={20} />
              <h2 className="font-semibold">Appearance</h2>
            </div>
            <div className="p-6 space-y-4">
               {/* Dark Mode Toggle */}
               <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   {formData.darkMode ? <Sun className="text-yellow-400" size={18} /> : <Moon className="text-gray-400" size={18} />}
                   <div>
                     <p className="text-sm font-medium">Dark Mode</p>
                     <p className="text-xs opacity-60">{formData.darkMode ? "On" : "Off"}</p>
                   </div>
                </div>
                 <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.darkMode} 
                    onChange={() => handleToggle('darkMode')} 
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <hr className={formData.darkMode ? "border-gray-700" : "border-gray-100"} />
              
               <div className="flex flex-col gap-2">
                 <label className="text-sm font-medium opacity-80">Language</label>
                 <select 
                   name="language"
                   value={formData.language}
                   onChange={handleChange}
                   className={`w-full px-3 py-2 border rounded-lg text-sm outline-none text-black bg-white focus:ring-2 focus:ring-blue-500`}
                 >
                   <option>English (US)</option>
                   <option>Hindi</option>
                   <option>Spanish</option>
                 </select>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}