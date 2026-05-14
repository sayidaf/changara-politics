'use server';
/**
 * @fileOverview A Genkit flow for summarizing voter grievances from a specific village.
 *
 * - summarizeVillageGrievances - A function that processes a list of voter ideas to summarize key grievances and common sentiments.
 * - SummarizeVillageGrievancesInput - The input type for the summarizeVillageGrievances function.
 * - SummarizeVillageGrievancesOutput - The return type for the summarizeVillageGrievances function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeVillageGrievancesInputSchema = z.object({
  villageName: z.string().describe('The name of the village for which grievances are being summarized.').optional(),
  grievances: z.array(z.string()).describe('A list of individual voter ideas or grievances from the village.'),
});
export type SummarizeVillageGrievancesInput = z.infer<typeof SummarizeVillageGrievancesInputSchema>;

const SummarizeVillageGrievancesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the key grievances and common sentiments expressed by voters in the village.'),
});
export type SummarizeVillageGrievancesOutput = z.infer<typeof SummarizeVillageGrievancesOutputSchema>;

export async function summarizeVillageGrievances(input: SummarizeVillageGrievancesInput): Promise<SummarizeVillageGrievancesOutput> {
  return summarizeVillageGrievancesFlow(input);
}

const summarizeVillageGrievancesPrompt = ai.definePrompt({
  name: 'summarizeVillageGrievancesPrompt',
  input: { schema: SummarizeVillageGrievancesInputSchema },
  output: { schema: SummarizeVillageGrievancesOutputSchema },
  prompt: `You are an AI assistant tasked with summarizing voter feedback from a specific village for a political candidate.

Your goal is to identify and concisely summarize the key grievances and common sentiments expressed by the voters. Focus on actionable insights.

${'{{#if villageName}}'}Summarize the grievances for the village: {{{villageName}}}.

${'{{/if}}'}Grievances to summarize:
${'{{#each grievances}}'}- {{{this}}}
${'{{/each}}'}

Provide a summary that includes:
1. The most prevalent issues or challenges mentioned.
2. Any common positive or negative sentiments.
3. Potential areas where the candidate can focus their messaging or solutions.

Format your response as a single, coherent summary.`, // Using Handlebars for conditional villageName
});

const summarizeVillageGrievancesFlow = ai.defineFlow(
  {
    name: 'summarizeVillageGrievancesFlow',
    inputSchema: SummarizeVillageGrievancesInputSchema,
    outputSchema: SummarizeVillageGrievancesOutputSchema,
  },
  async (input) => {
    const { output } = await summarizeVillageGrievancesPrompt(input);
    return output!;
  }
);
