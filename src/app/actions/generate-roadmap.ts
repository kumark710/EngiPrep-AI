'use server';

import { generateRoadmap } from "@/ai/flows/generate-roadmap";
import { z } from 'zod';

const schema = z.object({
    engineeringField: z.string().min(3, { message: 'Engineering field must be at least 3 characters long.' }),
});

export async function handleGenerateRoadmap(
    prevState: { roadmap: string | null; error: string | null },
    formData: FormData
) {
    try {
        const parsed = schema.safeParse({
            engineeringField: formData.get('engineeringField'),
        });

        if (!parsed.success) {
            return { roadmap: null, error: parsed.error.errors[0].message };
        }

        const result = await generateRoadmap({ engineeringField: parsed.data.engineeringField });

        if (!result || !result.roadmap) {
            return { roadmap: null, error: 'Failed to generate roadmap. The AI model did not return a valid response.' };
        }

        return { roadmap: result.roadmap, error: null };
    } catch (error) {
        console.error('Error generating roadmap:', error);
        return { roadmap: null, error: 'An unexpected error occurred. Please try again later.' };
    }
}
