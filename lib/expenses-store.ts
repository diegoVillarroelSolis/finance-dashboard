import { promises as fs } from "node:fs";
import path from "node:path";

import { Expense, ExpenseInput } from "@/types/expense";

const expensesFilePath = path.join(process.cwd(), "data", "expenses.json");

export async function readExpenses(): Promise<Expense[]> {
  const data = await fs.readFile(expensesFilePath, "utf8");
  return JSON.parse(data) as Expense[];
}

export async function writeExpenses(expenses: Expense[]): Promise<void> {
  await fs.writeFile(expensesFilePath, JSON.stringify(expenses, null, 2), "utf8");
}

export async function createExpense(payload: ExpenseInput): Promise<Expense> {
  const expenses = await readExpenses();

  const newExpense: Expense = {
    id: `exp_${Date.now()}`,
    ...payload,
  };

  const nextExpenses = [newExpense, ...expenses];
  await writeExpenses(nextExpenses);

  return newExpense;
}

export async function updateExpense(
  id: string,
  payload: ExpenseInput
): Promise<Expense | null> {
  const expenses = await readExpenses();
  const current = expenses.find((expense) => expense.id === id);

  if (!current) {
    return null;
  }

  const updatedExpense: Expense = { ...current, ...payload };
  const nextExpenses = expenses.map((expense) =>
    expense.id === id ? updatedExpense : expense
  );

  await writeExpenses(nextExpenses);
  return updatedExpense;
}

export async function deleteExpense(id: string): Promise<boolean> {
  const expenses = await readExpenses();
  const nextExpenses = expenses.filter((expense) => expense.id !== id);

  if (nextExpenses.length === expenses.length) {
    return false;
  }

  await writeExpenses(nextExpenses);
  return true;
}
