// Summarize a long text
'use server';
/**
 * @fileOverview A text summarization AI agent.
 *
 * - summarizeLongText - A function that summarizes a long piece of text.
 * - SummarizeLongTextInput - The input type for the summarizeLongText function.
 * - SummarizeLongTextOutput - The return type for the summarizeLongText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLongTextInputSchema = z.object({
  text: z.string().describe('The long text to summarize.'),
});
export type SummarizeLongTextInput = z.infer<typeof SummarizeLongTextInputSchema>;

const SummarizeLongTextOutputSchema = z.object({
  summary: z.string().describe('The summary of the text.'),
});
export type SummarizeLongTextOutput = z.infer<typeof SummarizeLongTextOutputSchema>;

export async function summarizeLongText(input: SummarizeLongTextInput): Promise<SummarizeLongTextOutput> {
  return summarizeLongTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLongTextPrompt',
  input: {schema: SummarizeLongTextInputSchema},
  output: {schema: SummarizeLongTextOutputSchema},
  prompt: `Summarize the following text.  Try to keep the summary to under 200 words.\n\nText: {{{text}}}`,
});

const summarizeLongTextFlow = ai.defineFlow(
  {
    name: 'summarizeLongTextFlow',
    inputSchema: SummarizeLongTextInputSchema,
    outputSchema: SummarizeLongTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
