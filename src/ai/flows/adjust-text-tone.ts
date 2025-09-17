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
  text: z.string().describe('El texto cuyo tono se va a ajustar.'),
  tone: z
    .string()
    .describe(
      'El tono deseado del texto (p. ej., formal, informal, amistoso).'
    ),
});
export type AdjustTextToneInput = z.infer<typeof AdjustTextToneInputSchema>;

const AdjustTextToneOutputSchema = z.object({
  adjustedText: z.string().describe('El texto con el tono ajustado.'),
});
export type AdjustTextToneOutput = z.infer<typeof AdjustTextToneOutputSchema>;

export async function adjustTextTone(input: AdjustTextToneInput): Promise<AdjustTextToneOutput> {
  return adjustTextToneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustTextTonePrompt',
  input: {schema: AdjustTextToneInputSchema},
  output: {schema: AdjustTextToneOutputSchema},
  prompt: `Eres un asistente de IA útil que ajusta el tono de un texto dado al tono especificado.

Texto: {{{text}}}
Tono deseado: {{{tone}}}

Proporcione el texto ajustado:`,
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
