export type AuthenticatedUser = {
  id: string;
  email: string | null;
  name: string | null;
};

export function isSignedIn(
  user: AuthenticatedUser | null,
): user is AuthenticatedUser {
  return user !== null;
}

export const protectedRoutes = ["/app", "/settings", "/billing"] as const;
