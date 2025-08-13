'use server';

import { chat } from "@/ai/flows/chat";
import { z } from 'zod';

const schema = z.object({
    message: z.string().min(1, { message: 'Message cannot be empty.' }),
    history: z.array(z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({
            text: z.string(),
        })),
    }))
});

export async function handleChat(
    prevState: { reply: string | null; error: string | null },
    formData: FormData
) {
    try {
        const message = formData.get('message') as string;
        const historyString = formData.get('history') as string;
        const history = historyString ? JSON.parse(historyString) : [];

        const parsed = schema.safeParse({
            message,
            history,
        });

        if (!parsed.success) {
            return { reply: null, error: parsed.error.errors[0].message };
        }

        const result = await chat(parsed.data);

        if (!result || !result.reply) {
            return { reply: null, error: 'The AI model did not return a valid response.' };
        }

        return { reply: result.reply, error: null };
    } catch (error) {
        console.error('Error in chat handler:', error);
        return { reply: null, error: 'An unexpected error occurred. Please try again.' };
    }
}
