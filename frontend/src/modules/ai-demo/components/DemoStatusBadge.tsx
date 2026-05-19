import type { DemoUserStatus } from "../types";

type DemoStatusBadgeProps = {
  status: DemoUserStatus;
};

const statusLabels: Record<DemoUserStatus, string> = {
  active: "Activo",
  pending: "Pendiente",
  blocked: "Bloqueado",
};

const statusClasses: Record<DemoUserStatus, string> = {
  active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  blocked: "border-rose-200 bg-rose-50 text-rose-700",
};

export function DemoStatusBadge({ status }: DemoStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
