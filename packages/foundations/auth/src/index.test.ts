import { describe, expect, it } from "vitest";
import { canAccessAdmin, isSignedIn } from ".";

describe("auth foundation", () => {
  it("narrows signed-in users", () => {
    expect(isSignedIn(null)).toBe(false);
    expect(
      isSignedIn({
        id: "user_1",
        email: "person@example.com",
        name: "Person",
        role: "member",
      }),
    ).toBe(true);
  });

  it("keeps admin checks behind the auth boundary", () => {
    expect(canAccessAdmin(null)).toBe(false);
    expect(
      canAccessAdmin({
        id: "user_1",
        email: "person@example.com",
        name: "Person",
        role: "member",
      }),
    ).toBe(false);
    expect(
      canAccessAdmin({
        id: "user_2",
        email: "admin@example.com",
        name: "Admin",
        role: "admin",
      }),
    ).toBe(true);
  });
});
