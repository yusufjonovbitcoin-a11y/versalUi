"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { login } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Muvaffaqiyatli kirdingiz");
      router.push("/admin");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Kirish xatoligi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 size-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 size-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 shadow-2xl backdrop-blur-xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between border-r border-white/8 bg-gradient-to-br from-emerald-500/10 to-transparent p-10 lg:flex">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/20">
              <ShieldCheck className="size-3.5" />
              Xavfsiz kirish
            </div>
            <h2 className="font-display text-3xl text-white">Vercal Admin</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Vakansiyalarni boshqaring, rasmlarni yuklang va saytda ko&apos;rinishini boshqaring — barchasi bir joyda.
            </p>
          </div>
          <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Vercal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-8 sm:p-10">
          <div>
            <h1 className="font-display text-2xl text-white">Kirish</h1>
            <p className="mt-1.5 text-sm text-zinc-400">Admin hisobingiz bilan tizimga kiring</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-zinc-300">
              Email
            </Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-white/10 bg-black/30 pl-10 text-white placeholder:text-zinc-600"
                placeholder="admin@example.com"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-zinc-300">
              Parol
            </Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-white/10 bg-black/30 pl-10 pr-10 text-white placeholder:text-zinc-600"
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500" disabled={loading}>
            {loading ? "Tekshirilmoqda..." : "Kirish"}
          </Button>

          <p className="text-center text-xs text-zinc-500">
            <Link href="/" className="transition-colors hover:text-zinc-300">
              ← Asosiy saytga qaytish
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
