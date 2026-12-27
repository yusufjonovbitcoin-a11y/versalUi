"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getToken } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }
    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-[#09090b] p-6">
        <div className="mx-auto max-w-6xl space-y-6">
          <Skeleton className="h-10 w-64 bg-white/5" />
          <div className="grid gap-4 sm:grid-cols-3">
            <Skeleton className="h-28 rounded-xl bg-white/5" />
            <Skeleton className="h-28 rounded-xl bg-white/5" />
            <Skeleton className="h-28 rounded-xl bg-white/5" />
          </div>
          <Skeleton className="h-64 rounded-xl bg-white/5" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
