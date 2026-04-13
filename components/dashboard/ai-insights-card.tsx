import { Sparkles } from "lucide-react";

interface AiInsightsCardProps {
  insights: string[];
}

export function AiInsightsCard({ insights }: AiInsightsCardProps) {
  return (
    <section className="mb-6 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-cyan-200" />
        <h3 className="text-base font-semibold text-cyan-100">AI Insights</h3>
      </div>
      <ul className="space-y-2 text-sm text-slate-200">
        {insights.map((insight) => (
          <li key={insight} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
            {insight}
          </li>
        ))}
      </ul>
    </section>
  );
}
