// app/buy-policy/page.tsx
"use client";

import { useState } from "react";

export default function BuyPolicyPage() {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    email: "",
    policyType: "",  // Yeh naya field
    goal: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/policy-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Submission failed");

      setSubmitted(true);
    } catch (err) {
      setError("Kuch galat hua. Dobara try karein.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold text-green-600 mb-6">धन्यवाद!</h1>
        <p className="text-2xl mb-4">
          Aapne <strong>{formData.policyType || "policy"}</strong> ke liye quote request ki hai.
        </p>
        <p className="text-lg text-gray-700">
          Humari team jald hi aapko {formData.phone} par call karegi.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-4">Get a Quick Quote</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">
        Apni pasand ki policy select karein aur details bharein – hum 24 ghante mein contact karenge!
      </p>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6 text-center">{error}</div>}

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
        {/* Policy Type Dropdown - Sabse important! */}
        <div className="md:col-span-2">
          <label className="block text-lg font-semibold mb-3">Kaunsi Policy Chahiye?</label>
          <select
            required
            value={formData.policyType}
            onChange={(e) => setFormData({ ...formData, policyType: e.target.value })}
            className="w-full p-4 text-lg border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:outline-none"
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
        </div>

        <input type="text" placeholder="Full Name" required value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          className="p-4 border-2 border-gray-300 rounded-xl text-lg" />

        <input type="tel" placeholder="Phone Number" required value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="p-4 border-2 border-gray-300 rounded-xl text-lg" />

        <input type="email" placeholder="Email" required value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="md:col-span-2 p-4 border-2 border-gray-300 rounded-xl text-lg" />

        <textarea placeholder="Aapka goal bataiye (family protection, savings, retirement, child plan etc.)"
          rows={4} value={formData.goal}
          onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
          className="md:col-span-2 p-4 border-2 border-gray-300 rounded-xl text-lg" />

        <button type="submit" disabled={loading}
          className="md:col-span-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-xl text-xl shadow-lg disabled:opacity-70">
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}