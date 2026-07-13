import { describe, expect, it } from "vitest";
import { getConversationOverview } from ".";

describe("conversations feature", () => {
  it("builds app-ready conversation summaries from the chat service", () => {
    expect(
      getConversationOverview([
        {
          id: "msg_1",
          body: "First",
          authorId: "user_1",
          createdAt: new Date("2026-01-01T00:00:00.000Z"),
        },
        {
          id: "msg_2",
          body: "Latest",
          authorId: "user_2",
          createdAt: new Date("2026-01-01T00:01:00.000Z"),
        },
      ]),
    ).toEqual({
      title: "Conversations",
      latestMessage: "Latest",
      messageCount: 2,
    });
  });
});
