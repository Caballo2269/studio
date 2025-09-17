
'use server';

/**
 * @fileOverview A conversational chat AI agent.
 *
 * - chat - A function that handles the chat conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { experimental_streamText } from 'genkit/next';

const ChatHistorySchema = z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
    })
);

const ChatInputSchema = z.object({
  message: z.string().describe('The user\'s message.'),
  history: ChatHistorySchema.describe('The chat history.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;


export async function chat(input: ChatInput) {
  const { message, history } = input;

  const llmHistory = history.map(h => ({
    role: h.role,
    content: [{text: h.content}]
  }));

  const stream = await ai.generate({
    history: llmHistory,
    prompt: message,
    stream: true,
  });
  
  return experimental_streamText(stream);
}
