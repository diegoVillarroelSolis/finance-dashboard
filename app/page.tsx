import FinanceDashboard from "@/components/finance-dashboard";
import { readExpenses } from "@/lib/expenses-store";

export default async function Home() {
  const expenses = await readExpenses();
  return <FinanceDashboard initialExpenses={expenses} />;
}
