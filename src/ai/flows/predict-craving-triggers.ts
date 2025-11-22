'use server';
/**
 * @fileOverview Predicts craving triggers based on user data and provides personalized interventions.
 *
 * - predictCravingTriggers - A function that predicts craving triggers and provides interventions.
 * - PredictCravingTriggersInput - The input type for the predictCravingTriggers function.
 * - PredictCravingTriggersOutput - The return type for the predictCravingTriggers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCravingTriggersInputSchema = z.object({
  loggedData: z.string().describe('User logged data including activities, mood, and context.'),
});
export type PredictCravingTriggersInput = z.infer<typeof PredictCravingTriggersInputSchema>;

const PredictCravingTriggersOutputSchema = z.object({
  predictedTriggers: z.array(z.string()).describe('A list of predicted craving triggers.'),
  personalizedInterventions: z.array(z.string()).describe('A list of personalized interventions to manage cravings.'),
});
export type PredictCravingTriggersOutput = z.infer<typeof PredictCravingTriggersOutputSchema>;

export async function predictCravingTriggers(input: PredictCravingTriggersInput): Promise<PredictCravingTriggersOutput> {
  return predictCravingTriggersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictCravingTriggersPrompt',
  input: {schema: PredictCravingTriggersInputSchema},
  output: {schema: PredictCravingTriggersOutputSchema},
  prompt: `Based on the user's logged data:

  {{loggedData}}

  Predict the user's craving triggers and suggest personalized interventions to manage those cravings. Provide the triggers in predictedTriggers and interventions in personalizedInterventions.
  `,
});

const predictCravingTriggersFlow = ai.defineFlow(
  {
    name: 'predictCravingTriggersFlow',
    inputSchema: PredictCravingTriggersInputSchema,
    outputSchema: PredictCravingTriggersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
