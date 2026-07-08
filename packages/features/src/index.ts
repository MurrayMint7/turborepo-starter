export type FeatureOverview = {
  name: string;
  description: string;
};

export function getFeatureOverview(): FeatureOverview[] {
  return [
    {
      name: "Auth",
      description: "Clerk integration stays behind a dedicated package.",
    },
    {
      name: "Billing",
      description: "Stripe contracts live away from route-level app code.",
    },
    {
      name: "Environment",
      description: "Runtime config is parsed before it is consumed.",
    },
  ];
}
