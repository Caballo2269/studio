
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

const prompt = ai.definePrompt({
    name: 'chatPrompt',
    input: { schema: ChatInputSchema },
    output: { schema: ChatOutputSchema },
    prompt: `Eres un asistente de IA útil. Responde a la pregunta del usuario basándote en el historial de la conversación.

{{#each history}}
  {{#if (eq this.role 'user')}}
    User: {{{this.content}}}
  {{else}}
    AI: {{{this.content}}}
  {{/if}}
{{/each}}
User: {{{message}}}
AI: `,
});


const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
