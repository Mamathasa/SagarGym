export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  age: number;
  height: number;
  weight: number;
  fitnessGoal: string;
  enrollmentDate: string;
  plans: UserPlan[];
}

export interface UserPlan {
  id: string;
  type: 'workout' | 'nutrition' | 'supplement';
  planId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'upcoming';
}

export interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  duration: string;
  frequency: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  image: string;
  videoId: string;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  duration: string;
  description: string;
}

export interface NutritionPlan {
  id: string;
  title: string;
  description: string;
  duration: string;
  mealCount: number;
  image: string;
  meals: Meal[];
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
}

export interface SupplementPlan {
  id: string;
  name: string;
  description: string;
  duration: string;
  benefits: string[];
  image: string;
  dosage: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  role: string;
  message: string;
  rating: number;
}
