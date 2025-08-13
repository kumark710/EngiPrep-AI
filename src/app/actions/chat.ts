
'use server';

import { chat } from "@/ai/flows/chat";
import { z } from 'zod';

const schema = z.object({
    message: z.string(),
    image: z.string().optional(),
    history: z.array(z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({
            text: z.string(),
        })),
    }))
});

export async function handleChat(
    prevState: { reply: string | null; audio: string | null; error: string | null },
    formData: FormData
) {
    try {
        const message = (formData.get('message') as string) || '';
        const image = formData.get('image') as string | undefined;
        const historyString = formData.get('history') as string;
        const history = historyString ? JSON.parse(historyString) : [];

        const parsed = schema.safeParse({
            message,
            history,
            image,
        });

        if (!parsed.success) {
            return { reply: null, audio: null, error: parsed.error.errors[0].message };
        }

        if(!parsed.data.message && !parsed.data.image) {
            return { reply: null, audio: null, error: 'Message or image cannot be empty.' };
        }

        const result = await chat(parsed.data);

        if (!result || !result.reply) {
            return { reply: null, audio: null, error: 'The AI model did not return a valid response.' };
        }

        return { reply: result.reply, audio: result.audio ?? null, error: null };
    } catch (error) {
        console.error('Error in chat handler:', error);
        return { reply: null, audio: null, error: 'An unexpected error occurred. Please try again.' };
    }
}
