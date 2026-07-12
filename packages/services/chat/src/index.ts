import type { AuthenticatedUser } from "@starter/auth";
import type { DatabaseRecord } from "@starter/db";
import { parseMessageInput } from "@starter/validators";

export type ChatMessage = DatabaseRecord & {
  authorId: string;
  body: string;
};

export type ConversationSummary = {
  latestMessage: string | null;
  messageCount: number;
};

export function createChatMessage(
  author: AuthenticatedUser,
  input: unknown,
): ChatMessage {
  const message = parseMessageInput(input);

  return {
    id: `msg_${author.id}`,
    authorId: author.id,
    body: message.body,
    createdAt: new Date(),
  };
}

export function createConversationSummary(
  messages: ChatMessage[],
): ConversationSummary {
  const latest = messages.at(-1);

  return {
    latestMessage: latest?.body ?? null,
    messageCount: messages.length,
  };
}
