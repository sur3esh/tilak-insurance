"use server"
import { revalidatePath } from "next/cache";


export async function updateSettings(formData: FormData) {
  const name = formData.get("adminName");
  const email = formData.get("adminEmail");

  // Yahan aap Database update logic likh sakte hain
  console.log("Updating Settings to DB:", { name, email });

  // Page ko refresh karein taaki naya data dikhe
  revalidatePath("/admin/settings");
  
  return { success: true, message: "Settings updated successfully!" };
}