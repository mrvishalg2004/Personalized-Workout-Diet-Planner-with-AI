'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  ArrowRight,
  User,
  HeartPulse,
  Salad,
  Loader2,
  Target,
  Clock,
  Dumbbell as DumbbellIcon,
  Wallet,
  Globe,
  Weight,
  PersonStanding,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { UserDataSchema, type UserData, type FullPlan } from '@/lib/types';
import { generatePlansAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

const totalSteps = 3;

interface DataCollectionFormProps {
  onPlanGenerated: (plan: FullPlan) => void;
}

export default function DataCollectionForm({ onPlanGenerated }: DataCollectionFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<UserData>({
    resolver: zodResolver(UserDataSchema),
    defaultValues: {
      gender: 'male',
      fitnessGoal: 'maintenance',
      activityLevel: 'moderately active',
      availableWorkoutResources: 'home',
      dietPreference: 'non-vegetarian',
    },
  });

  type FieldName = keyof UserData;

  const nextStep = async () => {
    const fieldsToValidate: FieldName[][] = [
      ['age', 'gender', 'height', 'weight'],
      ['fitnessGoal', 'activityLevel', 'workoutTimeAvailability', 'availableWorkoutResources'],
      ['dietPreference', 'culturalFoodPreference', 'monthlyDietBudget'],
    ];

    const isValid = await form.trigger(fieldsToValidate[step - 1]);
    if (isValid) {
      setStep((prev) => (prev < totalSteps ? prev + 1 : prev));
    }
  };

  const prevStep = () => {
    setStep((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const onSubmit = async (data: UserData) => {
    setIsSubmitting(true);
    const result = await generatePlansAction(data);
    setIsSubmitting(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: result.error,
      });
    } else if (result.plan) {
      toast({
        title: 'Success!',
        description: 'Your personalized plans have been generated.',
      });
      onPlanGenerated(result.plan);
    }
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Create Your Profile</CardTitle>
        <CardDescription>
          Tell us about yourself so our AI can create the perfect plan for you.
        </CardDescription>
        <Progress value={(step / totalSteps) * 100} className="mt-2" />
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in-0 duration-300">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary"><User /> Personal Information</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField control={form.control} name="age" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl><Input type="number" placeholder="e.g., 21" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="gender" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select your gender" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="height" render={({ field }) => (
                    <FormItem>
                       <FormLabel className="flex items-center gap-1">Height (cm) <PersonStanding className="h-4 w-4 text-muted-foreground" /></FormLabel>
                      <FormControl><Input type="number" placeholder="e.g., 175" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="weight" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-1">Weight (kg) <Weight className="h-4 w-4 text-muted-foreground" /></FormLabel>
                      <FormControl><Input type="number" placeholder="e.g., 70" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in-0 duration-300">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary"><HeartPulse /> Fitness Details</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="fitnessGoal" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-1">Fitness Goal <Target className="h-4 w-4 text-muted-foreground" /></FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="What's your primary goal?" /></SelectTrigger></FormControl>
                                <SelectContent>
                                <SelectItem value="weight loss">Weight Loss</SelectItem>
                                <SelectItem value="muscle gain">Muscle Gain</SelectItem>
                                <SelectItem value="maintenance">Maintenance</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="activityLevel" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Activity Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="How active are you?" /></SelectTrigger></FormControl>
                                <SelectContent>
                                <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                                <SelectItem value="lightly active">Lightly Active (light exercise/sports 1-3 days/week)</SelectItem>
                                <SelectItem value="moderately active">Moderately Active (moderate exercise/sports 3-5 days/week)</SelectItem>
                                <SelectItem value="very active">Very Active (hard exercise/sports 6-7 days a week)</SelectItem>
                                <SelectItem value="extra active">Extra Active (very hard exercise & physical job)</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="workoutTimeAvailability" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-1">Daily Workout Time <Clock className="h-4 w-4 text-muted-foreground" /></FormLabel>
                            <FormControl><Input placeholder="e.g., 30 minutes, 1 hour" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="availableWorkoutResources" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-1">Workout Resources <DumbbellIcon className="h-4 w-4 text-muted-foreground" /></FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Where do you work out?" /></SelectTrigger></FormControl>
                                <SelectContent>
                                <SelectItem value="home">Home</SelectItem>
                                <SelectItem value="gym">Gym</SelectItem>
                                <SelectItem value="no equipment">No Equipment</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in-0 duration-300">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary"><Salad /> Diet & Lifestyle</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="dietPreference" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Diet Preference</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="vegetarian" /></FormControl>
                                    <FormLabel className="font-normal">Vegetarian</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                    <FormControl><RadioGroupItem value="non-vegetarian" /></FormControl>
                                    <FormLabel className="font-normal">Non-Vegetarian</FormLabel>
                                </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="culturalFoodPreference" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-1">Cultural Food Preference <Globe className="h-4 w-4 text-muted-foreground" /></FormLabel>
                            <FormControl><Input placeholder="e.g., Indian, Local, Mediterranean" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="monthlyDietBudget" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-1">Monthly Diet Budget (INR) <Wallet className="h-4 w-4 text-muted-foreground" /></FormLabel>
                            <FormControl><Input type="number" placeholder="e.g., 8000" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={prevStep}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
            ) : <div />}

            {step < totalSteps ? (
              <Button type="button" onClick={nextStep}>
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Plan...
                  </>
                ) : (
                  'Generate My Plan'
                )}
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
