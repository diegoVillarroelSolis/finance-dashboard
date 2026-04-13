import { Search } from "lucide-react";

import { ExpenseCategory } from "@/types/expense";

interface FilterBarProps {
  searchQuery: string;
  selectedCategory: "all" | ExpenseCategory;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: "all" | ExpenseCategory) => void;
  onClearFilters: () => void;
}

export function FilterBar({
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  onClearFilters,
}: FilterBarProps) {
  return (
    <section className="mb-6 rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_220px_auto]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search expenses by title"
            className="w-full rounded-lg border border-white/15 bg-black/20 py-2 pl-9 pr-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
          />
        </label>

        <select
          value={selectedCategory}
          onChange={(event) =>
            onCategoryChange(event.target.value as "all" | ExpenseCategory)
          }
          className="rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-300/40"
        >
          <option value="all">All categories</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="rent">Rent</option>
          <option value="entertainment">Entertainment</option>
        </select>

        <button
          onClick={onClearFilters}
          className="rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
        >
          Clear filters
        </button>
      </div>
    </section>
  );
}
