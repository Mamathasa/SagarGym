import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { sagarProfile } from '../mockData/users';
import { testimonials } from '../mockData/plans';
import { workoutPlans, nutritionPlans, supplementPlans } from '../mockData/plans';
import { Star, Dumbbell, Apple, Pill } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-br from-primary-600 to-primary-900 text-white py-20 md:py-32"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Transform Your Body, Transform Your Life
              </h1>
              <p className="text-lg md:text-xl mb-8 text-primary-100">
                Join thousands of satisfied clients who have achieved their fitness goals with Sagar's personalized training and nutrition programs.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/enquiry">
                  <Button variant="secondary" size="lg">
                    Start Your Journey
                  </Button>
                </Link>
                <a href="#sagar">
                  <Button variant="outline" size="lg">
                    Learn More
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hidden md:block"
            >
              <img
                src="https://www.shutterstock.com/image-photo/hero-gym-fire-dumbles-600w-2640557351.jpg"
                alt="Fitness"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 md:py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text"
          >
            Why Choose FitGym?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Dumbbell,
                title: 'Expert Workout Plans',
                description: 'Customized workout programs designed by certified fitness coaches'
              },
              {
                icon: Apple,
                title: 'Nutrition Plans',
                description: 'Personalized nutrition guidance tailored to your fitness goals'
              },
              {
                icon: Pill,
                title: 'Supplement Guidance',
                description: 'Science-backed supplement recommendations for optimal results'
              }
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-8 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary-100 p-4 rounded-full">
                      <feature.icon className="text-primary-600" size={32} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Sagar Profile Section */}
      <motion.section
        id="sagar"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 md:py-20"
      >
        <div className="container mx-auto px-4">
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
            Meet Sagar
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="flex justify-center">
              <img
                src={sagarProfile.avatar}
                alt="Sagar"
                className="rounded-2xl shadow-2xl w-full max-w-sm"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-3xl font-bold mb-2 text-gray-900">{sagarProfile.name}</h3>
              <p className="text-primary-600 font-semibold mb-4 text-lg">{sagarProfile.title}</p>
              <p className="text-gray-600 mb-6 leading-relaxed">{sagarProfile.bio}</p>

              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3">Specialties:</h4>
                <div className="flex flex-wrap gap-2">
                  {sagarProfile.specialties.map((specialty, i) => (
                    <span
                      key={i}
                      className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-3">Key Achievements:</h4>
                <ul className="space-y-2">
                  {sagarProfile.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <span className="text-primary-600">✓</span> {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Plans Overview Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 md:py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
            Our Programs
          </motion.h2>

          {/* Workout Plans */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Workout Plans</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {workoutPlans.map((plan) => (
                <motion.div key={plan.id} whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                  <Card className="h-full overflow-hidden">
                    <img
                      src={plan.image}
                      alt={plan.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h4 className="text-xl font-bold mb-2 text-gray-900">{plan.title}</h4>
                      <p className="text-gray-600 mb-4 text-sm">{plan.description}</p>
                      <div className="flex justify-between text-sm text-gray-500 mb-4">
                        <span>{plan.duration}</span>
                        <span>{plan.frequency}</span>
                      </div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        plan.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                        plan.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {plan.difficulty}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Nutrition Plans */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Nutrition Plans</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {nutritionPlans.map((plan) => (
                <motion.div key={plan.id} whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                  <Card className="h-full">
                    <div className="flex flex-col md:flex-row">
                      <img
                        src={plan.image}
                        alt={plan.title}
                        className="w-full md:w-40 h-40 object-cover"
                      />
                      <div className="flex-1 p-6">
                        <h4 className="text-xl font-bold mb-2 text-gray-900">{plan.title}</h4>
                        <p className="text-gray-600 mb-3 text-sm">{plan.description}</p>
                        <div className="text-sm text-gray-500">
                          <span className="font-semibold">{plan.mealCount}</span> meals | <span className="font-semibold">{plan.duration}</span> duration
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Supplement Plans */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Supplement Plans</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {supplementPlans.map((plan) => (
                <motion.div key={plan.id} whileHover={{ y: -10 }} transition={{ duration: 0.3 }}>
                  <Card className="h-full">
                    <div className="flex flex-col md:flex-row">
                      <img
                        src={plan.image}
                        alt={plan.name}
                        className="w-full md:w-40 h-40 object-cover"
                      />
                      <div className="flex-1 p-6">
                        <h4 className="text-xl font-bold mb-2 text-gray-900">{plan.name}</h4>
                        <p className="text-gray-600 mb-3 text-sm">{plan.description}</p>
                        <div className="text-sm text-gray-500 font-semibold">{plan.duration}</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 md:py-20"
      >
        <div className="container mx-auto px-4">
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text">
            Success Stories
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={itemVariants}>
                <Card className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.message}"</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-primary-600 to-primary-900 text-white py-16 md:py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform?</h2>
          <p className="text-lg mb-8 text-primary-100 max-w-2xl mx-auto">
            Join our community today and start your fitness journey with personalized plans from Sagar.
          </p>
          <Link to="/enquiry">
            <Button variant="secondary" size="lg">
              Enroll Now - It's Free!
            </Button>
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
