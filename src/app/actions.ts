'use server';

import { generateOutfit, OutfitGenerationInput } from '@/ai/flows/ai-outfit-generation';
import { aiChatbotAssistance, AIChatbotAssistanceInput } from '@/ai/flows/ai-chatbot-assistance';

export async function generateOutfitAction(input: OutfitGenerationInput) {
  try {
    const result = await generateOutfit(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate outfit. Please try again.' };
  }
}

export async function chatbotAssistanceAction(input: AIChatbotAssistanceInput) {
  try {
    const result = await aiChatbotAssistance(input);
    return result;
  } catch (error) {
    console.error(error);
    return { error: 'Sorry, I am having trouble responding. Please try again.' };
  }
}
