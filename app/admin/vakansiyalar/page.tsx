"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MoreHorizontal, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteVacancy, fetchAdminVacancies, resolveImageUrl, toggleVacancyPublished } from "@/lib/api";
import type { Vacancy } from "@/lib/vacancies";
import { PageHeader } from "@/components/admin/page-header";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type Filter = "all" | "published" | "hidden";

export default function AdminVacanciesPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    fetchAdminVacancies()
      .then(setVacancies)
      .catch(() => toast.error("Vakansiyalar yuklanmadi"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return vacancies.filter((v) => {
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q) ||
        v.country.toLowerCase().includes(q);
      const matchesFilter =
        filter === "all" ||
        (filter === "published" && v.published) ||
        (filter === "hidden" && !v.published);
      return matchesQuery && matchesFilter;
    });
  }, [vacancies, query, filter]);

  const handleToggle = async (id: string, published: boolean) => {
    try {
      await toggleVacancyPublished(id, published);
      setVacancies((prev) => prev.map((v) => (v.id === id ? { ...v, published } : v)));
      toast.success(published ? "Vakansiya nashr qilindi" : "Vakansiya yashirildi");
    } catch {
      toast.error("Holat o'zgartirilmadi");
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await deleteVacancy(deleteId);
      setVacancies((prev) => prev.filter((v) => v.id !== deleteId));
      toast.success("Vakansiya o'chirildi");
      setDeleteId(null);
    } catch {
      toast.error("O'chirishda xatolik");
    } finally {
      setDeleting(false);
    }
  };

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "Barchasi" },
    { key: "published", label: "Faol" },
    { key: "hidden", label: "Yashirin" },
  ];

  return (
    <div>
      <PageHeader
        title="Vakansiyalar"
        description="Barcha e'lonlarni boshqaring, qidiring va filtrlang"
        breadcrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Vakansiyalar" },
        ]}
        actions={
          <Button asChild className="bg-emerald-600 hover:bg-emerald-500">
            <Link href="/admin/vakansiyalar/yangi">
              <Plus className="size-4" />
              Yangi vakansiya
            </Link>
          </Button>
        }
      />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <Input
            placeholder="Lavozim, shahar yoki mamlakat..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-white/10 bg-zinc-900/50 pl-10 text-white placeholder:text-zinc-600"
          />
        </div>
        <div className="flex gap-2">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                filter === key
                  ? "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/8 bg-zinc-900/30">
        {loading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-14 rounded-lg bg-white/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-5 py-16 text-center">
            <p className="text-sm text-zinc-400">Vakansiya topilmadi</p>
            {query || filter !== "all" ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
              >
                Filtrlarni tozalash
              </Button>
            ) : (
              <Button asChild size="sm" className="mt-2 bg-emerald-600 hover:bg-emerald-500">
                <Link href="/admin/vakansiyalar/yangi">Vakansiya qo'shish</Link>
              </Button>
            )}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-white/8 hover:bg-transparent">
                <TableHead className="text-zinc-400">Lavozim</TableHead>
                <TableHead className="text-zinc-400">Joy</TableHead>
                <TableHead className="text-zinc-400">Maosh</TableHead>
                <TableHead className="text-zinc-400">Holat</TableHead>
                <TableHead className="text-zinc-400">Ko&apos;rinish</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => (
                <TableRow key={v.id} className="border-white/5 hover:bg-white/[0.02]">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {v.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={resolveImageUrl(v.image)}
                          alt=""
                          className="size-10 rounded-lg object-cover ring-1 ring-white/10"
                        />
                      ) : (
                        <div className="size-10 rounded-lg bg-zinc-800 ring-1 ring-white/10" />
                      )}
                      <div>
                        <p className="font-medium text-white">{v.title}</p>
                        <p className="text-xs text-zinc-500">{v.employmentType}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-zinc-400">
                    {v.city}, {v.country}
                  </TableCell>
                  <TableCell className="text-zinc-300">{v.salary}</TableCell>
                  <TableCell>
                    {v.published ? (
                      <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">Faol</Badge>
                    ) : (
                      <Badge variant="outline" className="border-zinc-600 text-zinc-400">
                        Yashirin
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={v.published ?? true}
                      onCheckedChange={(checked) => void handleToggle(v.id, checked)}
                    />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8 text-zinc-400">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="border-white/10 bg-zinc-900">
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/vakansiyalar/${v.id}`} className="cursor-pointer">
                            <Pencil className="size-4" />
                            Tahrirlash
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-white/10" />
                        <DropdownMenuItem
                          className="cursor-pointer text-red-400 focus:text-red-400"
                          onClick={() => setDeleteId(v.id)}
                        >
                          <Trash2 className="size-4" />
                          O&apos;chirish
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {!loading && filtered.length > 0 ? (
        <p className="mt-3 text-xs text-zinc-500">{filtered.length} ta vakansiya ko&apos;rsatilmoqda</p>
      ) : null}

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent className="border-white/10 bg-zinc-900">
          <AlertDialogHeader>
            <AlertDialogTitle>Vakansiyani o&apos;chirish</AlertDialogTitle>
            <AlertDialogDescription>
              Bu amalni qaytarib bo&apos;lmaydi. Vakansiya saytdan ham butunlay o&apos;chiriladi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/10 bg-transparent">Bekor qilish</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                void confirmDelete();
              }}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-500"
            >
              {deleting ? "O'chirilmoqda..." : "O'chirish"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
