import { Expense, ExpenseCategory } from "@/types/expense";

const categoryLabels: Record<ExpenseCategory, string> = {
  food: "Food",
  transport: "Transport",
  rent: "Rent",
  entertainment: "Entertainment",
};

function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

interface ExpenseListProps {
  expenses: Expense[];
  loading: boolean;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export function ExpenseList({
  expenses,
  loading,
  onEdit,
  onDelete,
}: ExpenseListProps) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <h3 className="mb-4 text-base font-semibold text-slate-100">Recent Expenses</h3>
      {loading ? (
        <p className="text-sm text-slate-400">Loading expenses...</p>
      ) : expenses.length === 0 ? (
        <div className="rounded-lg border border-dashed border-white/25 bg-black/20 p-5 text-sm text-slate-400">
          No expenses match your current filters. Clear filters or add a new
          expense.
        </div>
      ) : (
        <ul className="space-y-2">
          {expenses.map((expense) => (
            <li
              key={expense.id}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-black/20 p-3"
            >
              <div>
                <p className="font-medium text-slate-100">{expense.title}</p>
                <p className="text-xs text-slate-400">
                  {categoryLabels[expense.category]} - {expense.date}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-100">
                  {formatMoney(expense.amount)}
                </p>
                <div className="mt-1 flex gap-2 text-xs">
                  <button
                    onClick={() => onEdit(expense)}
                    className="text-cyan-300 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(expense.id)}
                    className="text-rose-300 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
