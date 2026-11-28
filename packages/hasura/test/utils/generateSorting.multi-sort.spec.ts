import type { CrudSorting } from "@refinedev/core";
import { generateSorting } from "../../src/utils";

describe("generateSorting multi-sort regressions (#7690)", () => {
  it("preserves the caller's multi-column sorting priority as an ordered list", () => {
    const sorters: CrudSorting = [
      { field: "status", order: "asc" },
      { field: "title", order: "desc" },
    ];

    expect(generateSorting(sorters)).toEqual([
      { status: "asc" },
      { title: "desc" },
    ]);
  });

  it("preserves two sorters that share a relation instead of overwriting one", () => {
    const sorters: CrudSorting = [
      { field: "category.title", order: "asc" },
      { field: "category.id", order: "desc" },
    ];

    expect(generateSorting(sorters)).toEqual([
      { category: { title: "asc" } },
      { category: { id: "desc" } },
    ]);
  });
});
