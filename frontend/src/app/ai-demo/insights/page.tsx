import Link from "next/link";

import { DemoMetricCard } from "../../../modules/ai-demo/components/DemoMetricCard";
import { DemoUserTable } from "../../../modules/ai-demo/components/DemoUserTable";
import { demoUsers } from "../../../modules/ai-demo/data/mockUsers";
import type { DemoDashboardMetric } from "../../../modules/ai-demo/types";

const topUsers = [...demoUsers]
  .sort((currentUser, nextUser) => {
    return nextUser.ticketsResolved - currentUser.ticketsResolved;
  })
  .slice(0, 3);

const metrics: DemoDashboardMetric[] = [
  {
    label: "Usuarios activos",
    value: demoUsers.filter((user) => user.status === "active").length,
    hint: "Candidatos listos para operar",
  },
  {
    label: "Pendientes",
    value: demoUsers.filter((user) => user.status === "pending").length,
    hint: "Usuarios que requieren revision",
  },
  {
    label: "Bloqueados",
    value: demoUsers.filter((user) => user.status === "blocked").length,
    hint: "Casos simulados para auditoria",
  },
];

export default function AiDemoInsightsPage() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-10">
        <header className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <Link
            className="text-sm font-semibold text-cyan-700 transition hover:text-cyan-900"
            href="/ai-demo"
          >
            Volver al dashboard
          </Link>
          <div className="mt-5 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              App Router demo
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              Insights de usuarios mock
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Vista secundaria creada para demostrar rutas anidadas de Next.js
              sin depender de backend, autenticacion, sockets ni servicios
              reales.
            </p>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <DemoMetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">
              Usuarios con mas tickets resueltos
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ranking calculado desde datos mock locales del modulo demo.
            </p>
          </div>
          <DemoUserTable users={topUsers} />
        </section>
      </div>
    </main>
  );
}
