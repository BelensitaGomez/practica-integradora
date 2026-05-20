import type { DemoUser } from "../types";
import { DemoEmptyState } from "./DemoEmptyState";
import { DemoStatusBadge } from "./DemoStatusBadge";

type DemoUserTableProps = {
  users: DemoUser[];
};

export function DemoUserTable({ users }: DemoUserTableProps) {
  if (users.length === 0) {
    return (
      <DemoEmptyState
        actionLabel="Ajusta el termino de busqueda e intenta nuevamente."
        description="No hay usuarios mock que coincidan con los filtros actuales de la demo."
        title="Sin resultados"
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-950 text-white">
            <tr>
              <th className="px-5 py-4 font-semibold">Usuario</th>
              <th className="px-5 py-4 font-semibold">Rol</th>
              <th className="px-5 py-4 font-semibold">Departamento</th>
              <th className="px-5 py-4 font-semibold">Estado</th>
              <th className="px-5 py-4 text-right font-semibold">
                Tickets
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div>
                    <p className="font-semibold text-slate-950">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-700">{user.role}</td>
                <td className="px-5 py-4 text-slate-700">
                  {user.department}
                </td>
                <td className="px-5 py-4">
                  <DemoStatusBadge status={user.status} />
                </td>
                <td className="px-5 py-4 text-right font-semibold text-slate-950">
                  {user.ticketsResolved}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
