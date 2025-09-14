// use server'

/**
 * @fileOverview Implements semantic search with reasoning to find AI tools and directories.
 *
 * - semanticSearchWithReasoning - A function that handles the semantic search process.
 * - SemanticSearchWithReasoningInput - The input type for the semanticSearchWithReasoning function.
 * - SemanticSearchWithReasoningOutput - The return type for the semanticSearchWithReasoning function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SemanticSearchWithReasoningInputSchema = z.object({
  query: z.string().describe('The natural language query to search for AI tools and directories.'),
});
export type SemanticSearchWithReasoningInput = z.infer<typeof SemanticSearchWithReasoningInputSchema>;

const SemanticSearchWithReasoningOutputSchema = z.object({
  results: z.array(z.string()).describe('A list of relevant AI tools and directories found based on the query.'),
  reasoning: z.string().describe('The reasoning process used to arrive at the search results.'),
});
export type SemanticSearchWithReasoningOutput = z.infer<typeof SemanticSearchWithReasoningOutputSchema>;

export async function semanticSearchWithReasoning(input: SemanticSearchWithReasoningInput): Promise<SemanticSearchWithReasoningOutput> {
  return semanticSearchWithReasoningFlow(input);
}

const semanticSearchPrompt = ai.definePrompt({
  name: 'semanticSearchPrompt',
  input: {schema: SemanticSearchWithReasoningInputSchema},
  output: {schema: SemanticSearchWithReasoningOutputSchema},
  prompt: `You are an AI assistant specializing in finding relevant AI tools and directories based on user queries.

  Based on the user's query, identify the key requirements and desired functionalities.
  Search for AI tools and directories that match these requirements.
  Provide a list of the most relevant tools and directories, along with a brief explanation of why they are suitable.

  Query: {{{query}}}

  Format your response as a JSON object with "results" (an array of tool and directory names) and "reasoning" (a string explaining the search process).
  `,
});

const semanticSearchWithReasoningFlow = ai.defineFlow(
  {
    name: 'semanticSearchWithReasoningFlow',
    inputSchema: SemanticSearchWithReasoningInputSchema,
    outputSchema: SemanticSearchWithReasoningOutputSchema,
  },
  async input => {
    const {output} = await semanticSearchPrompt(input);
    return output!;
  }
);
