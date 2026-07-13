import type { AuthenticatedUser } from "@starter/auth";
import { canAccessAdmin } from "@starter/auth";
import { getBillingPlanSummary, type BillingPlan } from "@starter/billing";
import { getConversationOverview } from "@starter/conversations-feature";

export type AdminDashboard = {
  appUrl: string;
  canManage: boolean;
  conversationCount: number;
  planName: string;
};

export function getAdminDashboard(input: {
  appUrl: string;
  planId: BillingPlan["id"];
  user: AuthenticatedUser | null;
}): AdminDashboard {
  const plan = getBillingPlanSummary(input.planId);
  const conversations = getConversationOverview([]);

  return {
    appUrl: input.appUrl,
    canManage: canAccessAdmin(input.user),
    conversationCount: conversations.messageCount,
    planName: plan.name,
  };
}
