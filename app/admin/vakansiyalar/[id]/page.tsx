"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchAdminVacancy } from "@/lib/api";
import type { Vacancy } from "@/lib/vacancies";
import { VacancyForm } from "@/components/admin/vacancy-form";
import { PageHeader } from "@/components/admin/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditVacancyPage() {
  const params = useParams<{ id: string }>();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAdminVacancy(params.id)
      .then(setVacancy)
      .catch((e) => setError(e instanceof Error ? e.message : "Xatolik"));
  }, [params.id]);

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!vacancy) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72 bg-white/5" />
        <Skeleton className="h-96 rounded-xl bg-white/5" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Vakansiyani tahrirlash"
        description={vacancy.title}
        breadcrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Vakansiyalar", href: "/admin/vakansiyalar" },
          { label: vacancy.title },
        ]}
      />
      <VacancyForm initial={vacancy} />
    </div>
  );
}
