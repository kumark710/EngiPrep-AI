'use server';

/**
 * @fileOverview A conversational AI flow for the chatbot.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatInputSchema = z.object({
    history: z.array(z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({
            text: z.string(),
        })),
    })).describe('The conversation history.'),
    message: z.string().describe('The user\'s latest message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  reply: z.string().describe('The AI\'s response.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { history, message } = input;
    const model = ai.getModel('googleai/gemini-2.0-flash');

    const response = await model.generate({
      system: `You are EngiPrep AI, a helpful assistant for engineering students.
      Your goal is to provide clear, concise, and accurate information to help students with their studies, career preparation, and any questions they have about engineering.
      You should be friendly, encouraging, and professional.`,
      history: history,
      prompt: message,
    });

    return {
      reply: response.text,
    };
  }
);
