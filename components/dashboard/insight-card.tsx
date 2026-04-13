import { AlertTriangle, BadgeInfo } from "lucide-react";

interface InsightCardProps {
  dominantCategoryLabel: string;
  dominantCategoryAmount: string;
  monthlySpending: string;
  monthlyBudget: string;
  overEightyPercent: boolean;
}

export function InsightCard({
  dominantCategoryLabel,
  dominantCategoryAmount,
  monthlySpending,
  monthlyBudget,
  overEightyPercent,
}: InsightCardProps) {
  return (
    <section className="mb-6 rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <h3 className="mb-3 text-base font-semibold text-slate-100">Insights</h3>
      <div className="space-y-3 text-sm text-slate-300">
        <p className="flex items-start gap-2">
          <BadgeInfo className="mt-0.5 h-4 w-4 text-cyan-300" />
          Top category this view is <strong>{dominantCategoryLabel}</strong> at{" "}
          <strong>{dominantCategoryAmount}</strong>.
        </p>
        <p
          className={`flex items-start gap-2 ${
            overEightyPercent ? "text-amber-300" : "text-emerald-300"
          }`}
        >
          <AlertTriangle className="mt-0.5 h-4 w-4" />
          Current month spending is <strong>{monthlySpending}</strong> against a{" "}
          <strong>{monthlyBudget}</strong> budget.
        </p>
      </div>
    </section>
  );
}
