'use server';
/**
 * @fileOverview Traces the execution of Python code and generates a step-by-step execution trace.
 *
 * - tracePythonCode - A function that takes Python code and input, and returns an execution trace.
 * - TracePythonCodeInput - The input type for the tracePythonCode function.
 * - ExecutionTraceSchema - The Zod schema for the ExecutionTrace type.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExecutionStepSchema = z.object({
  line: z.number().describe('The line number in the code being executed.'),
  variables: z
    .record(z.any())
    .describe(
      'A map of variable names to their values at this step. Include only important variables.'
    ),
  data: z
    .record(z.any())
    .describe(
      'A map of data structures (like arrays, stacks, etc.) to their state at this step.'
    ),
  action: z.string().optional().describe('A brief description of the action being performed.'),
  highlightedLineContent: z
    .string()
    .describe('The exact content of the highlighted line of code.'),
});

const ExecutionTraceSchema = z.object({
  steps: z
    .array(ExecutionStepSchema)
    .describe('An array of execution steps.'),
  result: z.any().describe('The final result returned by the algorithm.'),
});

export type ExecutionTrace = z.infer<typeof ExecutionTraceSchema>;

const TracePythonCodeInputSchema = z.object({
  code: z.string().describe('The Python code to trace.'),
  input: z.string().describe('The JSON string input for the function.'),
});
export type TracePythonCodeInput = z.infer<typeof TracePythonCodeInputSchema>;

export async function tracePythonCode(
  input: TracePythonCodeInput
): Promise<ExecutionTrace> {
  return tracePythonCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tracePythonCodePrompt',
  input: { schema: TracePythonCodeInputSchema },
  output: { schema: ExecutionTraceSchema },
  prompt: `You are an expert Python execution tracer. Given the Python code and a JSON input, trace the execution step-by-step.
  For each step, provide the line number, the state of important variables, and the state of any relevant data structures.
  Provide a clear action description for each step.
  The final result should be the value returned by the function.
  
  The user can't actually run python code, so you must simulate the execution and provide a valid trace.
  For tree structures in the input, you need to mentally construct the tree from the input array representation (level-order traversal, null for empty nodes).
  
  Code:
  \`\`\`python
  {{code}}
  \`\`\`

  Input:
  \`\`\`json
  {{input}}
  \`\`\`

  Produce a JSON object that conforms to the ExecutionTrace schema.
  The 'data' field in each step should contain the state of data structures like the tree being traversed (if applicable), stacks, arrays, etc.
  The 'variables' field should contain scalar values like loop counters, current values, temporary results, etc.
  `,
});

const tracePythonCodeFlow = ai.defineFlow(
  {
    name: 'tracePythonCodeFlow',
    inputSchema: TracePythonCodeInputSchema,
    outputSchema: ExecutionTraceSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
