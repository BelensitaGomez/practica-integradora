import { useMemo } from "react";

import type { DemoUser } from "../types";

function normalizeSearchValue(value: string): string {
  return value.trim().toLowerCase();
}

export function useUserSearch(users: DemoUser[], query: string): DemoUser[] {
  return useMemo(() => {
    const normalizedQuery = normalizeSearchValue(query);

    if (!normalizedQuery) {
      return users;
    }

    return users.filter((user) => {
      const searchableText = [
        user.name,
        user.email,
        user.role,
        user.status,
        user.department,
        user.ticketsResolved.toString(),
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [users, query]);
}
