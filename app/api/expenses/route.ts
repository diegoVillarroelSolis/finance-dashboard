import { NextResponse } from "next/server";

import { createExpense, readExpenses } from "@/lib/expenses-store";
import { ExpenseInput } from "@/types/expense";

export const dynamic = "force-dynamic";

export async function GET() {
  const expenses = await readExpenses();
  return NextResponse.json(expenses);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<ExpenseInput>;

  if (
    !payload.title ||
    !payload.amount ||
    !payload.category ||
    !payload.date
  ) {
    return NextResponse.json(
      { message: "Invalid expense payload." },
      { status: 400 }
    );
  }

  const expense = await createExpense({
    title: payload.title,
    amount: Number(payload.amount),
    category: payload.category,
    date: payload.date,
  });

  return NextResponse.json(expense, { status: 201 });
}
