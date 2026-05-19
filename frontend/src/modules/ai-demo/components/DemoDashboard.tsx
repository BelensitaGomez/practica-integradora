"use client";

import { Search, ShieldCheck, Sparkles, Users } from "lucide-react";
import { useMemo, useState } from "react";

import { useDemoUsers } from "../hooks/useDemoUsers";
import { useUserSearch } from "../hooks/useUserSearch";
import type { DemoDashboardMetric } from "../types";
import { DemoMetricCard } from "./DemoMetricCard";
import { DemoUserTable } from "./DemoUserTable";

export function DemoDashboard() {
  const [query, setQuery] = useState("");
  const { users, loading, error } = useDemoUsers();
  const filteredUsers = useUserSearch(users, query);

  const metrics = useMemo<DemoDashboardMetric[]>(
    () => [
      {
        label: "Usuarios demo",
        value: users.length,
        hint: "Datos mock aislados",
      },
      {
        label: "Activos",
        value: users.filter((user) => user.status === "active").length,
        hint: "Listos para operar",
      },
      {
        label: "Pendientes",
        value: users.filter((user) => user.status === "pending").length,
        hint: "Casos para revisar",
      },
      {
        label: "Tickets resueltos",
        value: users.reduce((total, user) => total + user.ticketsResolved, 0),
        hint: "Indicador academico",
      },
    ],
    [users],
  );

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
              <Sparkles size={14} aria-hidden="true" />
              IA-Driven Development
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              Dashboard demo con Next.js
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Espacio aislado para demostrar componentes, hooks, API Routes y
              automatizacion con IA sin tocar el sistema principal.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <Users className="mb-3 text-cyan-600" size={22} />
              <p className="font-semibold">Mock data</p>
              <p className="text-slate-500">Sin backend real</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <ShieldCheck className="mb-3 text-emerald-600" size={22} />
              <p className="font-semibold">Seguro</p>
              <p className="text-slate-500">Ruta aislada</p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <DemoMetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">Usuarios mock</h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredUsers.length} resultado(s) disponibles para la demo
              </p>
            </div>

            <label className="relative block w-full md:w-96">
              <span className="sr-only">Buscar usuarios demo</span>
              <Search
                className="pointer-events-none absolute left-3 top-3 text-slate-400"
                size={18}
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                placeholder="Buscar por nombre, rol o estado"
                type="search"
              />
            </label>
          </div>

          {loading && (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Cargando usuarios demo...
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          {!loading && !error && <DemoUserTable users={filteredUsers} />}
        </section>
      </div>
    </main>
  );
}
