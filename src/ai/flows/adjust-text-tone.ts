'use server';

/**
 * @fileOverview AI agent that adjusts the tone of a given text.
 *
 * - adjustTextTone - A function that adjusts the tone of the input text.
 * - AdjustTextToneInput - The input type for the adjustTextTone function.
 * - AdjustTextToneOutput - The return type for the adjustTextTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustTextToneInputSchema = z.object({
  text: z.string().describe('The text to adjust the tone of.'),
  tone: z
    .string()
    .describe(
      'The desired tone of the text (e.g., formal, informal, friendly).'
    ),
});
export type AdjustTextToneInput = z.infer<typeof AdjustTextToneInputSchema>;

const AdjustTextToneOutputSchema = z.object({
  adjustedText: z.string().describe('The text with the adjusted tone.'),
});
export type AdjustTextToneOutput = z.infer<typeof AdjustTextToneOutputSchema>;

export async function adjustTextTone(input: AdjustTextToneInput): Promise<AdjustTextToneOutput> {
  return adjustTextToneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustTextTonePrompt',
  input: {schema: AdjustTextToneInputSchema},
  output: {schema: AdjustTextToneOutputSchema},
  prompt: `You are a helpful AI assistant that adjusts the tone of a given text to the specified tone.

Text: {{{text}}}
Desired tone: {{{tone}}}

Please provide the adjusted text:`,
});

const adjustTextToneFlow = ai.defineFlow(
  {
    name: 'adjustTextToneFlow',
    inputSchema: AdjustTextToneInputSchema,
    outputSchema: AdjustTextToneOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
