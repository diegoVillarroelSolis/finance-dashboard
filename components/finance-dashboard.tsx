"use client";

import { useMemo, useState } from "react";
import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { ChartData } from "chart.js";

import { Expense, ExpenseCategory, ExpenseInput } from "@/types/expense";
import { AiInsightsCard } from "@/components/dashboard/ai-insights-card";
import { ChartsSection } from "@/components/dashboard/charts-section";
import { ExpenseForm } from "@/components/dashboard/expense-form";
import { ExpenseList } from "@/components/dashboard/expense-list";
import { FilterBar } from "@/components/dashboard/filter-bar";
import { Header } from "@/components/dashboard/header";
import { InsightCard } from "@/components/dashboard/insight-card";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Sidebar } from "@/components/dashboard/sidebar";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const categoryLabels: Record<ExpenseCategory, string> = {
  food: "Food",
  transport: "Transport",
  rent: "Rent",
  entertainment: "Entertainment",
};

const categoryColors: Record<ExpenseCategory, string> = {
  food: "#06b6d4",
  transport: "#8b5cf6",
  rent: "#f97316",
  entertainment: "#22c55e",
};

const defaultForm: ExpenseInput = {
  title: "",
  amount: 0,
  category: "food",
  date: new Date().toISOString().slice(0, 10),
};

function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

function getCategoryMonthTotal(
  expenses: Expense[],
  category: ExpenseCategory,
  month: number,
  year: number
): number {
  return expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date);
      return (
        expense.category === category &&
        expenseDate.getMonth() === month &&
        expenseDate.getFullYear() === year
      );
    })
    .reduce((sum, expense) => sum + expense.amount, 0);
}

