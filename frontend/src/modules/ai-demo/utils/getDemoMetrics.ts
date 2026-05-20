import type { DemoDashboardMetric, DemoUser } from "../types";

export function getDemoMetrics(users: DemoUser[]): DemoDashboardMetric[] {
  return [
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
  ];
}
