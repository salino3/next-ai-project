'use server';
/**
 * @fileOverview A GenAI tool that suggests complementary side dishes or beverages based on main course selections.
 *
 * - suggestMealPairings - A function that handles the meal pairing suggestion process.
 * - MealRecommendationInput - The input type for the suggestMealPairings function.
 * - MealRecommendationOutput - The return type for the suggestMealPairings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MealRecommendationInputSchema = z.object({
  mainCourses: z
    .array(z.string())
    .describe('An array of selected main course names (e.g., "Sushi Platter", "Pork Ramen", "Shrimp Tempura").'),
});
export type MealRecommendationInput = z.infer<typeof MealRecommendationInputSchema>;

const MealRecommendationOutputSchema = z.object({
  suggestions: z.object({
    sideDishes: z
      .array(z.string())
      .describe('An array of suggested complementary side dishes for the main courses.'),
    beverages: z
      .array(z.string())
      .describe('An array of suggested complementary beverages for the main courses.'),
  }),
});
export type MealRecommendationOutput = z.infer<typeof MealRecommendationOutputSchema>;

export async function suggestMealPairings(
  input: MealRecommendationInput
): Promise<MealRecommendationOutput> {
  return mealRecommendationFlow(input);
}

const mealRecommendationPrompt = ai.definePrompt({
  name: 'mealRecommendationPrompt',
  input: {schema: MealRecommendationInputSchema},
  output: {schema: MealRecommendationOutputSchema},
  prompt: `You are an expert Japanese food connoisseur and sommelier. Your task is to suggest complementary side dishes and beverages for a customer's selected main courses.

Consider the flavors, textures, and traditional pairings within Japanese cuisine to provide suggestions that enhance the dining experience.

Main courses selected by the customer:
{{#each mainCourses}}- {{{this}}}
{{/each}}

Based on these selections, please provide culturally appropriate and delicious suggestions for side dishes and beverages.`,
});

const mealRecommendationFlow = ai.defineFlow(
  {
    name: 'mealRecommendationFlow',
    inputSchema: MealRecommendationInputSchema,
    outputSchema: MealRecommendationOutputSchema,
  },
  async input => {
    const {output} = await mealRecommendationPrompt(input);
    return output!;
  }
);
