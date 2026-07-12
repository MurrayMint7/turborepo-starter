export type BillingPlan = {
  id: "starter" | "growth" | "scale";
  name: string;
  seats: number;
};

const plans: Record<BillingPlan["id"], BillingPlan> = {
  starter: {
    id: "starter",
    name: "Starter",
    seats: 1,
  },
  growth: {
    id: "growth",
    name: "Growth",
    seats: 5,
  },
  scale: {
    id: "scale",
    name: "Scale",
    seats: 25,
  },
};

export function getBillingPlanSummary(planId: BillingPlan["id"]) {
  return plans[planId];
}

export function getStripePublishablePlanId(planId: BillingPlan["id"]) {
  return `plan_${planId}`;
}

export function canUseTeamFeatures(planId: BillingPlan["id"]) {
  return plans[planId].seats > 1;
}
