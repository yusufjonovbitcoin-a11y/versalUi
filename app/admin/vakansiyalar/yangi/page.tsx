import { VacancyForm } from "@/components/admin/vacancy-form";
import { PageHeader } from "@/components/admin/page-header";

export default function NewVacancyPage() {
  return (
    <div>
      <PageHeader
        title="Yangi vakansiya"
        description="Saytga yangi ish e'lonini qo'shing"
        breadcrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Vakansiyalar", href: "/admin/vakansiyalar" },
          { label: "Yangi" },
        ]}
      />
      <VacancyForm />
    </div>
  );
}
