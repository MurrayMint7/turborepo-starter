import { describe, expect, it } from "vitest";
import { createSuccessQuery } from ".";

describe("query client foundation", () => {
  it("creates a serializable success query state", () => {
    expect(createSuccessQuery({ count: 1 })).toEqual({
      status: "success",
      data: { count: 1 },
    });
  });
});
