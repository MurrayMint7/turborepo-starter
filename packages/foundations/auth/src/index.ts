export type AuthenticatedUser = {
  id: string;
  email: string | null;
  name: string | null;
  role: "admin" | "member";
};

export function isSignedIn(
  user: AuthenticatedUser | null,
): user is AuthenticatedUser {
  return user !== null;
}

export function canAccessAdmin(user: AuthenticatedUser | null) {
  return isSignedIn(user) && user.role === "admin";
}

export const protectedRoutes = ["/app", "/settings", "/billing"] as const;
