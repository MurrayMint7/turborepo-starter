import { describe, expect, it } from "vitest";
import { canUseTeamFeatures, getBillingPlanSummary } from ".";

describe("billing foundation", () => {
  it("returns typed plan summaries", () => {
    expect(getBillingPlanSummary("growth")).toEqual({
      id: "growth",
      name: "Growth",
      seats: 5,
    });
  });

  it("derives team capability from the plan boundary", () => {
    expect(canUseTeamFeatures("starter")).toBe(false);
    expect(canUseTeamFeatures("growth")).toBe(true);
  });
});
