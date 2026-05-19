import { useEffect, useState } from "react";

import type { DemoUser, DemoUsersResponse } from "../types";

type UseDemoUsersState = {
  users: DemoUser[];
  loading: boolean;
  error: string | null;
};

export function useDemoUsers(): UseDemoUsersState {
  const [users, setUsers] = useState<DemoUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        const response = await fetch("/api/ai-demo/users");

        if (!response.ok) {
          throw new Error("No se pudieron cargar los usuarios demo");
        }

        const data = (await response.json()) as DemoUsersResponse;

        if (isMounted) {
          setUsers(data.users);
          setError(null);
        }
      } catch (unknownError) {
        if (isMounted) {
          const message =
            unknownError instanceof Error
              ? unknownError.message
              : "Error inesperado al cargar usuarios demo";

          setError(message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  return { users, loading, error };
}
