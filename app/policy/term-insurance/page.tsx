"use client";

import React, { useState } from "react";
import { Shield, CheckCircle, IndianRupee, ArrowRight, Phone, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function PolicyPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill all details!");
      setLoading(false);
      return;
    }

    try {
      // ✅ FIX: Data 'policy_requests' table me jayega aur 'policy_type' bhi save hoga
      const { error } = await supabase
        .from("policy_requests")
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            status: "New",
            policy_type: "Term Insurance", // ✅ YEH LINE ADD KI HAI (Admin ko pata chalega ye Term Plan ke liye hai)
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) throw error;

      setStatus("success");
      setFormData({ name: "", email: "", phone: "" });
      alert("Request sent successfully! Our team will call you shortly.");

    } catch (error) {
      console.error("Error:", error);
      setStatus("error");
      alert("Something went wrong. Please check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* HERO SECTION */}
      <div className="bg-[#0A1128] text-white pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2 space-y-6">
            <span className="bg-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Best Seller
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              Term Insurance <br/> <span className="text-blue-400">Protection Plan</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Secure your family's financial future. Get ₹1 Crore life cover at affordable premiums with tax benefits.
            </p>
            <div className="flex gap-4 pt-4">
              <button onClick={() => document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth'})} className="bg-yellow-500 hover:bg-yellow-400 text-[#0A1128] font-bold py-3 px-8 rounded-full transition-all flex items-center gap-2">
                Get Quote <ArrowRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 w-full">
             <div className="bg-gradient-to-br from-blue-900 to-[#0A1128] p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="space-y-6 relative z-10">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-600 rounded-xl"><Shield className="text-white" size={32}/></div>
                        <div><h3 className="text-xl font-bold">High Life Cover</h3><p className="text-slate-400 text-sm">₹50 Lakh to ₹5 Crore</p></div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-green-600 rounded-xl"><IndianRupee className="text-white" size={32}/></div>
                        <div><h3 className="text-xl font-bold">Affordable</h3><p className="text-slate-400 text-sm">Low monthly premiums</p></div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="max-w-6xl mx-auto py-16 px-6 grid lg:grid-cols-3 gap-12">
        
        <div className="lg:col-span-2 space-y-10">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-2xl font-bold text-[#0A1128] mb-4 font-serif">Plan Details</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                    Term insurance is the purest form of life insurance. It provides financial protection to your family at the most affordable rates.
                </p>
            </div>

            <div>
                <h3 className="text-xl font-bold text-[#0A1128] mb-6">Key Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                    {["High Coverage, Low Cost", "Tax Benefits (80C)", "Critical Illness Rider", "Accidental Death Benefit", "Easy Claims", "Cover till 85 Years"].map((item, index) => (
                        <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                            <span className="text-slate-700 font-medium">{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* --- FORM SECTION --- */}
        <div className="relative" id="quote-form">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 sticky top-24">
                <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-[#0A1128]">Get a Free Quote</h3>
                    <p className="text-sm text-slate-500">Expert assistance within 24 hours</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* Name Input */}
                    <div>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full p-3 rounded-lg border border-slate-200 bg-slate-50 text-black placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium" 
                            placeholder="Full Name" 
                            required
                        />
                    </div>

                    {/* Email Input */}
                    <div>
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-3 rounded-lg border border-slate-200 bg-slate-50 text-black placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium" 
                            placeholder="Email Address" 
                            required
                        />
                    </div>

                    {/* Phone Input */}
                    <div>
                        <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            maxLength={10}
                            className="w-full p-3 rounded-lg border border-slate-200 bg-slate-50 text-black placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium" 
                            placeholder="Mobile Number" 
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-[#0A1128] text-white font-bold py-3.5 rounded-xl hover:bg-blue-900 transition-colors shadow-lg flex justify-center items-center gap-2 disabled:opacity-70"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : "Request Call Back"}
                    </button>

                    {status === 'success' && (
                        <p className="text-center text-xs text-green-600 font-bold bg-green-50 p-2 rounded">
                            ✓ Details Sent to Admin Panel!
                        </p>
                    )}
                </form>

                <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                    <a href="tel:+916262624429" className="flex items-center justify-center gap-2 text-xl font-bold text-blue-600">
                        <Phone size={20} /> +91 62626 24429
                    </a>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}