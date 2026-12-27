"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, Eye, EyeOff, Plus, TrendingUp } from "lucide-react";
import { fetchAdminVacancies, resolveImageUrl } from "@/lib/api";
import type { Vacancy } from "@/lib/vacancies";
import { PageHeader } from "@/components/admin/page-header";
import { StatCard } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminDashboardPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminVacancies()
      .then(setVacancies)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const published = vacancies.filter((v) => v.published).length;
  const hidden = vacancies.length - published;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Vakansiyalar holati va tezkor amallar"
        actions={
          <Button asChild className="bg-emerald-600 hover:bg-emerald-500">
            <Link href="/admin/vakansiyalar/yangi">
              <Plus className="size-4" />
              Yangi vakansiya
            </Link>
          </Button>
        }
      />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl bg-white/5" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Jami vakansiyalar" value={vacancies.length} icon={Briefcase} accent="blue" />
          <StatCard label="Saytda ko'rinadi" value={published} icon={Eye} accent="emerald" hint="Faol e'lonlar" />
          <StatCard label="Yashirin" value={hidden} icon={EyeOff} accent="amber" hint="Nashr qilinmagan" />
          <StatCard
            label="Ko'rinish foizi"
            value={vacancies.length ? `${Math.round((published / vacancies.length) * 100)}%` : "0%"}
            icon={TrendingUp}
            accent="zinc"
          />
        </div>
      )}

      <div className="mt-8 rounded-xl border border-white/8 bg-zinc-900/30">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
          <div>
            <h2 className="font-medium text-white">Oxirgi vakansiyalar</h2>
            <p className="text-xs text-zinc-500">Eng so'nggi qo'shilgan yoki yangilangan</p>
          </div>
          <Button variant="outline" size="sm" asChild className="border-white/10 bg-transparent">
            <Link href="/admin/vakansiyalar">Barchasini ko'rish</Link>
          </Button>
        </div>

        {loading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 rounded-lg bg-white/5" />
            ))}
          </div>
        ) : vacancies.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <Briefcase className="size-10 text-zinc-600" />
            <p className="text-sm text-zinc-400">Hali vakansiya yo&apos;q</p>
            <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-500">
              <Link href="/admin/vakansiyalar/yangi">Birinchi vakansiyani qo'shish</Link>
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-white/8 hover:bg-transparent">
                <TableHead className="text-zinc-400">Lavozim</TableHead>
                <TableHead className="text-zinc-400">Joy</TableHead>
                <TableHead className="text-zinc-400">Holat</TableHead>
                <TableHead className="text-right text-zinc-400">Amal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vacancies.slice(0, 6).map((v) => (
                <TableRow key={v.id} className="border-white/5 hover:bg-white/[0.02]">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {v.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={resolveImageUrl(v.image)}
                          alt=""
                          className="size-9 rounded-md object-cover ring-1 ring-white/10"
                        />
                      ) : (
                        <div className="size-9 rounded-md bg-zinc-800 ring-1 ring-white/10" />
                      )}
                      <div>
                        <p className="font-medium text-white">{v.title}</p>
                        <p className="text-xs text-zinc-500">{v.salary}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-zinc-400">
                    {v.city}, {v.country}
                  </TableCell>
                  <TableCell>
                    {v.published ? (
                      <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">Faol</Badge>
                    ) : (
                      <Badge variant="outline" className="border-zinc-600 text-zinc-400">
                        Yashirin
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild className="text-zinc-400 hover:text-white">
                      <Link href={`/admin/vakansiyalar/${v.id}`}>Tahrirlash</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
