import { NextResponse } from "next/server";

import { demoUsers } from "../../../../modules/ai-demo/data/mockUsers";

export function GET() {
  const metrics = {
    total: demoUsers.length,
    active: demoUsers.filter((user) => user.status === "active").length,
    pending: demoUsers.filter((user) => user.status === "pending").length,
    blocked: demoUsers.filter((user) => user.status === "blocked").length,
    ticketsResolved: demoUsers.reduce(
      (total, user) => total + user.ticketsResolved,
      0,
    ),
  };

  return NextResponse.json({
    metrics,
    generatedAt: new Date().toISOString(),
  });
}
