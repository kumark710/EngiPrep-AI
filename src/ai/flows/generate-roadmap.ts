// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An AI-powered roadmap generator for engineering students.
 *
 * - generateRoadmap - A function that generates a personalized study plan.
 * - GenerateRoadmapInput - The input type for the generateRoadmap function.
 * - GenerateRoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoadmapInputSchema = z.object({
  engineeringField: z
    .string()
    .describe('The engineering field for which to generate the roadmap.'),
});
export type GenerateRoadmapInput = z.infer<typeof GenerateRoadmapInputSchema>;

const GenerateRoadmapOutputSchema = z.object({
  roadmap: z
    .string()
    .describe(
      'A personalized study plan for the specified engineering field, including key topics, resources, and practice materials.'
    ),
});
export type GenerateRoadmapOutput = z.infer<typeof GenerateRoadmapOutputSchema>;

export async function generateRoadmap(input: GenerateRoadmapInput): Promise<GenerateRoadmapOutput> {
  return generateRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoadmapPrompt',
  input: {schema: GenerateRoadmapInputSchema},
  output: {schema: GenerateRoadmapOutputSchema},
  prompt: `You are an AI roadmap generator for engineering students.

  Based on the specified engineering field, create a personalized study plan that includes key topics, recommended resources, and practice materials to help students efficiently prepare for placements and interviews.

  Engineering Field: {{{engineeringField}}}
  Roadmap:`,
});

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: GenerateRoadmapInputSchema,
    outputSchema: GenerateRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
