import { Line, Pie } from "react-chartjs-2";
import { ChartData } from "chart.js";
import { ChartOptions } from "chart.js";

const pieOptions: ChartOptions<"pie"> = {
  plugins: {
    legend: {
      labels: {
        color: "#cbd5e1",
      },
    },
  },
};

const lineOptions: ChartOptions<"line"> = {
  plugins: {
    legend: {
      labels: {
        color: "#cbd5e1",
      },
    },
  },
  scales: {
    x: {
      ticks: { color: "#94a3b8" },
      grid: { color: "rgba(148, 163, 184, 0.15)" },
    },
    y: {
      ticks: { color: "#94a3b8" },
      grid: { color: "rgba(148, 163, 184, 0.15)" },
    },
  },
};

export function ChartsSection({
  categoryChartData,
  monthlyTrendData,
}: {
  categoryChartData: ChartData<"pie", number[], string>;
  monthlyTrendData: ChartData<"line", number[], string>;
}) {
  return (
    <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        <h3 className="text-sm font-semibold text-slate-200">
          Spending by Category
        </h3>
        <p className="mb-3 text-xs text-slate-400">
          Use this to spot concentration risk across categories.
        </p>
        <Pie data={categoryChartData} options={pieOptions} />
      </div>
      <div className="rounded-2xl border border-white/15 bg-white/5 p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        <h3 className="text-sm font-semibold text-slate-200">Monthly Trend</h3>
        <p className="mb-3 text-xs text-slate-400">
          Compare spending momentum month-over-month.
        </p>
        <Line data={monthlyTrendData} options={lineOptions} />
      </div>
    </section>
  );
}
