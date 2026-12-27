import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "emerald" | "blue" | "amber" | "zinc";
};

const accents = {
  emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-400 ring-emerald-500/20",
  blue: "from-blue-500/20 to-blue-500/5 text-blue-400 ring-blue-500/20",
  amber: "from-amber-500/20 to-amber-500/5 text-amber-400 ring-amber-500/20",
  zinc: "from-zinc-500/20 to-zinc-500/5 text-zinc-300 ring-white/10",
};

export function StatCard({ label, value, hint, icon: Icon, accent = "zinc" }: Props) {
  return (
    <div className="rounded-xl border border-white/8 bg-zinc-900/40 p-5 backdrop-blur-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-zinc-400">{label}</p>
          <p className="mt-2 font-display text-3xl text-white">{value}</p>
          {hint ? <p className="mt-1 text-xs text-zinc-500">{hint}</p> : null}
        </div>
        <div
          className={cn(
            "rounded-lg bg-gradient-to-br p-2.5 ring-1",
            accents[accent],
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}
