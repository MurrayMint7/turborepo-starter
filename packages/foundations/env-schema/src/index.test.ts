import { describe, expect, it } from "vitest";
import { parseWebEnv } from ".";

describe("env schema foundation", () => {
  it("defaults the app url for local development", () => {
    expect(parseWebEnv({}).NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
  });

  it("accepts database and billing configuration placeholders", () => {
    expect(
      parseWebEnv({
        DATABASE_URL: "postgres://user:pass@example.com:5432/app",
        STRIPE_PRICE_ID: "price_123",
      }),
    ).toMatchObject({
      DATABASE_URL: "postgres://user:pass@example.com:5432/app",
      STRIPE_PRICE_ID: "price_123",
    });
  });
});
