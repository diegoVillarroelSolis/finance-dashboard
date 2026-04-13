import { CircleDollarSign, LayoutDashboard, PiggyBank, ReceiptText } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-64 rounded-2xl border border-white/15 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl md:block">
      <h1 className="mb-8 flex items-center gap-2 text-xl font-bold">
        <PiggyBank className="h-5 w-5 text-cyan-300" />
        FinanceFlow
      </h1>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400/90">
        Workspace
      </p>
      <nav className="space-y-2">
        <button className="flex w-full items-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-400/10 px-3 py-2 text-sm font-medium text-cyan-200">
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </button>
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10">
          <ReceiptText className="h-4 w-4" />
          Expenses
        </button>
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10">
          <CircleDollarSign className="h-4 w-4" />
          Reports
        </button>
      </nav>
      <div className="mt-8 rounded-lg border border-white/15 bg-white/5 p-3 text-xs text-slate-300">
        Tip: Keep category labels consistent so charts stay trustworthy.
      </div>
    </aside>
  );
}
