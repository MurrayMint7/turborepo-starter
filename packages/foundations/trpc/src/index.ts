import type { AuthenticatedUser } from "@starter/auth";

export type TrpcContext = {
  user: AuthenticatedUser | null;
};

export function createTrpcContext(user: AuthenticatedUser | null): TrpcContext {
  return { user };
}
