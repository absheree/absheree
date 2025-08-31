'use server';
/**
 * @fileOverview AI-powered outfit generation flow.
 *
 * - generateOutfit - A function that suggests outfits based on user preferences.
 * - OutfitGenerationInput - The input type for the generateOutfit function.
 * - OutfitGenerationOutput - The return type for the generateOutfit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutfitGenerationInputSchema = z.object({
  style: z.string().describe('The desired style of the outfit (e.g., casual, formal, business).'),
  color: z.string().describe('The preferred color scheme for the outfit (e.g., neutral, vibrant, monochromatic).'),
  occasion: z.string().describe('The occasion for which the outfit is intended (e.g., party, work, date).'),
  availableItems: z.array(z.string()).optional().describe('List of available clothing items to include in the outfit, if any.')
});
export type OutfitGenerationInput = z.infer<typeof OutfitGenerationInputSchema>;

const OutfitGenerationOutputSchema = z.object({
  outfitSuggestion: z.string().describe('A description of the suggested outfit.'),
  reasoning: z.string().describe('The AI reasoning behind the outfit suggestion, explaining why it fits the specified preferences.'),
});
export type OutfitGenerationOutput = z.infer<typeof OutfitGenerationOutputSchema>;

export async function generateOutfit(input: OutfitGenerationInput): Promise<OutfitGenerationOutput> {
  return outfitGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'outfitGenerationPrompt',
  input: {schema: OutfitGenerationInputSchema},
  output: {schema: OutfitGenerationOutputSchema},
  prompt: `You are a personal fashion stylist. A user is looking for an outfit suggestion based on their preferences.

  Style: {{{style}}}
  Color Scheme: {{{color}}}
  Occasion: {{{occasion}}}
  Available Items: {{#if availableItems}}{{{availableItems}}}{{else}}None{{/if}}

  Suggest an outfit that fits these preferences, explaining your reasoning. Include specific clothing items and accessories. Be specific.  If there are available items, prioritize those.  If there are no available items, feel free to suggest anything. Assume the user is dressing modestly.
  Format the response as follows:

  Outfit Suggestion: [Description of the outfit]
  Reasoning: [Explanation of why the outfit works for the specified preferences]`,
});

const outfitGenerationFlow = ai.defineFlow(
  {
    name: 'outfitGenerationFlow',
    inputSchema: OutfitGenerationInputSchema,
    outputSchema: OutfitGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
