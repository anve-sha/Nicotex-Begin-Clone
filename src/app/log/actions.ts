'use server';

import { predictCravingTriggers, PredictCravingTriggersOutput } from "@/ai/flows/predict-craving-triggers";
import { z } from "zod";

export const cravingLogSchema = z.object({
    cravingLevel: z.string().min(1, 'Craving level is required.'),
    mood: z.string().min(1, 'Mood is required.'),
    activity: z.string().min(1, 'Activity is required.'),
    context: z.string().optional(),
});

export type CravingLogState = {
    message?: string;
    prediction?: PredictCravingTriggersOutput;
    error?: boolean;
}

export async function handleCravingLog(
    prevState: CravingLogState,
    formData: FormData,
): Promise<CravingLogState> {
    const validatedFields = cravingLogSchema.safeParse({
        cravingLevel: formData.get('cravingLevel'),
        mood: formData.get('mood'),
        activity: formData.get('activity'),
        context: formData.get('context'),
    });

    if (!validatedFields.success) {
        return {
            message: 'Invalid form data. Please check your inputs.',
            error: true,
        };
    }
    
    const { cravingLevel, mood, activity, context } = validatedFields.data;

    try {
        const loggedData = `Craving level was ${cravingLevel}. User was feeling ${mood} while ${activity}. Additional context: ${context || 'none'}`;
        
        const prediction = await predictCravingTriggers({ loggedData });

        return {
            message: 'Log processed successfully!',
            prediction: prediction,
            error: false,
        };
    } catch (e) {
        console.error(e);
        return {
            message: 'Failed to get prediction from AI. Please try again later.',
            error: true,
        };
    }
}
