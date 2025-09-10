import React from 'react';
import { Search, UserCheck, Calendar, CheckCircle } from 'lucide-react';
import GlassCard from '../UI/GlassCard';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: Search,
      title: 'Browse Services',
      description: 'Explore our wide range of home services and find what you need',
      color: 'from-purple-600 to-blue-600'
    },
    {
      icon: UserCheck,
      title: 'Choose Provider',
      description: 'Select from verified professionals based on ratings and reviews',
      color: 'from-blue-600 to-teal-600'
    },
    {
      icon: Calendar,
      title: 'Book Appointment',
      description: 'Pick your preferred date and time that works for you',
      color: 'from-teal-600 to-green-600'
    },
    {
      icon: CheckCircle,
      title: 'Get Service',
      description: 'Enjoy professional service and rate your experience',
      color: 'from-green-600 to-purple-600'
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-purple-50/50 to-blue-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Getting professional home services has never been easier. Follow these simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <GlassCard className="p-6 text-center h-full">
                  <div className={`bg-gradient-to-r ${step.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-3 -left-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </GlassCard>
                
                {/* Connector Arrow */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-purple-300 to-blue-300"></div>
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-blue-300 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <GlassCard className="p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to get started?</h3>
            <p className="text-gray-600 mb-6">
              Join thousands of satisfied customers who trust us with their home service needs.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Verified Professionals</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>24/7 Support</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;