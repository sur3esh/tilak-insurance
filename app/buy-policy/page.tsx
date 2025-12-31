// app/buy-policy/page.tsx
"use client";

import { useState } from "react";
import PageShell from "@/components/PageShell";

export default function BuyPolicyPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    policyType: "",
    goal: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Full Name is required";

    if (!formData.phone.trim()) newErrors.phone = "Phone Number is required";
    else if (formData.phone.replace(/\D/g, "").length !== 10)
      newErrors.phone = "Phone must be exactly 10 digits";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email";

    if (!formData.policyType) newErrors.policyType = "Please select a policy type";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const res = await fetch("/api/policy-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Submission failed");

      setSubmitted(true);
    } catch (err) {
      setErrors({ submit: "Submission failed. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <PageShell
        title="Buy Policy Online"
        subtitle="A clean, classic purchase flow—share a few details and we will guide the best plan fit."
      >
        <div className="max-w-3xl">
          <div className="rounded-[2rem] bg-slate-50 border border-slate-100 p-10 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0A1128] mb-8">
              धन्यवाद!
            </h2>
            <p className="text-xl text-[#0A1128] mb-4">
              Aapne <strong>{formData.policyType}</strong> policy ke liye quote request ki hai.
            </p>
            <p className="text-lg text-[#0A1128]/80">
              Humari team jald hi aapko <strong>{formData.phone}</strong> par call karegi.
            </p>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      title="Buy Policy Online"
      subtitle="A clean, classic purchase flow—share a few details and we will guide the best plan fit."
    >
      <div className="max-w-3xl">
        <div className="rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0A1128]">
            Get a Quick Quote
          </h2>
          <p className="mt-4 text-[#0A1128] leading-relaxed font-medium">
            This is a starter form page. Connect it to your backend/payment later. For now, it gives users a clear
            next-step from the navigation.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 grid gap-6">
            {/* Policy Type Dropdown */}
            <div>
              <label className="block text-lg font-medium text-[#0A1128] mb-2">
                Kaunsi Policy Chahiye?
              </label>
              <select
                value={formData.policyType}
                onChange={(e) => setFormData({ ...formData, policyType: e.target.value })}
                className={`w-full rounded-2xl border ${errors.policyType ? "border-red-500" : "border-slate-200"} bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-[#0A1128] placeholder:text-[#0A1128]/70`}
              >
                <option value="">-- Select Policy Type --</option>
                <option value="Health Insurance">Health Insurance (स्वास्थ्य बीमा)</option>
                <option value="Term Life Insurance">Term Life Insurance (टर्म इंश्योरेंस)</option>
                <option value="Whole Life Insurance">Whole Life / Endowment</option>
                <option value="Car Insurance">Car Insurance (कार बीमा)</option>
                <option value="Child Education Plan">Child Education Plan (बच्चों की पढ़ाई)</option>
                <option value="Retirement Plan">Retirement / Pension Plan</option>
                <option value="ULIP">ULIP (यूनिट लिंक्ड प्लान)</option>
                <option value="Money Back Plan">Money Back Plan</option>
                <option value="Travel Insurance">Travel Insurance</option>
              </select>
              {errors.policyType && <p className="text-red-600 text-sm mt-1">{errors.policyType}</p>}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <input
                  className={`w-full rounded-2xl border ${errors.name ? "border-red-500" : "border-slate-200"} bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-[#0A1128] placeholder:text-[#0A1128]/70`}
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <input
                  className={`w-full rounded-2xl border ${errors.phone ? "border-red-500" : "border-slate-200"} bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-[#0A1128] placeholder:text-[#0A1128]/70`}
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                />
                {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <input
                className={`w-full rounded-2xl border ${errors.email ? "border-red-500" : "border-slate-200"} bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-[#0A1128] placeholder:text-[#0A1128]/70`}
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
            </div>

            <textarea
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 min-h-[140px] text-[#0A1128] placeholder:text-[#0A1128]/70"
              placeholder="Tell us your goal (family protection, savings, retirement, child plan, etc.)"
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            />

            {errors.submit && <p className="text-red-600 text-center font-bold">{errors.submit}</p>}

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] px-10 py-4 font-bold shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-70 disabled:scale-100 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}