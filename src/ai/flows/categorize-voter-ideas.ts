'use server';
/**
 * @fileOverview A Genkit flow to categorize voter ideas into predefined themes.
 *
 * - categorizeVoterIdea - A function that handles the categorization of a voter's idea.
 * - CategorizeVoterIdeaInput - The input type for the categorizeVoterIdea function.
 * - CategorizeVoterIdeaOutput - The return type for the categorizeVoterIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeVoterIdeaInputSchema = z.object({
  idea: z.string().describe("The voter's submitted idea."),
});
export type CategorizeVoterIdeaInput = z.infer<typeof CategorizeVoterIdeaInputSchema>;

const CategorizeVoterIdeaOutputSchema = z.object({
  category: z
    .enum([
      'Infrastructure',
      'Education',
      'Healthcare',
      'Security',
      'Agriculture',
      'Economy',
      'Social Welfare',
      'Environment',
      'Other'
    ])
    .describe("The category of the voter's idea."),
});
export type CategorizeVoterIdeaOutput = z.infer<typeof CategorizeVoterIdeaOutputSchema>;

export async function categorizeVoterIdea(
  input: CategorizeVoterIdeaInput
): Promise<CategorizeVoterIdeaOutput> {
  return categorizeVoterIdeaFlow(input);
}

const categorizeVoterIdeaPrompt = ai.definePrompt({
  name: 'categorizeVoterIdeaPrompt',
  input: {schema: CategorizeVoterIdeaInputSchema},
  output: {schema: CategorizeVoterIdeaOutputSchema},
  prompt: `Categorize the following voter idea into one of these themes: 'Infrastructure', 'Education', 'Healthcare', 'Security', 'Agriculture', 'Economy', 'Social Welfare', 'Environment', 'Other'.

If none of the categories fit well, choose 'Other'.

Voter Idea: {{{idea}}}`,
});

const categorizeVoterIdeaFlow = ai.defineFlow(
  {
    name: 'categorizeVoterIdeaFlow',
    inputSchema: CategorizeVoterIdeaInputSchema,
    outputSchema: CategorizeVoterIdeaOutputSchema,
  },
  async (input) => {
    const {output} = await categorizeVoterIdeaPrompt(input);
    return output!;
  }
);
