import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">FitGym</h3>
            <p className="text-gray-400">
              Transform your body, transform your life. Join thousands of satisfied clients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="hover:text-primary-400 transition-colors">
                  Enroll Now
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-primary-400 transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold mb-4">Programs</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Workout Plans</li>
              <li>Nutrition Plans</li>
              <li>Supplements</li>
              <li>Video Coaching</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} FitGym. All rights reserved. | Designed with ❤️ for your fitness journey.</p>
        </div>
      </div>
    </footer>
  );
}
