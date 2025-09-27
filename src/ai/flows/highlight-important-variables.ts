'use server';

/**
 * @fileOverview Identifies and highlights important variables in a given code snippet.
 *
 * - highlightImportantVariables - A function that takes code as input and returns a list of important variables to highlight.
 * - HighlightImportantVariablesInput - The input type for the highlightImportantVariables function.
 * - HighlightImportantVariablesOutput - The return type for the highlightImportantVariables function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightImportantVariablesInputSchema = z.object({
  code: z
    .string()
    .describe('The code to analyze for important variables.'),
  language: z.enum(['javascript', 'python']).describe('The programming language of the code.'),
});
export type HighlightImportantVariablesInput = z.infer<
  typeof HighlightImportantVariablesInputSchema
>;

const HighlightImportantVariablesOutputSchema = z.object({
  variables: z
    .array(z.string())
    .describe('A list of important variable names to highlight.'),
});
export type HighlightImportantVariablesOutput = z.infer<
  typeof HighlightImportantVariablesOutputSchema
>;

export async function highlightImportantVariables(
  input: HighlightImportantVariablesInput
): Promise<HighlightImportantVariablesOutput> {
  return highlightImportantVariablesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highlightImportantVariablesPrompt',
  input: {schema: HighlightImportantVariablesInputSchema},
  output: {schema: HighlightImportantVariablesOutputSchema},
  prompt: `You are an expert software engineer who can identify important variables in code.

  Given the following {{language}} code, identify the variables that are most important to understand the algorithm's logic.
  These are typically variables that are used in comparisons, calculations, or that control the flow of the algorithm.
  Return a JSON array containing only the names of these variables.

  Code:
  {{code}}`,
});

const highlightImportantVariablesFlow = ai.defineFlow(
  {
    name: 'highlightImportantVariablesFlow',
    inputSchema: HighlightImportantVariablesInputSchema,
    outputSchema: HighlightImportantVariablesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
