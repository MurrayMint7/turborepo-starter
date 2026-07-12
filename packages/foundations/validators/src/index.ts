import { z } from "zod";

export const messageInputSchema = z.object({
  body: z.string().trim().min(1),
});

export type MessageInput = z.infer<typeof messageInputSchema>;

export function parseMessageInput(input: unknown): MessageInput {
  return messageInputSchema.parse(input);
}
