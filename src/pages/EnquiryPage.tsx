import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { FormInput } from '../components/common/FormInput';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { CheckCircle } from 'lucide-react';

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

export function EnquiryPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    height: '',
    weight: '',
    fitnessGoal: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    } else if (step === 2) {
      if (!formData.age) newErrors.age = 'Age is required';
      else if (parseInt(formData.age) < 16) newErrors.age = 'Age must be at least 16';
      if (!formData.height) newErrors.height = 'Height is required';
      if (!formData.weight) newErrors.weight = 'Weight is required';
    } else if (step === 3) {
      if (!formData.fitnessGoal) newErrors.fitnessGoal = 'Fitness goal is required';
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setLoading(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        age: parseInt(formData.age),
        height: parseInt(formData.height),
        weight: parseInt(formData.weight),
        fitnessGoal: formData.fitnessGoal
      });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      setErrors({ submit: 'Failed to register. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center py-12 px-4"
      >
        <Card className="max-w-md w-full p-12 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="mb-6"
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          </motion.div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Welcome Aboard!</h2>
          <p className="text-gray-600 mb-4">
            Your enrollment is complete. You'll be redirected to your dashboard shortly.
          </p>
          <motion.div
            animate={{ opacity: [0.5, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="text-primary-600 font-semibold"
          >
            Loading your dashboard...
          </motion.div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4"
    >
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-4">Start Your Journey</h1>
          <p className="text-gray-600 text-lg">
            Tell us about your fitness goals and let's create a personalized plan for you
          </p>
        </motion.div>

        <Card className="p-8 md:p-12">
          {/* Progress Steps */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-12">
            <div className="flex justify-between items-center">
              {[1, 2, 3].map((s) => (
                <motion.div key={s} variants={itemVariants} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step >= s
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`h-1 flex-1 mx-2 transition-all ${
                        step > s ? 'bg-primary-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <motion.div variants={containerVariants} initial="hidden" animate="visible">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Basic Information</h2>
                <FormInput
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  error={errors.name}
                />
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  error={errors.email}
                />
              </motion.div>
            )}

            {/* Step 2: Physical Info */}
            {step === 2 && (
              <motion.div variants={containerVariants} initial="hidden" animate="visible">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Physical Information</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <FormInput
                    label="Age"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="e.g., 25"
                    error={errors.age}
                  />
                  <FormInput
                    label="Height (cm)"
                    name="height"
                    type="number"
                    value={formData.height}
                    onChange={handleChange}
                    placeholder="e.g., 175"
                    error={errors.height}
                  />
                  <FormInput
                    label="Weight (kg)"
                    name="weight"
                    type="number"
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="e.g., 75"
                    error={errors.weight}
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Goals & Password */}
            {step === 3 && (
              <motion.div variants={containerVariants} initial="hidden" animate="visible">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Goals & Security</h2>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    What's your primary fitness goal?
                  </label>
                  <select
                    name="fitnessGoal"
                    value={formData.fitnessGoal}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-600 focus:outline-none ${
                      errors.fitnessGoal ? 'border-red-500' : ''
                    }`}
                  >
                    <option value="">Select your goal</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Muscle Building">Muscle Building</option>
                    <option value="Strength">Strength</option>
                    <option value="Flexibility">Flexibility</option>
                    <option value="Overall Fitness">Overall Fitness</option>
                  </select>
                  {errors.fitnessGoal && <p className="text-red-500 text-sm mt-1">{errors.fitnessGoal}</p>}
                </div>

                <FormInput
                  label="Create Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  error={errors.password}
                />

                <FormInput
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  error={errors.confirmPassword}
                />
              </motion.div>
            )}

            {errors.submit && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
              >
                {errors.submit}
              </motion.div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              {step > 1 && (
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setStep(step - 1)}
                  type="button"
                >
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button
                  size="md"
                  onClick={handleNext}
                  type="button"
                  className="flex-1"
                >
                  Next
                </Button>
              ) : (
                <Button
                  size="md"
                  disabled={loading}
                  className="flex-1"
                  type="submit"
                >
                  {loading ? 'Enrolling...' : 'Complete Enrollment'}
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </motion.div>
  );
}
