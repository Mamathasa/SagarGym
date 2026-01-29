import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

// import { workoutPlans, nutritionPlans, supplementPlans } from '../../mockData/plans';
import { workoutPlans, nutritionPlans, supplementPlans } from '../mockData/plans';
import { Calendar, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useMemo } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const getPlanDetails = useMemo(() => {
    if (!user) return { workout: null, nutrition: null, supplement: null };

    return {
      workout: user.plans.find(p => p.type === 'workout') && workoutPlans.find(p => p.id === user.plans.find(up => up.type === 'workout')?.planId),
      nutrition: user.plans.find(p => p.type === 'nutrition') && nutritionPlans.find(p => p.id === user.plans.find(up => up.type === 'nutrition')?.planId),
      supplement: user.plans.find(p => p.type === 'supplement') && supplementPlans.find(p => p.id === user.plans.find(up => up.type === 'supplement')?.planId),
    };
  }, [user]);

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  if (!isAuthenticated || !user) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-gray-50"
      >
        <Card className="p-8 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please login to access your dashboard</p>
          <Button onClick={() => navigate('/login')} className="w-full">
            Go to Login
          </Button>
        </Card>
      </motion.div>
    );
  }

  const workoutPlan = user.plans.find(p => p.type === 'workout');
  const nutritionPlan = user.plans.find(p => p.type === 'nutrition');
  const supplementPlan = user.plans.find(p => p.type === 'supplement');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12 px-4"
    >
      <div className="container mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, <span className="gradient-text">{user.name}</span>!
          </h1>
          <p className="text-gray-600">Here's your fitness overview and active plans</p>
        </motion.div>

        {/* User Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { label: 'Age', value: user.age, unit: 'years' },
            { label: 'Height', value: user.height, unit: 'cm' },
            { label: 'Weight', value: user.weight, unit: 'kg' },
            { label: 'Goal', value: user.fitnessGoal, unit: '' }
          ].map((stat, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="p-6 text-center">
                <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-primary-600">
                  {stat.value}
                </p>
                {stat.unit && <p className="text-gray-500 text-xs">{stat.unit}</p>}
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Plans Overview */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-gray-900 mb-8">
            Your Active Plans
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Workout Plan */}
            {workoutPlan && getPlanDetails.workout && (
              <motion.div variants={itemVariants}>
                <Card className="h-full overflow-hidden flex flex-col">
                  <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{getPlanDetails.workout.title}</h3>
                    <p className="text-primary-100">{getPlanDetails.workout.frequency}</p>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-6 flex-1">
                      <p className="text-gray-600 mb-4">{getPlanDetails.workout.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar size={16} className="text-primary-600" />
                          Duration: {getPlanDetails.workout.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock size={16} className="text-primary-600" />
                          {getDaysRemaining(workoutPlan.endDate)} days remaining
                        </div>
                      </div>
                    </div>

                    {getDaysRemaining(workoutPlan.endDate) <= 30 && getDaysRemaining(workoutPlan.endDate) > 0 && (
                      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs text-yellow-800 font-semibold">Expiring soon!</p>
                      </div>
                    )}

                    {getDaysRemaining(workoutPlan.endDate) <= 0 && (
                      <div className="mb-4">
                        <Button variant="secondary" size="sm" className="w-full">
                          Renew Plan
                        </Button>
                      </div>
                    )}

                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Nutrition Plan */}
            {nutritionPlan && getPlanDetails.nutrition && (
              <motion.div variants={itemVariants}>
                <Card className="h-full overflow-hidden flex flex-col">
                  <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{getPlanDetails.nutrition.title}</h3>
                    <p className="text-green-100">{getPlanDetails.nutrition.mealCount} Meals/Day</p>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-6 flex-1">
                      <p className="text-gray-600 mb-4">{getPlanDetails.nutrition.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar size={16} className="text-green-600" />
                          Duration: {getPlanDetails.nutrition.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock size={16} className="text-green-600" />
                          {getDaysRemaining(nutritionPlan.endDate)} days remaining
                        </div>
                      </div>
                    </div>

                    {getDaysRemaining(nutritionPlan.endDate) <= 30 && getDaysRemaining(nutritionPlan.endDate) > 0 && (
                      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs text-yellow-800 font-semibold">Expiring soon!</p>
                      </div>
                    )}

                    {getDaysRemaining(nutritionPlan.endDate) <= 0 && (
                      <div className="mb-4">
                        <Button variant="secondary" size="sm" className="w-full">
                          Renew Plan
                        </Button>
                      </div>
                    )}

                    <Button variant="outline" size="sm" className="w-full">
                      View Meals
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Supplement Plan */}
            {supplementPlan && getPlanDetails.supplement && (
              <motion.div variants={itemVariants}>
                <Card className="h-full overflow-hidden flex flex-col">
                  <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{getPlanDetails.supplement.name}</h3>
                    <p className="text-orange-100">Supplement Guide</p>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-6 flex-1">
                      <p className="text-gray-600 mb-4">{getPlanDetails.supplement.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar size={16} className="text-orange-600" />
                          Duration: {getPlanDetails.supplement.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock size={16} className="text-orange-600" />
                          {getDaysRemaining(supplementPlan.endDate)} days remaining
                        </div>
                      </div>
                    </div>

                    {getDaysRemaining(supplementPlan.endDate) <= 30 && getDaysRemaining(supplementPlan.endDate) > 0 && (
                      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs text-yellow-800 font-semibold">Expiring soon!</p>
                      </div>
                    )}

                    {getDaysRemaining(supplementPlan.endDate) <= 0 && (
                      <div className="mb-4">
                        <Button variant="secondary" size="sm" className="w-full">
                          Renew Plan
                        </Button>
                      </div>
                    )}

                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Your Progress</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="border-l-4 border-primary-600 pl-4">
                  <p className="text-gray-600 text-sm mb-1">Enrollment Date</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {new Date(user.enrollmentDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="border-l-4 border-primary-600 pl-4">
                  <p className="text-gray-600 text-sm mb-1">Total Plans Active</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {user.plans.length}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Video Training Section */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mt-12">
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-gray-900 mb-8">
            Training Videos
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {getPlanDetails.workout?.exercises.slice(0, 2).map((exercise, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="overflow-hidden">
                  <div className="bg-gray-900 aspect-video flex items-center justify-center relative group cursor-pointer">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center group-hover:bg-primary-700 transition-colors">
                      <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 20 20">
                        <path d="M5 3v14l11-7z" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all" />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{exercise.name}</h4>
                    <p className="text-gray-600 text-sm mb-4">{exercise.description}</p>
                    <div className="text-sm text-gray-500">
                      <p>{exercise.sets} sets × {exercise.reps} reps</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
