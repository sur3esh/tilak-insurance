"use client";

import AdminShell from "@/components/admin/AdminShell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Humne yahan se Auth Check (useEffect, router, useState) sab hata diya hai.
  // Ab ye seedha AdminShell aur apka Dashboard dikhayega.
  
  return <AdminShell>{children}</AdminShell>;
}