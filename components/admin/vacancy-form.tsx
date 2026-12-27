"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ImagePlus, Loader2, MapPin, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { createVacancy, resolveImageUrl, updateVacancy, uploadImage } from "@/lib/api";
import type { Vacancy, VacancyInput } from "@/lib/vacancies";
import { cn } from "@/lib/utils";

type Props = {
  initial?: Vacancy;
};

const emptyForm: VacancyInput = {
  title: "",
  country: "",
  city: "",
  salary: "",
  employmentType: "Rasmiy shartnoma",
  experience: "",
  description: "",
  tags: [],
  image: "",
  imageAlt: "",
  published: true,
  sortOrder: 0,
};

export function VacancyForm({ initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<VacancyInput>(
    initial
      ? {
          title: initial.title,
          country: initial.country,
          city: initial.city,
          salary: initial.salary,
          employmentType: initial.employmentType,
          experience: initial.experience,
          description: initial.description,
          tags: initial.tags,
          image: initial.image,
          imageAlt: initial.imageAlt,
          published: initial.published ?? true,
          sortOrder: initial.sortOrder ?? 0,
        }
      : emptyForm,
  );
  const [tagsText, setTagsText] = useState(initial?.tags.join(", ") ?? "");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const update = <K extends keyof VacancyInput>(key: K, value: VacancyInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const { url } = await uploadImage(file);
      update("image", url);
      if (!form.imageAlt) update("imageAlt", form.title || "Vakansiya rasmi");
      toast.success("Rasm yuklandi");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Rasm yuklanmadi");
    } finally {
      setUploading(false);
    }
  };

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file?.type.startsWith("image/")) void handleUpload(file);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [form.imageAlt, form.title],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload: VacancyInput = {
      ...form,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      if (initial) {
        await updateVacancy(initial.id, payload);
        toast.success("Vakansiya saqlandi");
      } else {
        await createVacancy(payload);
        toast.success("Vakansiya qo'shildi");
      }
      router.push("/admin/vakansiyalar");
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Saqlashda xatolik");
    } finally {
      setLoading(false);
    }
  };

  const previewTags = tagsText
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <Section title="Asosiy ma'lumotlar" description="Lavozim va ish shartlari">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Lavozim nomi" required>
              <Input
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                className="border-white/10 bg-black/20"
                required
              />
            </Field>
            <Field label="Maosh" required>
              <Input
                value={form.salary}
                onChange={(e) => update("salary", e.target.value)}
                placeholder="1200–1500 €"
                className="border-white/10 bg-black/20"
                required
              />
            </Field>
            <Field label="Mamlakat" required>
              <Input
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                className="border-white/10 bg-black/20"
                required
              />
            </Field>
            <Field label="Shahar" required>
              <Input
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                className="border-white/10 bg-black/20"
                required
              />
            </Field>
            <Field label="Shartnoma turi" required>
              <Input
                value={form.employmentType}
                onChange={(e) => update("employmentType", e.target.value)}
                className="border-white/10 bg-black/20"
                required
              />
            </Field>
            <Field label="Tajriba" required>
              <Input
                value={form.experience}
                onChange={(e) => update("experience", e.target.value)}
                placeholder="1+ yil"
                className="border-white/10 bg-black/20"
                required
              />
            </Field>
          </div>
        </Section>

        <Section title="Tavsif va teglar" description="Ish haqida batafsil ma'lumot">
          <Field label="Tavsif" required>
            <Textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={6}
              className="border-white/10 bg-black/20 resize-y min-h-[140px]"
              required
            />
          </Field>
          <Field label="Teglar" hint="Vergul bilan ajrating">
            <Input
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="Turar joy, Ovqat, Viza yordami"
              className="border-white/10 bg-black/20"
            />
          </Field>
        </Section>

        <Section title="Rasm" description="Vakansiya kartochkasi uchun surat">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            className={cn(
              "relative rounded-xl border-2 border-dashed p-6 transition-colors",
              dragOver ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/10 bg-black/20",
            )}
          >
            {form.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolveImageUrl(form.image)}
                alt={form.imageAlt}
                className="mb-4 h-48 w-full rounded-lg object-cover ring-1 ring-white/10"
              />
            ) : (
              <div className="mb-4 flex h-48 flex-col items-center justify-center rounded-lg bg-zinc-900/50 text-zinc-500">
                <ImagePlus className="mb-2 size-10 opacity-50" />
                <p className="text-sm">Rasm hali yuklanmagan</p>
              </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-800/50">
              {uploading ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
              {uploading ? "Yuklanmoqda..." : "Fayl tanlash yoki sudrab tashlang"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleUpload(file);
                }}
              />
            </label>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Rasm URL">
                <Input
                  value={form.image}
                  onChange={(e) => update("image", e.target.value)}
                  placeholder="/uploads/..."
                  className="border-white/10 bg-black/30 font-mono text-xs"
                  required
                />
              </Field>
              <Field label="Alt matn" required>
                <Input
                  value={form.imageAlt}
                  onChange={(e) => update("imageAlt", e.target.value)}
                  className="border-white/10 bg-black/30"
                  required
                />
              </Field>
            </div>
          </div>
        </Section>

        <div className="flex gap-3 border-t border-white/8 pt-6">
          <Button type="submit" disabled={loading || uploading} className="bg-emerald-600 hover:bg-emerald-500">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Saqlanmoqda...
              </>
            ) : initial ? (
              "O'zgarishlarni saqlash"
            ) : (
              "Vakansiyani yaratish"
            )}
          </Button>
          <Button type="button" variant="outline" asChild className="border-white/10 bg-transparent">
            <Link href="/admin/vakansiyalar">Bekor qilish</Link>
          </Button>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-xl border border-white/8 bg-zinc-900/40 p-5">
          <h3 className="text-sm font-medium text-white">Nashr sozlamalari</h3>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-zinc-300">Saytda ko&apos;rsatish</p>
              <p className="text-xs text-zinc-500">O&apos;chirilsa, saytda ko&apos;rinmaydi</p>
            </div>
            <Switch
              checked={form.published ?? true}
              onCheckedChange={(checked) => update("published", checked)}
            />
          </div>
        </div>

        <div className="rounded-xl border border-white/8 bg-zinc-900/40 p-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500">Ko&apos;rinish</p>
          <div className="overflow-hidden rounded-lg border border-white/8 bg-black/40">
            {form.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolveImageUrl(form.image)}
                alt={form.imageAlt}
                className="h-32 w-full object-cover"
              />
            ) : (
              <div className="flex h-32 items-center justify-center bg-zinc-900 text-zinc-600">
                <ImagePlus className="size-8" />
              </div>
            )}
            <div className="space-y-2 p-4">
              <p className="font-medium text-white">{form.title || "Lavozim nomi"}</p>
              <p className="flex items-center gap-1 text-xs text-zinc-400">
                <MapPin className="size-3" />
                {form.city && form.country ? `${form.city}, ${form.country}` : "Shahar, mamlakat"}
              </p>
              <p className="text-sm text-emerald-400">{form.salary || "Maosh"}</p>
              {previewTags.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {previewTags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-white/10 text-zinc-400">
                      {tag}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </aside>
    </form>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-zinc-900/30 p-5 sm:p-6">
      <div className="mb-5 border-b border-white/8 pb-4">
        <h2 className="font-medium text-white">{title}</h2>
        {description ? <p className="mt-1 text-xs text-zinc-500">{description}</p> : null}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-zinc-300">
        {label}
        {required ? <span className="text-red-400"> *</span> : null}
      </Label>
      {children}
      {hint ? <p className="text-xs text-zinc-600">{hint}</p> : null}
    </div>
  );
}
