import type { WorkoutPlan, NutritionPlan, SupplementPlan, Testimonial } from '../types';

export const workoutPlans: WorkoutPlan[] = [
  {
    id: 'workout_1',
    title: 'Full Body Strength',
    description: 'Complete full body workout program designed to build muscle and increase strength',
    duration: '3 months',
    frequency: '4 days/week',
    difficulty: 'beginner',
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    videoId: 'dQw4w9WgXcQ',
    exercises: [
      {
        id: 'ex_1',
        name: 'Bench Press',
        sets: 4,
        reps: 8,
        duration: '1 min rest',
        description: 'Push the bar straight up from chest level'
      },
      {
        id: 'ex_2',
        name: 'Squats',
        sets: 4,
        reps: 10,
        duration: '1.5 min rest',
        description: 'Go down until thighs are parallel to ground'
      },
      {
        id: 'ex_3',
        name: 'Deadlifts',
        sets: 3,
        reps: 6,
        duration: '2 min rest',
        description: 'Keep back straight, pull from ground to hip level'
      },
    ]
  },
  {
    id: 'workout_2',
    title: 'Cardio & Fat Loss',
    description: 'High-intensity cardio program for maximum fat burning and endurance',
    duration: '2 months',
    frequency: '5 days/week',
    difficulty: 'intermediate',
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    videoId: 'dQw4w9WgXcQ',
    exercises: [
      {
        id: 'ex_4',
        name: 'Running',
        sets: 1,
        reps: 0,
        duration: '30 mins',
        description: 'Steady pace cardio training'
      },
      {
        id: 'ex_5',
        name: 'Jump Rope',
        sets: 3,
        reps: 0,
        duration: '2 mins each',
        description: 'High-intensity jump rope training'
      },
    ]
  },
  {
    id: 'workout_3',
    title: 'Muscle Building Advanced',
    description: 'Advanced muscle building program for experienced lifters',
    duration: '6 months',
    frequency: '6 days/week',
    difficulty: 'advanced',
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    videoId: 'dQw4w9WgXcQ',
    exercises: [
      {
        id: 'ex_6',
        name: 'Incline Dumbbell Press',
        sets: 4,
        reps: 8,
        duration: '1 min rest',
        description: 'Set bench to incline, press dumbbells up'
      },
      {
        id: 'ex_7',
        name: 'Barbell Rows',
        sets: 4,
        reps: 8,
        duration: '1.5 min rest',
        description: 'Pull bar to chest level with controlled motion'
      },
    ]
  },
];

export const nutritionPlans: NutritionPlan[] = [
  {
    id: 'nutrition_1',
    title: 'High Protein Lean',
    description: 'High protein diet focused on muscle building with minimal fat',
    duration: '3 months',
    mealCount: 5,
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    meals: [
      {
        id: 'meal_1',
        name: 'Grilled Chicken Breast with Quinoa',
        calories: 450,
        protein: 45,
        carbs: 35,
        fat: 8,
        description: 'Lean protein source with complex carbs'
      },
      {
        id: 'meal_2',
        name: 'Egg White Omelet with Vegetables',
        calories: 250,
        protein: 30,
        carbs: 15,
        fat: 3,
        description: 'Light breakfast high in protein'
      },
      {
        id: 'meal_3',
        name: 'Salmon with Sweet Potato',
        calories: 550,
        protein: 40,
        carbs: 45,
        fat: 15,
        description: 'Omega-3 rich meal for recovery'
      },
      {
        id: 'meal_4',
        name: 'Protein Shake',
        calories: 200,
        protein: 25,
        carbs: 20,
        fat: 2,
        description: 'Quick protein between meals'
      },
      {
        id: 'meal_5',
        name: 'Turkey Breast with Brown Rice',
        calories: 480,
        protein: 48,
        carbs: 40,
        fat: 6,
        description: 'Evening meal for muscle recovery'
      },
    ]
  },
  {
    id: 'nutrition_2',
    title: 'Balanced Diet Plan',
    description: 'Well-balanced nutrition for overall health and fitness',
    duration: '2 months',
    mealCount: 4,
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    meals: [
      {
        id: 'meal_6',
        name: 'Oatmeal with Berries',
        calories: 350,
        protein: 12,
        carbs: 55,
        fat: 8,
        description: 'Fiber-rich breakfast to start your day'
      },
      {
        id: 'meal_7',
        name: 'Grilled Fish with Vegetables',
        calories: 400,
        protein: 35,
        carbs: 25,
        fat: 12,
        description: 'Balanced lunch with nutrients'
      },
    ]
  },
];

export const supplementPlans: SupplementPlan[] = [
  {
    id: 'supplement_1',
    name: 'Whey Protein Premium',
    description: 'High-quality whey protein isolate for muscle recovery and growth',
    duration: '3 months',
    benefits: ['Muscle Recovery', 'Increased Protein Intake', 'Better Workout Results', 'Enhanced Metabolism'],
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    dosage: '1-2 scoops daily mixed with water or milk'
  },
  {
    id: 'supplement_2',
    name: 'Creatine Monohydrate',
    description: 'Proven supplement for strength and muscle mass gains',
    duration: '6 months',
    benefits: ['Increased Strength', 'Muscle Gains', 'ATP Production', 'Endurance'],
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    dosage: '5g daily, consistent intake recommended'
  },
  {
    id: 'supplement_3',
    name: 'BCAA Complex',
    description: 'Branched-chain amino acids for muscle preservation and recovery',
    duration: '3 months',
    benefits: ['Muscle Preservation', 'Reduced Fatigue', 'Faster Recovery', 'Endurance'],
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    dosage: '5-10g before or after workout'
  },
  {
    id: 'supplement_4',
    name: 'Multivitamin Plus',
    description: 'Complete micronutrient support for overall health',
    duration: '3 months',
    benefits: ['Immune Support', 'Energy Boost', 'Nutrient Balance', 'Overall Health'],
    image: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    dosage: '1 tablet daily with meals'
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'test_1',
    name: 'Rajesh Kumar',
    avatar: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    role: 'Student',
    message: 'Sagar\'s training program transformed my body completely. Lost 15 kg in 3 months!',
    rating: 5
  },
  {
    id: 'test_2',
    name: 'Priya Sharma',
    avatar: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    role: 'Corporate Professional',
    message: 'Best investment for my health. The personalized nutrition plans really work!',
    rating: 5
  },
  {
    id: 'test_3',
    name: 'Vikram Singh',
    avatar: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    role: 'Athlete',
    message: 'Professional guidance with amazing results. Highly recommend Sagar!',
    rating: 5
  },
  {
    id: 'test_4',
    name: 'Anjali Patel',
    avatar: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
    role: 'Homemaker',
    message: 'Started from zero fitness level, now I\'m stronger than ever. Thank you Sagar!',
    rating: 5
  },
];
