import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Service } from '../../types';
import ServiceCard from '../Services/ServiceCard';
import GlassCard from '../UI/GlassCard';

interface FeaturedServicesProps {
  services: Service[];
  onServiceSelect: (service: Service) => void;
  onViewAll: () => void;
}

const FeaturedServices: React.FC<FeaturedServicesProps> = ({ 
  services, 
  onServiceSelect, 
  onViewAll 
}) => {
  const featuredServices = services.slice(0, 6);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Popular Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most requested home services, trusted by thousands of customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredServices.map(service => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={onServiceSelect}
            />
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onViewAll}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;