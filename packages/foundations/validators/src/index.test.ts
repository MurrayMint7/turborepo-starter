import { describe, expect, it } from "vitest";
import { parseMessageInput } from ".";

describe("validators foundation", () => {
  it("normalizes chat message input", () => {
    expect(parseMessageInput({ body: "  hello  " })).toEqual({
      body: "hello",
    });
  });

  it("rejects blank message input", () => {
    expect(() => parseMessageInput({ body: "  " })).toThrow();
  });
});
