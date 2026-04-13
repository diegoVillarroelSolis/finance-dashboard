import { NextResponse } from "next/server";

import { deleteExpense, updateExpense } from "@/lib/expenses-store";
import { ExpenseInput } from "@/types/expense";

export const dynamic = "force-dynamic";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteProps) {
  const { id } = await params;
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

  const expense = await updateExpense(id, {
    title: payload.title,
    amount: Number(payload.amount),
    category: payload.category,
    date: payload.date,
  });

  if (!expense) {
    return NextResponse.json({ message: "Expense not found." }, { status: 404 });
  }

  return NextResponse.json(expense);
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  const { id } = await params;
  const removed = await deleteExpense(id);

  if (!removed) {
    return NextResponse.json({ message: "Expense not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
