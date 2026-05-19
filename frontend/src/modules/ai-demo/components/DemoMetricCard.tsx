import type { DemoDashboardMetric } from "../types";

type DemoMetricCardProps = {
  metric: DemoDashboardMetric;
};

export function DemoMetricCard({ metric }: DemoMetricCardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{metric.label}</p>
      <p className="mt-3 text-3xl font-semibold text-slate-950">
        {metric.value}
      </p>
      <p className="mt-2 text-sm text-slate-500">{metric.hint}</p>
    </section>
  );
}
