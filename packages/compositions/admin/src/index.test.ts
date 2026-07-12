import { describe, expect, it } from "vitest";
import { getAdminDashboard } from ".";

describe("admin composition", () => {
  it("composes lower layers into app-ready dashboard data", () => {
    expect(
      getAdminDashboard({
        appUrl: "http://localhost:3000",
        planId: "growth",
        user: {
          id: "user_1",
          email: "admin@example.com",
          name: "Admin",
          role: "admin",
        },
      }),
    ).toEqual({
      appUrl: "http://localhost:3000",
      canManage: true,
      conversationCount: 0,
      planName: "Growth",
    });
  });
});
