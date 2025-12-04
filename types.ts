export enum DietaryMode {
  Meat = 'Meat',
  Dairy = 'Dairy',
  Parve = 'Parve',
}

export enum MealType {
  Breakfast = 'Breakfast',
  Lunch = 'Lunch',
  Dinner = 'Dinner',
  Snack = 'Snack',
  PostWorkout = 'Post-workout',
  Leftovers = 'Leftovers',
  OnTheGo = 'On-the-go',
  MotzeiShabbos = 'Motzei Shabbos',
  PreNightOut = 'Pre-night-out',
}

export enum TimeAvailable {
  SevenMin = '7 min (Zero Prep)',
  TenMin = '10 min (Basic Prep)',
  FifteenMin = '15 min (Light Cooking)',
  TwentyPlus = '20+ min (Relaxed)',
}

export enum WorkoutIntensity {
  None = 'None',
  Light = 'Light (Walk/Yoga)',
  Intense = 'Intense (Cardio/Weights)',
  Night = 'Night Workout',
}

export interface UserProfile {
  age: string;
  height: string;
  weight: string;
  cookingComfort: 'Low' | 'Medium' | 'High';
  appliances: string[];
  dislikes: string;
  pantryStaples: string;
  likedMeals: string[];
  dislikedMeals: string[];
}

export interface MealRequest {
  mealType: MealType;
  dietaryMode: DietaryMode;
  timeAvailable: TimeAvailable;
  mood: string;
  workout: WorkoutIntensity;
  currentIngredients: string;
  dailyIntake: string;
  dailyIntakeAudio: string | null; // Base64 string
}

export interface GeneratedMeal {
  name: string;
  whyItWorks: string;
  prepTime: string;
  ingredients: string[];
  steps: string[];
}

export interface MealResponse {
  greeting: string;
  meals: GeneratedMeal[];
}