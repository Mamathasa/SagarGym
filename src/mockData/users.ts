export const sagarProfile = {
  name: 'Sagar',
  title: 'Certified Fitness Coach & Nutrition Expert',
  bio: 'With 10+ years of experience in fitness coaching and nutrition science, Sagar has transformed the lives of over 5000+ clients. His unique approach combines modern training methods with personalized nutrition plans.',
  specialties: ['Muscle Building', 'Fat Loss', 'Strength Training', 'Nutrition Planning', 'Supplement Guidance'],
  certifications: [
    'International Fitness Certification (IFBB)',
    'Nutrition Science Diploma',
    'Advanced Strength & Conditioning',
    'Sports Nutrition Specialist'
  ],
  achievements: [
    '5000+ Clients Transformed',
    '10+ Years Experience',
    'Award-Winning Coach',
    '98% Client Success Rate'
  ],
  avatar: 'https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg',
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    youtube: 'https://youtube.com'
  }
};

export const mockUsers = [
  {
    id: 'user_1',
    email: 'demo@gymfit.com',
    password: 'demo123',
    name: 'Demo User',
    age: 28,
    height: 175,
    weight: 85,
    fitnessGoal: 'Muscle Building',
    enrollmentDate: '2025-01-01',
    plans: [
      {
        id: 'userplan_1',
        type: 'workout' as const,
        planId: 'workout_1',
        startDate: '2025-01-01',
        endDate: '2025-04-01',
        status: 'active' as const
      },
      {
        id: 'userplan_2',
        type: 'nutrition' as const,
        planId: 'nutrition_1',
        startDate: '2025-01-01',
        endDate: '2025-04-01',
        status: 'active' as const
      },
      {
        id: 'userplan_3',
        type: 'supplement' as const,
        planId: 'supplement_1',
        startDate: '2025-01-01',
        endDate: '2025-04-01',
        status: 'active' as const
      }
    ]
  }
];
