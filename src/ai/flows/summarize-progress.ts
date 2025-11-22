'use server';

/**
 * @fileOverview Summarizes the user's progress in quitting, highlighting key milestones and improvements in health metrics.
 *
 * - summarizeProgress - A function that generates a summary of the user's progress.
 * - SummarizeProgressInput - The input type for the summarizeProgress function.
 * - SummarizeProgressOutput - The return type for the summarizeProgress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProgressInputSchema = z.object({
  daysQuitting: z.number().describe('The number of days the user has been quitting.'),
  cigarettesAvoided: z.number().describe('The number of cigarettes the user has avoided.'),
  moneySaved: z.number().describe('The amount of money the user has saved.'),
  healthImprovements: z.string().describe('A summary of the user\'s health improvements.'),
  achievements: z.string().describe('A summary of the user\'s achievements.'),
});
export type SummarizeProgressInput = z.infer<typeof SummarizeProgressInputSchema>;

const SummarizeProgressOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s progress in quitting.'),
});
export type SummarizeProgressOutput = z.infer<typeof SummarizeProgressOutputSchema>;

export async function summarizeProgress(input: SummarizeProgressInput): Promise<SummarizeProgressOutput> {
  return summarizeProgressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeProgressPrompt',
  input: {schema: SummarizeProgressInputSchema},
  output: {schema: SummarizeProgressOutputSchema},
  prompt: `Summarize the user\'s progress in quitting, highlighting key milestones and improvements in their health metrics to keep them motivated.

Days Quitting: {{daysQuitting}}
Cigarettes Avoided: {{cigarettesAvoided}}
Money Saved: {{moneySaved}}
Health Improvements: {{healthImprovements}}
Achievements: {{achievements}}`,
});

const summarizeProgressFlow = ai.defineFlow(
  {
    name: 'summarizeProgressFlow',
    inputSchema: SummarizeProgressInputSchema,
    outputSchema: SummarizeProgressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
