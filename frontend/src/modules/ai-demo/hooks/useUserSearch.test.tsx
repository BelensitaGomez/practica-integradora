import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { demoUsers } from "../data/mockUsers";
import { useUserSearch } from "./useUserSearch";

describe("useUserSearch", () => {
  it("filters users by resolved ticket count", () => {
    const expectedUser = demoUsers.find((user) => user.ticketsResolved === 34);

    const { result } = renderHook(() => useUserSearch(demoUsers, "34"));

    expect(result.current).toHaveLength(1);
    expect(result.current[0]).toEqual(expectedUser);
  });
});
