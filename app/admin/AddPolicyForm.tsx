"use client";

import { createPolicy } from "./actions";
import { useRef } from "react";

export default function AddPolicyForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
      <h3 className="text-lg font-bold text-slate-900 mb-4">Add New Policy</h3>
      <form 
        ref={formRef}
        action={async (formData) => {
          await createPolicy(formData);
          formRef.current?.reset();
          alert("Policy Added Successfully!");
        }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <input name="customerName" placeholder="Customer Name" className="border p-2 rounded-lg" required />
        <input name="email" type="email" placeholder="Email" className="border p-2 rounded-lg" required />
        <select name="policyType" className="border p-2 rounded-lg">
          <option value="Life">Life Insurance</option>
          <option value="Term">Term Insurance</option>
          <option value="Health">Health Insurance</option>
        </select>
        <input name="amount" type="number" placeholder="Amount" className="border p-2 rounded-lg" required />
        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 col-span-1 md:col-span-4 transition-colors">
          Save Policy
        </button>
      </form>
    </div>
  );
}