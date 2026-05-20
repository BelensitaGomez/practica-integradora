import { useMemo } from "react";

import type { DemoDashboardMetric, DemoUser } from "../types";
import { getDemoMetrics } from "../utils/getDemoMetrics";

export function useDemoMetrics(users: DemoUser[]): DemoDashboardMetric[] {
  return useMemo<DemoDashboardMetric[]>(() => getDemoMetrics(users), [users]);
}
