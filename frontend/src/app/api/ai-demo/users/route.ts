import { NextResponse } from "next/server";

import { demoUsers } from "../../../../modules/ai-demo/data/mockUsers";
import type { DemoUsersResponse } from "../../../../modules/ai-demo/types";

export function GET() {
  const response: DemoUsersResponse = {
    users: demoUsers,
    generatedAt: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
