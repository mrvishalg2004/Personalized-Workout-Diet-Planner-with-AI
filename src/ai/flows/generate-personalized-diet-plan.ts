'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized diet plans for students.
 *
 * The flow takes into account the user's dietary preferences, cultural habits, and budget constraints to create a daily meal plan with affordable and locally available food options.
 *
 * @exports generatePersonalizedDietPlan - An async function that calls the diet plan generation flow.
 * @exports GeneratePersonalizedDietPlanInput - The input type for the generatePersonalizedDietPlan function.
 * @exports GeneratePersonalizedDietPlanOutput - The return type for the generatePersonalizedDietPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedDietPlanInputSchema = z.object({
  dietPreference: z.enum(['vegetarian', 'non-vegetarian']).describe('Dietary preference of the student.'),
  culturalFoodPreference: z
    .string()
    .describe('Cultural food preference of the student (e.g., Indian, local).'),
  monthlyDietBudget: z.number().describe('Monthly budget for diet in USD.'),
  fitnessGoal: z
    .enum(['weight loss', 'muscle gain', 'maintenance'])
    .describe('Fitness goal of the student.'),
});
export type GeneratePersonalizedDietPlanInput = z.infer<
  typeof GeneratePersonalizedDietPlanInputSchema
>;

const GeneratePersonalizedDietPlanOutputSchema = z.object({
  dailyMealPlan: z.string().describe('A personalized daily meal plan.'),
});
export type GeneratePersonalizedDietPlanOutput = z.infer<
  typeof GeneratePersonalizedDietPlanOutputSchema
>;

export async function generatePersonalizedDietPlan(
  input: GeneratePersonalizedDietPlanInput
): Promise<GeneratePersonalizedDietPlanOutput> {
  return generatePersonalizedDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedDietPlanPrompt',
  input: {schema: GeneratePersonalizedDietPlanInputSchema},
  output: {schema: GeneratePersonalizedDietPlanOutputSchema},
  prompt: `You are a personal nutritionist creating a personalized daily diet plan for a student.

  Consider the following information about the student:
  - Diet Preference: {{{dietPreference}}}
  - Cultural Food Preference: {{{culturalFoodPreference}}}
  - Monthly Diet Budget: ${{{monthlyDietBudget}}} USD
  - Fitness Goal: {{{fitnessGoal}}}

  Create a daily meal plan (breakfast, lunch, dinner, snacks) with affordable and locally available food items, considering the student's dietary preferences and cultural habits.
  Provide a plan that is budget-optimized and includes nutritional balance explanations. Make sure it is safe and practical for beginners.
  The meal plan should be clearly structured and easy to follow.
  `,
});

const generatePersonalizedDietPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedDietPlanFlow',
    inputSchema: GeneratePersonalizedDietPlanInputSchema,
    outputSchema: GeneratePersonalizedDietPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
