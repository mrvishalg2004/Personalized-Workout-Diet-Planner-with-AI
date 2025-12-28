import { z } from 'zod';

// Schema for the data collection form
export const UserDataSchema = z.object({
  age: z.coerce.number().min(16, 'You must be at least 16 years old.').max(100),
  gender: z.enum(['male', 'female', 'other']),
  height: z.coerce.number().min(100, 'Height in cm (e.g., 175).').max(250),
  weight: z.coerce.number().min(30, 'Weight in kg (e.g., 70).').max(300),
  fitnessGoal: z.enum(['weight loss', 'muscle gain', 'maintenance']),
  activityLevel: z.enum([
    'sedentary',
    'lightly active',
    'moderately active',
    'very active',
    'extra active',
  ]),
  workoutTimeAvailability: z.string().min(1, 'Please specify your available time.'),
  availableWorkoutResources: z.enum(['home', 'gym', 'no equipment']),
  dietPreference: z.enum(['vegetarian', 'non-vegetarian']),
  culturalFoodPreference: z.string().min(1, 'Please specify your food preference.'),
  monthlyDietBudget: z.coerce.number().min(1, 'Please enter your monthly budget.'),
});

export type UserData = z.infer<typeof UserDataSchema>;

// Schema for the AI output from flows
export type WorkoutPlan = {
  weeklyWorkoutSchedule: string;
  disclaimer?: string;
};

export type DietPlan = {
  dailyMealPlan: string;
};

export type FullPlan = {
  workoutPlan: WorkoutPlan;
  dietPlan: DietPlan;
};
