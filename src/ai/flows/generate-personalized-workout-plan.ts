'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized workout plans.
 *
 * The flow takes user input such as fitness level, available time, and workout resources
 * to create a tailored weekly workout schedule.
 *
 * @file        src/ai/flows/generate-personalized-workout-plan.ts
 * @exports   generatePersonalizedWorkoutPlan - The main function to trigger the workout plan generation flow.
 * @exports   PersonalizedWorkoutPlanInput - The input type for the flow.
 * @exports   PersonalizedWorkoutPlanOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutPlanInputSchema = z.object({
  fitnessGoal: z.string().describe('The user\'s fitness goal (weight loss, muscle gain, maintenance).'),
  activityLevel: z.string().describe('The user\'s current activity level (sedentary, lightly active, moderately active, very active, extra active).'),
  workoutTimeAvailability: z.string().describe('The amount of time the user has available for workouts each day (e.g., 30 minutes, 1 hour, etc.).'),
  availableWorkoutResources: z.string().describe('The workout resources available to the user (home, gym, no equipment).'),
  age: z.number().describe('The age of the user.'),
  gender: z.string().describe('The gender of the user.'),
  height: z.number().describe('The height of the user in cm.'),
  weight: z.number().describe('The weight of the user in kg.'),
});
export type PersonalizedWorkoutPlanInput = z.infer<
  typeof PersonalizedWorkoutPlanInputSchema
>;

const PersonalizedWorkoutPlanOutputSchema = z.object({
  weeklyWorkoutSchedule: z
    .string()
    .describe('A personalized weekly workout schedule.'),
  disclaimer: z
    .string()
    .optional()
    .describe(
      'Disclaimer that the workout is not medical advice and to consult a doctor before starting.'
    ),
});
export type PersonalizedWorkoutPlanOutput = z.infer<
  typeof PersonalizedWorkoutPlanOutputSchema
>;

export async function generatePersonalizedWorkoutPlan(
  input: PersonalizedWorkoutPlanInput
): Promise<PersonalizedWorkoutPlanOutput> {
  return personalizedWorkoutPlanFlow(input);
}

const workoutPlanPrompt = ai.definePrompt({
  name: 'workoutPlanPrompt',
  input: {schema: PersonalizedWorkoutPlanInputSchema},
  output: {schema: PersonalizedWorkoutPlanOutputSchema},
  prompt: `You are an AI fitness assistant that creates personalized workout plans based on user input.

  Consider the user's fitness goal, activity level, workout time availability, and available resources to generate a weekly workout schedule.
  Ensure the workout plan is safe and effective for beginners.
  Provide clear instructions and safety precautions.
  Remember the user is a student, so keep the plan practical and avoid overly strenuous exercises.

  Fitness Goal: {{{fitnessGoal}}}
  Activity Level: {{{activityLevel}}}
  Workout Time Availability: {{{workoutTimeAvailability}}}
  Available Workout Resources: {{{availableWorkoutResources}}}
  Age: {{{age}}}
  Gender: {{{gender}}}
  Height: {{{height}}} cm
  Weight: {{{weight}}} kg

  Here's the workout plan:
  `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const personalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutPlanFlow',
    inputSchema: PersonalizedWorkoutPlanInputSchema,
    outputSchema: PersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await workoutPlanPrompt(input);
    return output!;
  }
);
