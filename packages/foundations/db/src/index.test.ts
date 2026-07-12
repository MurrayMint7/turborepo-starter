import { describe, expect, it } from "vitest";
import { createDatabaseClient } from ".";

describe("db foundation", () => {
  it("keeps database client creation behind a package boundary", async () => {
    const client = createDatabaseClient("postgres://example");

    await expect(client.healthcheck()).resolves.toBe("ok");
  });
});
