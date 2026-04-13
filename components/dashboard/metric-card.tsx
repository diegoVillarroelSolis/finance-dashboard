interface MetricCardProps {
  title: string;
  value: string;
  accent: string;
  hint: string;
}

export function MetricCard({ title, value, accent, hint }: MetricCardProps) {
  return (
    <article className="rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <p className="text-sm text-slate-300">{title}</p>
      <p className={`mt-1 text-2xl font-semibold ${accent}`}>{value}</p>
      <p className="mt-1 text-xs text-slate-400">{hint}</p>
    </article>
  );
}
