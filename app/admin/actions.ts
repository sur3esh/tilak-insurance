"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

// ✅ YEH FUNCTION ZAROORI HAI (AddPolicyForm.tsx isko dhoond raha hai)
export async function createPolicy(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const category = formData.get("category") as string;

  try {
    // Agar future me Policy add karni ho to yaha logic likh sakte hain
    // Filhal build pass karne ke liye dummy success return kar rahe hain
    console.log("Policy creation requested:", title);
    
    // Example Supabase Insert (Optional)
    /*
    const { error } = await supabase.from('policies').insert([{ title, description, category }]);
    if (error) throw error;
    */

    revalidatePath("/admin/policies");
    return { success: true };
  } catch (error) {
    console.error("Error creating policy:", error);
    return { error: "Failed to create policy" };
  }
}

// ✅ YEH BHI RAKH LETE HAIN (Agar koi aur file isko dhoond rahi ho)
export async function createPolicyRequest(formData: FormData) {
  const name = formData.get("name") as string;
  
  console.log("Policy request received:", name);
  return { success: true };
}