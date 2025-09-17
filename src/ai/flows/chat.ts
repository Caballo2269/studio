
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

const ChatOutputSchema = z.object({
  reply: z.string().describe('The AI\'s reply.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { message, history } = input;

    const llmHistory = history.map(h => ({
      role: h.role,
      content: [{text: h.content}]
    }));

    const result = await ai.generate({
      history: llmHistory,
      prompt: message
    });
    
    return { reply: result.text() };
  }
);
