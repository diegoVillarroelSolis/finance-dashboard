import { RefreshCcw, Wallet } from "lucide-react";

interface HeaderProps {
  lastUpdatedLabel: string;
  onRefresh: () => void;
}

export function Header({ lastUpdatedLabel, onRefresh }: HeaderProps) {
  return (
    <header className="mb-6 flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_10px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div>
        <p className="text-sm text-slate-300">Personal Finance Dashboard</p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-100">
          Overview and decisions
        </h2>
        <p className="mt-1 text-xs text-slate-400">{lastUpdatedLabel}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onRefresh}
          className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
        >
          <RefreshCcw className="h-4 w-4" />
          Refresh
        </button>
        <div className="rounded-full border border-cyan-300/30 bg-cyan-400/15 p-3 text-cyan-200">
          <Wallet className="h-5 w-5" />
        </div>
      </div>
    </header>
  );
}
