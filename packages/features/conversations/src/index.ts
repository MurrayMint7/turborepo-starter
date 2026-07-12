import {
  createConversationSummary,
  type ChatMessage,
} from "@starter/chat-service";

export type ConversationOverview = {
  title: string;
  latestMessage: string;
  messageCount: number;
};

export function getConversationOverview(
  messages: ChatMessage[],
): ConversationOverview {
  const summary = createConversationSummary(messages);

  return {
    title: "Conversations",
    latestMessage: summary.latestMessage ?? "No messages yet",
    messageCount: summary.messageCount,
  };
}
