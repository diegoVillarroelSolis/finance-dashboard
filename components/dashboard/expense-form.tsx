import { ExpenseCategory, ExpenseInput } from "@/types/expense";

const categoryLabels: Record<ExpenseCategory, string> = {
  food: "Food",
  transport: "Transport",
  rent: "Rent",
  entertainment: "Entertainment",
};

interface ExpenseFormProps {
  form: ExpenseInput;
  editingId: string | null;
  onFormChange: (next: ExpenseInput) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancelEdit: () => void;
}

export function ExpenseForm({
  form,
  editingId,
  onFormChange,
  onSubmit,
  onCancelEdit,
}: ExpenseFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl"
    >
      <h3 className="mb-4 text-base font-semibold text-slate-100">
        {editingId ? "Edit Expense" : "Add Expense"}
      </h3>
      <p className="-mt-2 mb-4 text-xs text-slate-400">
        Add clean data so trends and insights stay reliable.
      </p>
      <div className="space-y-3">
        <input
          className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
          placeholder="Expense title"
          value={form.title}
          onChange={(event) => onFormChange({ ...form, title: event.target.value })}
        />
        <input
          className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-300/40"
          type="number"
          min={0}
          step={0.01}
          placeholder="Amount"
          value={form.amount}
          onChange={(event) =>
            onFormChange({ ...form, amount: Number(event.target.value) })
          }
        />
        <select
          className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-300/40"
          value={form.category}
          onChange={(event) =>
            onFormChange({
              ...form,
              category: event.target.value as ExpenseCategory,
            })
          }
        >
          {(Object.keys(categoryLabels) as ExpenseCategory[]).map((category) => (
            <option key={category} value={category}>
              {categoryLabels[category]}
            </option>
          ))}
        </select>
        <input
          className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-300/40"
          type="date"
          value={form.date}
          onChange={(event) => onFormChange({ ...form, date: event.target.value })}
        />
      </div>
      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          className="rounded-lg border border-cyan-300/30 bg-cyan-400/20 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-400/30"
        >
          {editingId ? "Update Expense" : "Save Expense"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
