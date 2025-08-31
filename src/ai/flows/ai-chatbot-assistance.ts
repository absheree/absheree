'use server';

/**
 * @fileOverview Implements the AI Chatbot Assistance flow for the Absheree application.
 *
 * This file defines the `aiChatbotAssistance` function, which allows users to interact with an AI chatbot
 * (Absheree) for fashion advice, answers to questions, and assistance with purchases.
 *
 * @exports aiChatbotAssistance - The main function to interact with the AI chatbot.
 * @exports AIChatbotAssistanceInput - The input type for the aiChatbotAssistance function.
 * @exports AIChatbotAssistanceOutput - The output type for the aiChatbotAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotAssistanceInputSchema = z.object({
  message: z.string().describe('The user message to the AI chatbot.'),
});
export type AIChatbotAssistanceInput = z.infer<typeof AIChatbotAssistanceInputSchema>;

const AIChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The AI chatbot response to the user message.'),
});
export type AIChatbotAssistanceOutput = z.infer<typeof AIChatbotAssistanceOutputSchema>;

export async function aiChatbotAssistance(input: AIChatbotAssistanceInput): Promise<AIChatbotAssistanceOutput> {
  return aiChatbotAssistanceFlow(input);
}

const aiChatbotAssistancePrompt = ai.definePrompt({
  name: 'aiChatbotAssistancePrompt',
  input: {schema: AIChatbotAssistanceInputSchema},
  output: {schema: AIChatbotAssistanceOutputSchema},
  prompt: `You are Absheree, a helpful AI chatbot assistant for a modest fashion shopping website. 
You provide fashion advice, answer questions, and assist with purchases.

User message: {{{message}}}

Response:`,  
});

const aiChatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'aiChatbotAssistanceFlow',
    inputSchema: AIChatbotAssistanceInputSchema,
    outputSchema: AIChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await aiChatbotAssistancePrompt(input);
    return output!;
  }
);
