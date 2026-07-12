import { describe, expect, it } from "vitest";
import { createChatMessage, createConversationSummary } from ".";

describe("chat service", () => {
  it("creates messages through foundation validators", () => {
    const message = createChatMessage(
      {
        id: "user_1",
        email: "person@example.com",
        name: "Person",
        role: "member",
      },
      { body: "  hello  " },
    );

    expect(message).toMatchObject({
      authorId: "user_1",
      body: "hello",
    });
  });

  it("summarizes a conversation", () => {
    expect(
      createConversationSummary([
        {
          id: "msg_1",
          body: "Hello",
          authorId: "user_1",
          createdAt: new Date("2026-01-01T00:00:00.000Z"),
        },
      ]),
    ).toEqual({
      latestMessage: "Hello",
      messageCount: 1,
    });
  });
});
