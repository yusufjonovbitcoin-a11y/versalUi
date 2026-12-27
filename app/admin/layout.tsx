"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import { AdminGuard } from "@/components/admin/admin-guard";
import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return (
      <>
        {children}
        <Toaster theme="dark" position="top-right" richColors closeButton />
      </>
    );
  }

  return (
    <AdminGuard>
      <AdminShell>
        <div className="mx-auto max-w-6xl">{children}</div>
      </AdminShell>
      <Toaster theme="dark" position="top-right" richColors closeButton />
    </AdminGuard>
  );
}
