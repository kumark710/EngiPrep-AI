'use server';

/**
 * @fileOverview A conversational AI flow for the chatbot with voice and image support.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';


const ChatHistoryItemSchema = z.object({
    role: z.enum(['user', 'model']),
    content: z.array(z.object({
        text: z.string(),
    })),
});

const ChatInputSchema = z.object({
    history: z.array(ChatHistoryItemSchema).describe('The conversation history.'),
    message: z.string().describe("The user's latest message."),
    image: z.string().optional().describe("An optional image uploaded by the user, as a data URI."),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  reply: z.string().describe("The AI's response."),
  audio: z.string().optional().describe('The audio version of the reply, as a data URI.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}


async function toWav(
    pcmData: Buffer,
    channels = 1,
    rate = 24000,
    sampleWidth = 2
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const writer = new wav.Writer({
        channels,
        sampleRate: rate,
        bitDepth: sampleWidth * 8,
      });
  
      let bufs: any[] = [];
      writer.on('error', reject);
      writer.on('data', function (d) {
        bufs.push(d);
      });
      writer.on('end', function () {
        resolve(Buffer.concat(bufs).toString('base64'));
      });
  
      writer.write(pcmData);
      writer.end();
    });
}


const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { history, message, image } = input;
    const model = ai.getModel('googleai/gemini-2.0-flash');

    const prompt: any[] = [{ text: message }];
    if (image) {
        prompt.push({ media: { url: image } });
    }

    const response = await model.generate({
      system: `You are EngiPrep AI, a helpful assistant for engineering students.
      Your goal is to provide clear, concise, and accurate information to help students with their studies, career preparation, and any questions they have about engineering.
      If an image is provided, analyze it and incorporate it into your response.
      You should be friendly, encouraging, and professional.`,
      history: history,
      prompt: prompt,
    });

    const textReply = response.text;

    try {
        const { media } = await ai.generate({
            model: googleAI.model('gemini-2.5-flash-preview-tts'),
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Algenib' },
                },
              },
            },
            prompt: textReply,
        });

        if (!media) {
            throw new Error('no media returned from TTS model');
        }

        const audioBuffer = Buffer.from(
            media.url.substring(media.url.indexOf(',') + 1),
            'base64'
        );
        const wavBase64 = await toWav(audioBuffer);
        const audioDataUri = `data:audio/wav;base64,${wavBase64}`;

        return {
            reply: textReply,
            audio: audioDataUri,
        };

    } catch (e) {
        console.error("Failed to generate audio, returning text only.", e);
        // If TTS fails, we still want to return the text response.
         return {
            reply: textReply
        };
    }
  }
);
