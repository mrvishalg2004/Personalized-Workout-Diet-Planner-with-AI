'use server';

import { generatePersonalizedDietPlan } from '@/ai/flows/generate-personalized-diet-plan';
import { generatePersonalizedWorkoutPlan } from '@/ai/flows/generate-personalized-workout-plan';
import { UserDataSchema, type UserData, type FullPlan } from '@/lib/types';

/**
 * Server action to generate personalized workout and diet plans.
 * @param data The user's profile and fitness data.
 * @returns An object containing the generated plans or an error message.
 */
export async function generatePlansAction(
  data: UserData
): Promise<{ plan?: FullPlan; error?: string }> {
  const validatedFields = UserDataSchema.safeParse(data);

  if (!validatedFields.success) {
    console.error('Validation Error:', validatedFields.error.flatten().fieldErrors);
    return { error: 'Invalid data provided. Please check your inputs and try again.' };
  }

  try {
    // Call the AI flows in parallel to generate both plans simultaneously
    const [workoutPlan, dietPlan] = await Promise.all([
      generatePersonalizedWorkoutPlan(validatedFields.data),
      generatePersonalizedDietPlan(validatedFields.data),
    ]);

    if (!workoutPlan?.weeklyWorkoutSchedule || !dietPlan?.dailyMealPlan) {
      throw new Error('AI generation returned incomplete data.');
    }

    return {
      plan: { workoutPlan, dietPlan },
    };
  } catch (error) {
    console.error('AI Generation Error:', error);
    return {
      error: 'An unexpected error occurred while generating your plans. The AI may be busy. Please try again in a moment.',
    };
  }
}