export default function FinanceDashboard({
  initialExpenses,
}: {
  initialExpenses: Expense[];
}) {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ExpenseInput>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | ExpenseCategory>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [lastUpdated, setLastUpdated] = useState(new Date());

  async function loadExpenses() {
    setLoading(true);
    const response = await fetch("/api/expenses");
    const data = (await response.json()) as Expense[];
    setExpenses(data);
    setLastUpdated(new Date());
    setLoading(false);
  }

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const categoryMatch =
        selectedCategory === "all" || expense.category === selectedCategory;
      const searchMatch = expense.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim());

      return categoryMatch && searchMatch;
    });
  }, [expenses, searchQuery, selectedCategory]);

  const monthlySpending = useMemo(() => {
    const now = new Date();
    return filteredExpenses
      .filter((expense) => {
        const expenseDate = new Date(expense.date);
        return (
          expenseDate.getMonth() === now.getMonth() &&
          expenseDate.getFullYear() === now.getFullYear()
        );
      })
      .reduce((sum, expense) => sum + expense.amount, 0);
  }, [filteredExpenses]);

  const totalBalance = useMemo(() => {
    const monthlyBudget = 2500;
    return monthlyBudget - monthlySpending;
  }, [monthlySpending]);

  const categoryChartData = useMemo<ChartData<"pie", number[], string>>(() => {
    const totals = filteredExpenses.reduce<Record<ExpenseCategory, number>>(
      (acc, expense) => {
        acc[expense.category] += expense.amount;
        return acc;
      },
      { food: 0, transport: 0, rent: 0, entertainment: 0 }
    );

    return {
      labels: (Object.keys(totals) as ExpenseCategory[]).map(
        (category) => categoryLabels[category]
      ),
      datasets: [
        {
          data: (Object.keys(totals) as ExpenseCategory[]).map(
            (category) => totals[category]
          ),
          backgroundColor: (Object.keys(totals) as ExpenseCategory[]).map(
            (category) => categoryColors[category]
          ),
          borderWidth: 0,
        },
      ],
    };
  }, [filteredExpenses]);

  const monthlyTrendData = useMemo<ChartData<"line", number[], string>>(() => {
    const monthlyTotals = new Array<number>(12).fill(0);

    for (const expense of filteredExpenses) {
      const date = new Date(expense.date);
      monthlyTotals[date.getMonth()] += expense.amount;
    }

    return {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [
        {
          label: "Monthly Spending",
          data: monthlyTotals,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.2)",
          fill: true,
          tension: 0.35,
        },
      ],
    };
  }, [filteredExpenses]);

  const dominantCategory = useMemo(() => {
    const totals = filteredExpenses.reduce<Record<ExpenseCategory, number>>(
      (acc, expense) => {
        acc[expense.category] += expense.amount;
        return acc;
      },
      { food: 0, transport: 0, rent: 0, entertainment: 0 }
    );

    return (Object.keys(totals) as ExpenseCategory[]).reduce((top, category) =>
      totals[category] > totals[top] ? category : top
    );
  }, [filteredExpenses]);

  const dominantCategoryAmount = useMemo(() => {
    return filteredExpenses
      .filter((expense) => expense.category === dominantCategory)
      .reduce((sum, expense) => sum + expense.amount, 0);
  }, [dominantCategory, filteredExpenses]);

  const monthlyBudget = 2500;
  const spendingRatio = monthlySpending / monthlyBudget;

  const aiInsights = useMemo(() => {
    if (filteredExpenses.length === 0) {
      return [
        "No expenses in the current view yet. Add a few entries to unlock trend insights.",
      ];
    }

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const previousMonthDate = new Date(currentYear, currentMonth - 1, 1);
    const previousMonth = previousMonthDate.getMonth();
    const previousYear = previousMonthDate.getFullYear();

    const currentMonthTotal = filteredExpenses
      .filter((expense) => {
        const expenseDate = new Date(expense.date);
        return (
          expenseDate.getMonth() === currentMonth &&
          expenseDate.getFullYear() === currentYear
        );
      })
      .reduce((sum, expense) => sum + expense.amount, 0);

    const previousMonthTotal = filteredExpenses
      .filter((expense) => {
        const expenseDate = new Date(expense.date);
        return (
          expenseDate.getMonth() === previousMonth &&
          expenseDate.getFullYear() === previousYear
        );
      })
      .reduce((sum, expense) => sum + expense.amount, 0);

    const topCategoryCurrentMonth = (Object.keys(categoryLabels) as ExpenseCategory[])
      .map((category) => ({
        category,
        total: getCategoryMonthTotal(
          filteredExpenses,
          category,
          currentMonth,
          currentYear
        ),
      }))
      .sort((a, b) => b.total - a.total)[0];

    const topCategoryPreviousMonthTotal = getCategoryMonthTotal(
      filteredExpenses,
      topCategoryCurrentMonth.category,
      previousMonth,
      previousYear
    );

    const monthDiffPercent =
      previousMonthTotal > 0
        ? ((currentMonthTotal - previousMonthTotal) / previousMonthTotal) * 100
        : 0;

    const categoryDiffPercent =
      topCategoryPreviousMonthTotal > 0
        ? ((topCategoryCurrentMonth.total - topCategoryPreviousMonthTotal) /
            topCategoryPreviousMonthTotal) *
          100
        : 0;

    const monthTrendInsight =
      previousMonthTotal > 0
        ? `Overall spending is ${Math.abs(monthDiffPercent).toFixed(0)}% ${
            monthDiffPercent >= 0 ? "higher" : "lower"
          } than last month.`
        : "No previous month data available yet for a full trend comparison.";

    const topCategoryInsight =
      topCategoryCurrentMonth.total > 0 && topCategoryPreviousMonthTotal > 0
        ? `You spent ${Math.abs(categoryDiffPercent).toFixed(0)}% ${
            categoryDiffPercent >= 0 ? "more" : "less"
          } on ${categoryLabels[topCategoryCurrentMonth.category].toLowerCase()} this month.`
        : `Highest spending category this month is ${categoryLabels[
            topCategoryCurrentMonth.category
          ].toLowerCase()} at ${formatMoney(topCategoryCurrentMonth.total)}.`;

    const budgetInsight =
      spendingRatio >= 1
        ? "Monthly spending has exceeded your configured budget."
        : spendingRatio >= 0.8
          ? "You are above 80% of budget. Consider reducing discretionary spending."
          : "Spending is within a healthy range versus your budget target.";

    return [topCategoryInsight, monthTrendInsight, budgetInsight];
  }, [filteredExpenses, spendingRatio]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim() || form.amount <= 0) {
      return;
    }

    const endpoint = editingId ? `/api/expenses/${editingId}` : "/api/expenses";
    const method = editingId ? "PUT" : "POST";

    await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm(defaultForm);
    setEditingId(null);
    loadExpenses();
  }

  function handleEdit(expense: Expense) {
    setEditingId(expense.id);
    setForm({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
    });
  }

  async function handleDelete(id: string) {
    await fetch(`/api/expenses/${id}`, { method: "DELETE" });
    if (editingId === id) {
      setEditingId(null);
      setForm(defaultForm);
    }
    loadExpenses();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 md:px-6">
        <Sidebar />

        <main className="flex-1">
          <Header
            lastUpdatedLabel={`Last updated ${lastUpdated.toLocaleTimeString()}`}
            onRefresh={loadExpenses}
          />

          <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <MetricCard
              title="Total Balance"
              value={formatMoney(totalBalance)}
              accent="text-emerald-300"
              hint="Current view, after category/search filters."
            />
            <MetricCard
              title="Monthly Spending"
              value={formatMoney(monthlySpending)}
              accent="text-rose-300"
              hint="Track this against your monthly budget limit."
            />
          </section>

          <FilterBar
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onClearFilters={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
          />

          <InsightCard
            dominantCategoryLabel={categoryLabels[dominantCategory]}
            dominantCategoryAmount={formatMoney(dominantCategoryAmount)}
            monthlySpending={formatMoney(monthlySpending)}
            monthlyBudget={formatMoney(monthlyBudget)}
            overEightyPercent={spendingRatio >= 0.8}
          />

          <AiInsightsCard insights={aiInsights} />

          <ChartsSection
            categoryChartData={categoryChartData}
            monthlyTrendData={monthlyTrendData}
          />

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ExpenseForm
              form={form}
              editingId={editingId}
              onFormChange={setForm}
              onSubmit={handleSubmit}
              onCancelEdit={() => {
                setEditingId(null);
                setForm(defaultForm);
              }}
            />
            <ExpenseList
              expenses={filteredExpenses}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
